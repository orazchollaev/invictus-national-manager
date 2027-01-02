<script setup lang="ts">
import { formatSigned } from "@/shared/i18n/numbers"
import { computed, reactive, ref, watch } from "vue"
import { useI18n } from "vue-i18n"
import { useRoute, useRouter } from "vue-router"
import {
  ArrowDown,
  ArrowUp,
  Check,
  Eraser,
  GitCompareArrows,
  History,
  SearchX,
  Sparkles,
  Wand2,
} from "@lucide/vue"
import {
  AppButton,
  AppChip,
  AppEmptyState,
  AppField,
  AppMenu,
  AppSearchInput,
  AppSheet,
  AppSortFilterMenu,
  AppSubTabBar,
  AppToggle,
  type AppMenuItem,
  AppPageShell,
  AppStatPill,
  AppStickyCta,
} from "@/shared/ui"
import KitShirt from "@/features/kits/components/KitShirt.vue"
import { kitOf } from "@/features/kits/utils/kits"
import { squadNumbers } from "@/features/kits/utils/numbers"
import SquadWire from "@/pages/call-up/components/SquadWire.vue"
import PlayerRow from "@/features/players/components/PlayerRow.vue"
import { useWorldStore } from "@/data/world/store"
import { pickSquad, available } from "@/domain/ai/squad"
import { ageOn, positionGroup } from "@/domain/players/ability"
import { formatDate } from "@/shared/i18n/dates"
import { abilityTone } from "@/features/players/utils/format"
import { showAlert } from "@/shared/composables/useDialog"
import { unavailableIn } from "@/features/squad/utils/availability"
import { relationsOf } from "@/features/squad/utils/chemistry"
import { youthStandouts } from "@/features/squad/utils/standouts"
import {
  GROUPS,
  SQUAD_MAX,
  autoFill,
  depthCounts,
  depthStatus,
  depthTarget,
} from "@/pages/call-up/utils/callup"
import type { Player, PositionGroup } from "@/domain/core/types"

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const world = useWorldStore()

const pending = world.derive((w) => w.state.pendingCallup, null)
const pool = world.derive(
  (w) => (w.state.career.nationId ? w.pool(w.state.career.nationId) : []),
  [] as Player[]
)
const byId = computed(() => new Map(pool.value.map((p) => [p.id, p])))
const compId = computed(() =>
  pending.value?.kind === "callup" && world.world?.state.competitions[pending.value.squadFor]
    ? pending.value.squadFor
    : undefined
)

const selected = ref<Set<string>>(new Set())
/** Players promised a place in this squad (see domain/players/talks.ts). */
const promised = world.derive(
  (w) => new Set(w.state.career.talks?.promises ?? []),
  new Set<string>()
)
/** The squad named last time, to start from and to show what changes. */
const previous: string[] =
  world.world && world.me ? [...world.world.state.nations[world.me].squad] : []
const prevSet = new Set(previous)

type Group = PositionGroup | "ALL" | "PICKED"
const group = ref<Group>("ALL")

// Above the watch below: it runs at once and reaches this through canPick.
const squadKey = computed(() =>
  pending.value?.kind === "callup" ? pending.value.squadFor : undefined
)

// Start from the previous squad, keeping whoever is still available.
watch(
  pool,
  (list) => {
    if (selected.value.size || !world.world || !world.me) return
    const picked = new Set(previous.filter((id) => list.some((p) => p.id === id && canPick(p))))
    // Players he was promised a place start in it, if they can come.
    for (const id of promised.value) {
      const p = list.find((x) => x.id === id)
      if (p && canPick(p) && picked.size < SQUAD_MAX) picked.add(id)
    }
    // Sent from the under-21s with a player to bring up: he starts in the squad.
    const add = list.find((p) => p.id === route.query.add)
    if (add && canPick(add) && picked.size < SQUAD_MAX) {
      picked.add(add.id)
      group.value = positionGroup(add.pos)
    }
    selected.value = picked
  },
  { immediate: true }
)

function block(p: Player) {
  return world.world?.releaseBlock(p, compId.value, squadKey.value) ?? null
}

function released(p: Player) {
  return block(p) === null
}

/**
 * Named only if he can actually join up. The injured used to be pre-filled from
 * the last squad and selectable, only for Confirm to refuse them afterwards.
 */
function canPick(p: Player) {
  return released(p) && available(p, world.date)
}

function unavailableReason(p: Player): string | null {
  if (p.intlRetired) return t("squad.callup.retired")
  const why = block(p)
  if (why === "friendly")
    return t("clubs.refuses", { club: world.world?.clubs.get(p.clubId)?.name ?? "" })
  if (why) return t("squad.callup.noRelease")
  if (!available(p, world.date))
    return t("squad.callup.injuredUntil", { date: formatDate(p.injury!.until) })
  return null
}

const standouts = world.derive(
  (w) => new Set(youthStandouts(w).map((s) => s.player.id)),
  new Set<string>()
)

interface Meta {
  reason: string | null
  suspended: boolean
  oneBooking: boolean
  age: number
  untied: boolean
}

/** What each player's row needs, worked out once per change in the world, not per paint. */
const meta = computed(() => {
  const w = world.world
  const out = new Map<string, Meta>()
  for (const p of pool.value) {
    out.set(p.id, {
      reason: unavailableReason(p),
      suspended: !!w?.suspendedNext(p),
      oneBooking: !!w?.oneFromBan(p),
      age: ageOn(p.born, world.date),
      untied: !!p.eligible?.length && !p.tied,
    })
  }
  return out
})
const info = (p: Player) => meta.value.get(p.id)!

const counts = computed(() => depthCounts(selected.value, (id) => byId.value.get(id)))

// ── Search, sort and filters ────────────────────────────────────────────────

type SortKey = "ability" | "potential" | "form" | "sharp" | "age" | "caps" | "name"
const sortKey = ref<SortKey>("ability")
const sortAsc = ref(false)
const SORTS: SortKey[] = ["ability", "potential", "form", "sharp", "age", "caps", "name"]
const sortOptions = computed(() =>
  SORTS.map((k) => ({ value: k, label: t(`squad.callup.sort.${k}`) }))
)

type FilterKey = "available" | "uncapped" | "young" | "risk" | "untied" | "standout"
const FILTERS: FilterKey[] = ["available", "uncapped", "young", "risk", "untied", "standout"]
const filters = reactive<Record<FilterKey, boolean>>({
  available: false,
  uncapped: false,
  young: false,
  risk: false,
  untied: false,
  standout: false,
})
const filtering = computed(() => FILTERS.some((k) => filters[k]))
const search = ref("")

const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()

function sortValue(p: Player, k: SortKey): number {
  switch (k) {
    case "potential":
      return p.pa
    case "form":
      return p.form
    case "sharp":
      return p.sharp
    case "age":
      return info(p).age
    case "caps":
      return p.caps
    default:
      return p.ca
  }
}

const list = computed(() => {
  const q = fold(search.value.trim())
  const g = group.value
  const rows = pool.value.filter((p) => {
    if (g === "PICKED" ? !selected.value.has(p.id) : g !== "ALL" && positionGroup(p.pos) !== g)
      return false
    if (q && !fold(`${p.first} ${p.last}`).includes(q)) return false
    const m = info(p)
    if (filters.available && m.reason) return false
    if (filters.uncapped && p.caps) return false
    if (filters.young && m.age > 21) return false
    if (filters.risk && !m.suspended && !m.oneBooking) return false
    if (filters.untied && !m.untied) return false
    if (filters.standout && !standouts.value.has(p.id)) return false
    return true
  })
  const k = sortKey.value
  const dir = sortAsc.value ? 1 : -1
  if (k === "name") return rows.sort((a, b) => dir * a.last.localeCompare(b.last))
  return rows.sort((a, b) => dir * (sortValue(a, k) - sortValue(b, k)) || b.ca - a.ca)
})

/** Long lists paint a page at a time: low-end phones choke on hundreds of rows at once. */
const PAGE = 40
const limit = ref(PAGE)
watch([group, search, sortKey, sortAsc, filters], () => (limit.value = PAGE), { deep: true })
const shown = computed(() => list.value.slice(0, limit.value))

function clearFilters() {
  for (const k of FILTERS) filters[k] = false
  search.value = ""
  group.value = "ALL"
}

/** The value the list is sorted by, shown beside ability when it is not ability itself. */
function metric(p: Player): string | null {
  switch (sortKey.value) {
    case "potential":
      return String(Math.round(p.pa))
    case "form":
      return formatSigned(p.form)
    case "sharp":
      return String(Math.round(p.sharp))
    case "age":
      return String(info(p).age)
    case "caps":
      return String(p.caps)
    default:
      return null
  }
}

/** The lines themselves are picked on the depth cells above the list. */
const groupOptions = computed(() => [
  { value: "ALL", label: t("common.all") },
  { value: "PICKED", label: `${t("squad.callup.picked")} ${selected.value.size}` },
])

/** His feuds and friendships with the players already named, to weigh before naming him. */
const named = computed(() =>
  [...selected.value].map((id) => byId.value.get(id)).filter((x): x is Player => !!x)
)
/** The named players on their pegs, keepers first, each with the number he would wear. */
const kit = computed(() => kitOf(world.me))
const numbers = computed(() => squadNumbers(named.value))
const wired = computed(() =>
  [...named.value]
    .sort(
      (a, b) =>
        GROUPS.indexOf(positionGroup(a.pos)) - GROUPS.indexOf(positionGroup(b.pos)) || b.ca - a.ca
    )
    .map((p) => ({ id: p.id, no: numbers.value.get(p.id) }))
)
function ties(p: Player) {
  return relationsOf(p, named.value).filter((r) => r.kind !== "clubmates")
}

function toggle(p: Player) {
  if (comparing.value) return toggleCompare(p)
  if (!canPick(p)) return
  const s = new Set(selected.value)
  if (s.has(p.id)) s.delete(p.id)
  else if (s.size < SQUAD_MAX) s.add(p.id)
  selected.value = s
}

// ── The staff's help ────────────────────────────────────────────────────────

type StaffAction = "fill" | "suggest" | "restore" | "clear"
const staffItems = computed<AppMenuItem<StaffAction>[]>(() => [
  { key: "fill", label: t("squad.callup.fill"), icon: Sparkles },
  { key: "suggest", label: t("squad.callup.suggestAll"), icon: Wand2 },
  { key: "restore", label: t("squad.callup.restore"), icon: History, disabled: !previous.length },
  { key: "clear", label: t("squad.callup.clear"), icon: Eraser, danger: true },
])

function staff(action: StaffAction) {
  const w = world.world
  if (!w) return
  const promises = w.state.career.talks?.promises ?? []
  if (action === "fill")
    selected.value = new Set(autoFill(pool.value, selected.value, world.date, canPick, promises))
  else if (action === "suggest")
    selected.value = new Set(
      pickSquad(pool.value, world.date, SQUAD_MAX, [...selected.value], released, promises)
    )
  else if (action === "restore")
    selected.value = new Set(
      previous.filter((id) => byId.value.has(id) && canPick(byId.value.get(id)!))
    )
  else selected.value = new Set()
}

// ── Depth and changes since the last squad ──────────────────────────────────

const thin = computed(() => GROUPS.filter((g) => depthStatus(g, counts.value[g]) === "low"))
const heavy = computed(() => GROUPS.filter((g) => depthStatus(g, counts.value[g]) === "high"))
const lineNames = (gs: PositionGroup[]) => gs.map((g) => t(`squad.pos.${g}`)).join(", ")

const comingIn = computed(() => [...selected.value].filter((id) => !prevSet.has(id)))
const goingOut = computed(() => previous.filter((id) => !selected.value.has(id)))
const showChanges = ref(false)

// ── Compare ─────────────────────────────────────────────────────────────────

const comparing = ref(false)
const compareIds = ref<string[]>([])
const showCompare = ref(false)

function toggleCompare(p: Player) {
  const ids = compareIds.value
  if (ids.includes(p.id)) compareIds.value = ids.filter((x) => x !== p.id)
  else if (ids.length < 3) compareIds.value = [...ids, p.id]
}

function endCompare() {
  comparing.value = false
  compareIds.value = []
}

const compared = computed(() =>
  compareIds.value.map((id) => byId.value.get(id)).filter((x): x is Player => !!x)
)

interface CompareRow {
  key: string
  label: string
  values: (string | number)[]
  /** Index of the best value, if the row has a better and a worse. */
  best: number | null
}

const compareRows = computed<CompareRow[]>(() => {
  const ps = compared.value
  const club = (p: Player) => world.world?.clubs.get(p.clubId)?.name ?? t("squad.freeAgent")
  const num = (key: string, label: string, f: (p: Player) => number, higher = true) => {
    const vals = ps.map(f)
    const top = higher ? Math.max(...vals) : Math.min(...vals)
    const best = vals.filter((v) => v === top).length === 1 ? vals.indexOf(top) : null
    return { key, label, values: vals.map((v) => Math.round(v)), best }
  }
  return [
    {
      key: "pos",
      label: t("squad.callup.cmp.position"),
      values: ps.map((p) => [p.pos, ...p.alt].join(" ")),
      best: null,
    },
    num("ca", t("squad.callup.sort.ability"), (p) => p.ca),
    num("pa", t("squad.callup.sort.potential"), (p) => p.pa),
    num("age", t("squad.callup.sort.age"), (p) => info(p).age, false),
    num("form", t("squad.callup.sort.form"), (p) => p.form),
    num("sharp", t("squad.callup.sort.sharp"), (p) => p.sharp),
    num("morale", t("squad.callup.cmp.morale"), (p) => p.morale),
    num("caps", t("squad.callup.sort.caps"), (p) => p.caps),
    num("goals", t("squad.callup.cmp.goals"), (p) => p.goals),
    { key: "club", label: t("squad.callup.cmp.club"), values: ps.map(club), best: null },
  ]
})

function pickFromCompare(p: Player) {
  const s = new Set(selected.value)
  if (s.has(p.id)) s.delete(p.id)
  else if (canPick(p) && s.size < SQUAD_MAX) s.add(p.id)
  selected.value = s
}

/**
 * The rules ask for 23 players and three goalkeepers. A small nation, or one in a
 * mod, may not have that many fit and released; it then names everyone it has
 * rather than being stuck in front of a squad it can never confirm.
 */
const pickable = computed(() => pool.value.filter(canPick))
const minSquad = computed(() => Math.min(23, pickable.value.length))
const minGk = computed(() =>
  Math.min(3, pickable.value.filter((p) => positionGroup(p.pos) === "GK").length)
)

async function confirm() {
  if (selected.value.size < minSquad.value)
    return showAlert(
      minSquad.value < 23
        ? t("squad.callup.atLeastAvailable", { n: minSquad.value })
        : t("squad.callup.atLeast")
    )
  if (counts.value.GK < minGk.value)
    return showAlert(
      minGk.value < 3
        ? t("squad.callup.gkAvailable", { n: minGk.value })
        : t("squad.callup.threeGk")
    )
  // Suspended players may be named: they sit out the match, not the squad.
  const blocked = unavailableIn(
    [...selected.value].map((id) => world.world?.state.players[id]),
    world.date,
    false
  )
  if (blocked.length) return showAlert(t("squad.callup.removeFirst", { list: blocked.join("; ") }))
  world.confirmCallup([...selected.value])
  router.replace("/home")
}
</script>

<template>
  <AppPageShell
    :title="t('squad.callup.title')"
    :subtitle="
      pending?.kind === 'callup'
        ? t('squad.callup.subtitle', {
            label: $tx(pending.label),
            date: formatDate(pending.deadline),
          })
        : t('squad.callup.noneDue')
    "
    back
  >
    <template #actions>
      <AppMenu :items="staffItems" :label="t('squad.callup.suggest')" @select="staff">
        <template #trigger>
          <AppButton variant="tonal">
            <Sparkles :size="16" />
            {{ t("squad.callup.suggest") }}
          </AppButton>
        </template>
      </AppMenu>
    </template>

    <div class="wall">
      <SquadWire :kit="kit" :players="wired" :size="SQUAD_MAX" />
      <!-- How many of each line are named, against what a squad needs. -->
      <div class="depth">
        <button
          v-for="g in GROUPS"
          :key="g"
          class="depth-cell"
          :class="[`depth-cell--${depthStatus(g, counts[g])}`, { 'depth-cell--on': group === g }]"
          @click="group = group === g ? 'ALL' : g"
        >
          <span class="depth-count">{{ counts[g] }}/{{ depthTarget(g) }}</span>
          <span class="depth-name">{{ t(`squad.pos.${g}`) }}</span>
        </button>
      </div>
    </div>

    <div class="summary">
      <AppChip :variant="selected.size >= minSquad ? 'success' : 'warning'" size="sm">
        {{ selected.size }}/{{ SQUAD_MAX }}
      </AppChip>
      <span v-if="thin.length" class="summary-warn">
        {{ t("squad.callup.thin", { lines: lineNames(thin) }) }}
      </span>
      <span v-else-if="heavy.length" class="summary-note">
        {{ t("squad.callup.heavy", { lines: lineNames(heavy) }) }}
      </span>
      <button
        v-if="previous.length"
        class="changes-btn"
        :aria-label="t('squad.callup.changesTitle')"
        @click="showChanges = true"
      >
        <span class="in">
          <ArrowUp :size="12" />
          {{ comingIn.length }}
        </span>
        <span class="out">
          <ArrowDown :size="12" />
          {{ goingOut.length }}
        </span>
        <span class="muted">{{ t("squad.callup.vsLast") }}</span>
      </button>
    </div>

    <div class="toolbar">
      <AppSearchInput
        v-model="search"
        :placeholder="t('squad.callup.search')"
        class="toolbar-search"
      />
      <AppButton
        icon-only
        :variant="comparing ? 'tonal' : 'outlined'"
        :aria-label="t('squad.callup.compare')"
        :title="t('squad.callup.compare')"
        @click="comparing ? endCompare() : (comparing = true)"
      >
        <GitCompareArrows :size="16" />
      </AppButton>
      <AppSortFilterMenu
        v-model:sort-key="sortKey"
        v-model:sort-asc="sortAsc"
        :sort-options="sortOptions"
        default-value="ability"
        :extra-active="filtering"
        :sort-label="t('squad.callup.sortBy')"
        width="260px"
      >
        <template #lead>
          <p class="filter-label">{{ t("squad.callup.showOnly") }}</p>
          <AppField
            v-for="k in FILTERS"
            :key="k"
            :label="t(`squad.callup.filter.${k}`)"
            layout="split"
            class="filter-row"
          >
            <AppToggle v-model="filters[k]" :aria-label="t(`squad.callup.filter.${k}`)" />
          </AppField>
        </template>
      </AppSortFilterMenu>
    </div>

    <AppSubTabBar
      :model-value="group"
      :options="groupOptions"
      @update:model-value="(v) => (group = v as Group)"
    />

    <p v-if="comparing" class="compare-hint">{{ t("squad.callup.compareHint") }}</p>

    <AppEmptyState
      v-if="!list.length"
      :icon="SearchX"
      :title="t('squad.callup.noMatch')"
      :description="t('squad.callup.noMatchHint')"
    >
      <AppButton variant="tonal" @click="clearFilters">
        {{ t("squad.callup.clearFilters") }}
      </AppButton>
    </AppEmptyState>

    <div v-else class="group-list">
      <button
        v-for="p in shown"
        :key="p.id"
        class="pick"
        :class="{
          'pick--on': !comparing && selected.has(p.id),
          'pick--cmp': comparing && compareIds.includes(p.id),
          'pick--off': !!info(p).reason,
        }"
        @click="toggle(p)"
      >
        <PlayerRow :player="p" static>
          <template #lead>
            <KitShirt
              :kit="kit"
              :no="numbers.get(p.id) ?? ''"
              class="row-shirt"
              :class="{ 'row-shirt--off': !selected.has(p.id) }"
            />
          </template>
          <template #extra>
            <div
              v-if="
                (previous.length && selected.has(p.id) && !prevSet.has(p.id)) ||
                !p.caps ||
                standouts.has(p.id) ||
                info(p).untied ||
                promised.has(p.id)
              "
              class="badges"
            >
              <AppChip
                v-if="previous.length && selected.has(p.id) && !prevSet.has(p.id)"
                variant="success"
                size="xs"
              >
                {{ t("squad.callup.badge.new") }}
              </AppChip>
              <span v-if="!p.caps" class="debut">{{ t("squad.callup.badge.debut") }}</span>
              <AppChip v-if="standouts.has(p.id)" variant="gold" size="xs">
                {{ t("squad.callup.badge.standout") }}
              </AppChip>
              <AppChip v-if="info(p).untied" variant="warning" size="xs">
                {{ t("squad.callup.badge.untied") }}
              </AppChip>
              <AppChip v-if="promised.has(p.id)" variant="accent" size="xs">
                {{ t("talk.promised") }}
              </AppChip>
            </div>
            <div v-if="info(p).reason" class="reason">{{ info(p).reason }}</div>
            <div v-else-if="info(p).suspended" class="reason">
              {{ t("squad.callup.suspendedNext") }}
            </div>
            <div v-else-if="info(p).oneBooking" class="reason reason--warn">
              {{ t("squad.callup.oneBooking") }}
            </div>
            <div v-else-if="!comparing && ties(p).length" class="ties">
              <span
                v-for="r in ties(p).slice(0, 3)"
                :key="r.player.id"
                :class="r.kind === 'feud' ? 'tie tie--feud' : 'tie'"
              >
                {{ t(`bond.${r.kind}`) }}: {{ r.player.last }}
              </span>
            </div>
          </template>
          <template #trailing>
            <span
              v-if="metric(p) !== null"
              class="metric"
              :title="t(`squad.callup.sort.${sortKey}`)"
            >
              {{ metric(p) }}
            </span>
            <AppStatPill :value="Math.round(p.ca)" :tone="abilityTone(p.ca)" />
            <span class="check" :class="{ 'check--cmp': comparing }">
              <Check v-if="comparing ? compareIds.includes(p.id) : selected.has(p.id)" :size="16" />
            </span>
          </template>
        </PlayerRow>
      </button>
      <AppButton v-if="list.length > shown.length" variant="text" block @click="limit += PAGE">
        {{ t("squad.callup.showMore", { n: list.length - shown.length }) }}
      </AppButton>
    </div>

    <AppStickyCta>
      <template v-if="comparing" #top>
        <div class="compare-bar">
          <AppButton variant="text" @click="endCompare">{{ t("common.cancel") }}</AppButton>
          <AppButton variant="tonal" :disabled="compareIds.length < 2" @click="showCompare = true">
            <GitCompareArrows :size="16" />
            {{ t("squad.callup.compareN", { n: compareIds.length }) }}
          </AppButton>
        </div>
      </template>
      <AppButton variant="filled" block :disabled="selected.size < minSquad" @click="confirm">
        {{ t("squad.callup.announce") }}
      </AppButton>
    </AppStickyCta>

    <AppSheet
      v-if="showChanges"
      :title="t('squad.callup.changesTitle')"
      max-height="min(640px, 85dvh)"
      max-height-mobile="85dvh"
      @close="showChanges = false"
    >
      <div class="sheet-body">
        <p v-if="!comingIn.length && !goingOut.length" class="muted">
          {{ t("squad.callup.sameSquad") }}
        </p>
        <template v-if="comingIn.length">
          <span class="sheet-label in">
            <ArrowUp :size="14" />
            {{ t("squad.callup.comingIn") }}
          </span>
          <PlayerRow v-for="id in comingIn" :key="id" :player="byId.get(id)!" static compact />
        </template>
        <template v-if="goingOut.length">
          <span class="sheet-label out">
            <ArrowDown :size="14" />
            {{ t("squad.callup.goingOut") }}
          </span>
          <template v-for="id in goingOut" :key="id">
            <PlayerRow v-if="byId.get(id)" :player="byId.get(id)!" static compact>
              <template #extra>
                <div v-if="info(byId.get(id)!).reason" class="reason">
                  {{ info(byId.get(id)!).reason }}
                </div>
              </template>
            </PlayerRow>
          </template>
        </template>
      </div>
    </AppSheet>

    <AppSheet
      v-if="showCompare && compared.length"
      :title="t('squad.callup.compareTitle')"
      max-height="min(680px, 90dvh)"
      max-height-mobile="90dvh"
      @close="showCompare = false"
    >
      <div class="sheet-body">
        <table class="cmp" :style="{ '--cols': compared.length }">
          <thead>
            <tr>
              <th></th>
              <th v-for="p in compared" :key="p.id" class="cmp-name">{{ p.last }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in compareRows" :key="r.key">
              <th class="cmp-label">{{ r.label }}</th>
              <td v-for="(v, i) in r.values" :key="i" :class="{ 'cmp-best': r.best === i }">
                {{ v }}
              </td>
            </tr>
            <tr>
              <th></th>
              <td v-for="p in compared" :key="p.id">
                <AppButton
                  size="sm"
                  :variant="selected.has(p.id) ? 'outlined' : 'tonal'"
                  :disabled="!selected.has(p.id) && !canPick(p)"
                  @click="pickFromCompare(p)"
                >
                  {{ selected.has(p.id) ? t("squad.callup.drop") : t("squad.callup.pick") }}
                </AppButton>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </AppSheet>
  </AppPageShell>
</template>

<style scoped>
.wall {
  position: sticky;
  top: var(--sticky-top);
  z-index: var(--z-sticky);
  margin-inline: calc(-1 * var(--bleed));
  padding: var(--sp-3) var(--sp-3) 10px;
  background: var(--wall);
}

.depth {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  margin-top: var(--sp-2);
}

.depth-cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
  min-width: 0;
  padding: 5px var(--sp-1);
  border: 2px solid transparent;
  border-radius: 6px;
  background: var(--surface);
  color: var(--text);
}

.depth-cell--on {
  border-color: var(--accent);
}

.depth-name {
  overflow: hidden;
  max-width: 100%;
  font-size: var(--fs-xs);
  font-weight: 400;
  line-height: 1.2;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.depth-count {
  font-family: var(--font-num);
  font-size: 20px;
  font-weight: 700;
  line-height: 1;
}

.depth-cell--low .depth-count {
  color: var(--danger);
}

.depth-cell--high .depth-count {
  color: var(--warning);
}

.row-shirt {
  flex-shrink: 0;
  width: 42px;
}

.row-shirt--off {
  opacity: 0.3;
  filter: grayscale(1);
}

.summary {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--sp-2);
  font-size: var(--fs-sm);
}

.summary-warn {
  color: var(--danger);
}

.summary-note {
  color: var(--warning);
}

.changes-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-1);
  margin-inline-start: auto;
  padding: 2px var(--sp-2);
  border: 0;
  border-radius: var(--radius);
  background: var(--surface);
  color: var(--text);
  font-size: var(--fs-xs);
}

.in,
.out {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-weight: 700;
}

.in {
  color: var(--success);
}

.out {
  color: var(--danger);
}

.muted {
  color: var(--text-muted);
}

.toolbar {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
}

.toolbar-search {
  flex: 1;
  min-width: 0;
}

.filter-label {
  margin: 0 0 var(--sp-1);
  padding: 0 var(--sp-1);
  font-size: var(--fs-xs);
  font-weight: 600;
  color: var(--text-muted);
}

.filter-row {
  padding: 2px var(--sp-1);
}

.compare-hint {
  margin: 0;
  font-size: var(--fs-sm);
  color: var(--accent);
}

.pick {
  display: block;
  width: 100%;
  padding: 0;
  border: none;
  background: none;
  color: inherit;
  font-weight: 400;
  text-align: start;
}

.pick--on {
  background: var(--accent-subtle);
}

.pick--cmp {
  background: color-mix(in srgb, var(--warning) 14%, transparent);
}

.pick--off {
  opacity: 0.6;
}

.badges {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 2px;
}

.debut {
  font-size: var(--fs-xs);
  color: var(--text-muted);
}

.reason {
  font-size: var(--fs-xs);
  color: var(--danger);
}

.reason--warn {
  color: var(--warning);
}

.ties {
  display: flex;
  flex-wrap: wrap;
  gap: 0 var(--sp-2);
  font-size: var(--fs-xs);
}

.tie {
  color: var(--success);
}

.tie--feud {
  color: var(--danger);
}

.metric {
  min-width: 26px;
  font-size: var(--fs-xs);
  font-weight: 700;
  color: var(--text-muted);
  text-align: end;
}

.check {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid var(--border-light);
  color: var(--accent);
}

.check--cmp {
  border-radius: 6px;
  color: var(--warning);
}

.pick--on .check {
  border-color: var(--accent);
}

.compare-bar {
  display: flex;
  justify-content: space-between;
  gap: var(--sp-2);
}

.sheet-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
  padding: var(--sp-2) var(--sp-3) calc(var(--sp-3) + var(--safe-bottom));
}

.sheet-label {
  margin-top: var(--sp-2);
  font-size: var(--fs-sm);
}

.cmp {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
  font-size: var(--fs-sm);
}

.cmp th,
.cmp td {
  padding: var(--sp-1);
  border-bottom: 1px solid var(--border-light);
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.cmp .cmp-label {
  width: 30%;
  text-align: start;
  font-weight: 600;
  color: var(--text-muted);
  white-space: normal;
}

.cmp-name {
  font-weight: 800;
}

.cmp-best {
  color: var(--success);
  font-weight: 800;
}
</style>
