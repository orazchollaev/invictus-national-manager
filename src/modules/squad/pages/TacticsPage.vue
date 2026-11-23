<script setup lang="ts">
import { computed, ref, watch } from "vue"
import { useI18n } from "vue-i18n"
import { onBeforeRouteLeave, useRouter } from "vue-router"
import { ArrowDown, ArrowUp, Copy, Move, Sparkles, Trash2, TriangleAlert } from "@lucide/vue"
import {
  AppButton,
  AppButtonGroup,
  AppCard,
  AppField,
  AppSectionHeader,
  AppSelect,
  AppSheet,
  AppSubTabBar,
  AppToggle,
} from "@/components/ui"
import { PageShell, StatPill, StickyCta } from "@/modules/core/components"
import { FormationPicker, PitchView } from "@/modules/squad/components/pitch"
import { OppositionCard } from "@/modules/match/components/scout"
import {
  lineOptions,
  mentalityOptions,
  pressingOptions,
  tempoOptions,
  widthOptions,
} from "@/modules/squad/constants"
import { PlayerRow } from "@/modules/squad/components/list"
import { useWorldStore } from "@/modules/world/store"
import { FORMATIONS } from "@/engine/match/formations"
import { aiTeamSheet, pickBench } from "@/engine/ai/squad"
import { matchAbility, positionFit, positionGroup, surname } from "@/engine/players/ability"
import type {
  Formation,
  Level,
  Mentality,
  OppositionOrder,
  PlayerOrder,
  SheetSlot,
  Tactics,
} from "@/engine/match/types"
import type { Player, PositionGroup } from "@/engine/types"
import type { UserTeam } from "@/engine/world/types"
import { showAlert, showConfirm } from "@/composables/useDialog"
import { unavailableIn } from "@/modules/squad/utils/availability"
import { spiritLabel, spiritOf } from "@/engine/players/bonds"
import { bondLines, chemistryWith, signed } from "@/modules/squad/utils/chemistry"
import {
  carryFormation,
  lineStrength,
  lineupDiff,
  placePlayer,
  swapSlots,
  type Line,
} from "@/modules/squad/utils/lineup"
import { abilityTone } from "@/modules/core/utils/format"
import { formatDate } from "@/i18n/dates"
import { nationName } from "@/i18n/text"
import { useSettingsStore } from "@/modules/settings/store"

const { t } = useI18n()
const settings = useSettingsStore()

const router = useRouter()
const world = useWorldStore()

/** The squad if one is named, otherwise the whole pool. */
const squad = world.derive((w) => {
  const id = w.state.career.nationId
  if (!id) return [] as Player[]
  const n = w.state.nations[id]
  return n.squad.length ? n.squad.map((pid) => w.state.players[pid]).filter(Boolean) : w.pool(id)
}, [] as Player[])

const byId = computed(() => new Map(squad.value.map((p) => [p.id, p])))
const player = (id: string) => byId.value.get(id) ?? world.world?.state.players[id]
const nameOf = (id: string) => {
  const p = player(id)
  return p ? surname(p) : "—"
}

// Out of work there is no team to set up: the squad page says so.
if (!world.me) void router.replace("/squad")

/** No eleven saved yet: the first visit is the set-up, starting from a blank sheet. */
const setup = !world.world?.state.userTeam

function initial(): UserTeam {
  const ut = world.world!.state.userTeam
  if (ut) return JSON.parse(JSON.stringify(ut)) as UserTeam
  return {
    tactics: { formation: "4-4-2", mentality: 0, pressing: 1, tempo: 1, line: 1, width: 1 },
    xi: [],
    bench: [],
  }
}

const team = ref(initial())
/** On the set-up the formation is the user's first choice; the pitch waits for it. */
const formationChosen = ref(!setup)
const selectedSlot = ref<number | null>(null)

type Tab = "lineup" | "plan" | "orders"
const tab = ref<Tab>("lineup")
const TABS = computed(() => [
  { value: "lineup", label: t("squad.tactics.tabLineup") },
  { value: "plan", label: t("squad.tactics.tabPlan") },
  { value: "orders", label: t("squad.tactics.tabOrders") },
])

/** Leaving with edits that were never saved would play the old eleven; ask first. */
let baseline = JSON.stringify(team.value)
let saved = false
onBeforeRouteLeave(async () => {
  if (saved || JSON.stringify(team.value) === baseline) return true
  return showConfirm(t("squad.tactics.leaveConfirm"), {
    confirmLabel: t("squad.tactics.leave"),
    dangerous: true,
  })
})

const positions = computed(() => FORMATIONS[team.value.tactics.formation])
const slots = computed(() => positions.value.map((_, i) => team.value.xi[i]?.playerId || null))
const inXI = computed(() => new Set(slots.value.filter(Boolean) as string[]))

function setFormation(f: Formation) {
  formationChosen.value = true
  team.value.tactics.formation = f
  team.value.xi = carryFormation(team.value.xi, FORMATIONS[f])
}

function swap(a: number, b: number) {
  team.value.xi = swapSlots(team.value.xi, positions.value, a, b)
  selectedSlot.value = null
}

const GROUP_OPTIONS = [
  { value: "ALL", label: t("common.all") },
  { value: "GK", label: t("squad.pos.GK") },
  { value: "DEF", label: t("squad.pos.DEF") },
  { value: "MID", label: t("squad.pos.MID") },
  { value: "FWD", label: t("squad.pos.FWD") },
]

/** Opens on the tapped slot's line; "ALL" shows the whole squad. */
const groupFilter = ref<PositionGroup | "ALL">("ALL")
watch(selectedSlot, (i) => {
  if (i !== null) groupFilter.value = positionGroup(FORMATIONS[team.value.tactics.formation][i])
})

const candidates = computed(() => {
  if (selectedSlot.value === null) return []
  const pos = FORMATIONS[team.value.tactics.formation][selectedSlot.value]
  const g = groupFilter.value
  const pool =
    g === "ALL"
      ? squad.value
      : squad.value.filter((p) => [p.pos, ...p.alt].some((q) => positionGroup(q) === g))
  return [...pool].sort(
    (a, b) => matchAbility(b) * positionFit(b, pos) - matchAbility(a) * positionFit(a, pos)
  )
})

function choose(p: Player) {
  const i = selectedSlot.value
  if (i === null) return
  team.value.xi = placePlayer(team.value.xi, positions.value, i, p.id)
  selectedSlot.value = null
}

/** Who is in the eleven now, and what they give each other. */
const eleven = computed(() =>
  slots.value
    .filter(Boolean)
    .map((id) => player(id!)!)
    .filter(Boolean)
)
const spirit = computed(() => spiritOf(eleven.value))
const ties = computed(() => bondLines(eleven.value, (id) => world.world?.clubs.get(id)?.name))

/** What a player would add to the eleven through his bonds, in place of whoever holds the slot. */
function chem(p: Player): number {
  const i = selectedSlot.value
  const holder = i === null || !slots.value[i] ? undefined : player(slots.value[i]!)
  return chemistryWith(p, eleven.value, holder)
}

// ── Strength by line ────────────────────────────────────────────────────────

const LINES: Line[] = ["GK", "DEF", "MID", "FWD"]
const strength = computed(() =>
  lineStrength(
    slots.value.map((id) => (id ? player(id) : undefined)),
    positions.value
  )
)
const offPosition = computed(() => LINES.reduce((n, l) => n + strength.value[l].offPosition, 0))
const empty = computed(() => slots.value.filter((s) => !s).length)

// ── The staff's eleven ──────────────────────────────────────────────────────

function staffSheet() {
  const me = world.world?.state.career.nationId
  if (!me) return null
  // Before a formation is chosen the staff pick the one that suits the squad.
  const { formation: _formation, ...instructions } = team.value.tactics
  return aiTeamSheet(
    me,
    squad.value,
    world.date,
    formationChosen.value ? team.value.tactics : instructions
  )
}

type Sheet = NonNullable<ReturnType<typeof staffSheet>>
/** The staff's pick, waiting for the user's yes before it replaces his eleven. */
const proposal = ref<Sheet | null>(null)
const proposalDiff = computed(() => {
  const p = proposal.value
  if (!p) return null
  const before: SheetSlot[] = slots.value.map((id, i) => ({
    playerId: id ?? "",
    pos: positions.value[i],
  }))
  return lineupDiff(before, p.xi)
})

function applySheet(sheet: Sheet) {
  team.value.tactics.formation = sheet.tactics.formation
  formationChosen.value = true
  team.value.xi = sheet.xi
  team.value.captainId = sheet.captainId
  team.value.penaltyTakerId = sheet.penaltyTakerId
  team.value.setPieceTakerId = sheet.setPieceTakerId
  proposal.value = null
}

/** An empty sheet takes the staff's eleven at once; a full one sees the changes first. */
function auto() {
  const sheet = staffSheet()
  if (!sheet) return
  if (!formationChosen.value || inXI.value.size === 0) applySheet(sheet)
  else proposal.value = sheet
}

// A beginner's first visit opens on the staff's recommendation instead of a blank sheet.
if (setup && settings.assistLevel === "beginner") {
  auto()
  baseline = JSON.stringify(team.value)
}

const xiOptions = computed(() =>
  [...inXI.value].map((id) => ({
    value: id,
    label: `${player(id)?.first ?? ""} ${player(id)?.last ?? ""}`,
  }))
)

// ── Game plans ──────────────────────────────────────────────────────────────

type PlanKey = "a" | "b" | "c"
/** The plan whose instructions the card below edits; Plan A is the one the side starts with. */
const plan = ref<PlanKey>("a")
const PLAN_KEYS: PlanKey[] = ["a", "b", "c"]
const planLabel = (k: PlanKey) => t(`squad.orders.plan${k.toUpperCase()}`)
const planOf = (k: PlanKey): Tactics | null =>
  k === "a" ? team.value.tactics : (team.value.plans?.[k] ?? null)
const PLAN_OPTIONS = computed(() =>
  PLAN_KEYS.map((k) => ({
    value: k,
    label: planOf(k) ? planLabel(k) : `${planLabel(k)} +`,
  }))
)
/** The tactics being edited: Plan A, or Plan B or C once started. */
const cur = computed<Tactics | null>(() => planOf(plan.value))
const tac = () => cur.value ?? team.value.tactics
/** Plans that exist and can seed the one being started. */
const sources = computed(() => PLAN_KEYS.filter((k) => k !== plan.value && planOf(k)))

function copyPlan(from: PlanKey) {
  if (plan.value === "a") return
  const src = planOf(from)
  if (!src) return
  team.value.plans = { ...team.value.plans, [plan.value]: { ...src } }
}

async function clearPlan() {
  const k = plan.value
  if (k === "a") return
  const ok = await showConfirm(t("squad.orders.clearConfirm", { plan: planLabel(k) }), {
    confirmLabel: t("squad.orders.clearPlan"),
    dangerous: true,
  })
  if (!ok) return
  const plans = { ...team.value.plans }
  delete plans[k]
  team.value.plans = plans
}

/** Plan formations, marked in the formation strip so the user sees his alternatives. */
const planFormations = computed(
  () =>
    (["b", "c"] as const)
      .map((k) => team.value.plans?.[k]?.formation)
      .filter((f) => !!f) as Formation[]
)

// ── Individual instructions ─────────────────────────────────────────────────

const ORDERS: PlayerOrder[] = ["forward", "back", "shoot", "hold"]
const orderOptions = computed(() => [
  { value: "none", label: t("squad.orders.none") },
  ...ORDERS.map((o) => ({ value: o, label: t(`squad.orders.${o}`) })),
])
/** The outfield players of the eleven, in formation order. */
const outfield = computed(() =>
  slots.value
    .map((id, i) => ({ id, pos: positions.value[i] }))
    .filter(
      (x): x is { id: string; pos: (typeof positions.value)[number] } => !!x.id && x.pos !== "GK"
    )
)
function setOrder(id: string, v: string) {
  const orders = { ...team.value.orders }
  if (v === "none") delete orders[id]
  else orders[id] = v as PlayerOrder
  team.value.orders = orders
}

const mentality = computed({
  get: () => String(tac().mentality),
  set: (v: string) => (tac().mentality = Number(v) as Mentality),
})
const pressing = computed({
  get: () => String(tac().pressing),
  set: (v: string) => (tac().pressing = Number(v) as Level),
})
const line = computed({
  get: () => String(tac().line ?? 1),
  set: (v: string) => (tac().line = Number(v) as Level),
})
const width = computed({
  get: () => String(tac().width ?? 1),
  set: (v: string) => (tac().width = Number(v) as Level),
})
const counter = computed({
  get: () => tac().counter ?? false,
  set: (v: boolean) => (tac().counter = v),
})
const tempo = computed({
  get: () => String(tac().tempo),
  set: (v: string) => (tac().tempo = Number(v) as Level),
})

// ── Opposition: the next match's key men ────────────────────────────────────

const next = world.derive((w) => {
  const me = w.state.career.nationId
  const f = me ? w.nextFixture(me) : null
  if (!f || !w.userNation) return null
  const report = w.scout(f)
  return report ? { fixture: f, keys: report.key, opp: f.home === me ? f.away : f.home } : null
}, null)

const opposition = computed<OppositionOrder | null>(() => {
  const o = team.value.opposition
  return o && o.fixtureId === next.value?.fixture.id ? { playerId: o.playerId, kind: o.kind } : null
})
function setOpposition(order: OppositionOrder | null) {
  const f = next.value?.fixture
  if (!f) return
  team.value.opposition = order ? { ...order, fixtureId: f.id } : undefined
}

async function save() {
  if (!formationChosen.value) return showAlert(t("squad.tactics.chooseFormation"))
  const xi = FORMATIONS[team.value.tactics.formation]
    .map((pos, i) => ({ playerId: slots.value[i] ?? "", pos }))
    .filter((s) => s.playerId)
  if (xi.length < 11) return showAlert(t("squad.tactics.fillAll"))
  const blocked = unavailableIn(
    xi.map((s) => player(s.playerId)),
    world.date,
    true,
    (p) => world.world?.suspendedNext(p) ?? !!p.banned
  )
  if (blocked.length)
    return showAlert(t("squad.tactics.replaceFirst", { list: blocked.join("; ") }))
  const bench = pickBench(squad.value, xi, world.date)
  world.setUserTeam({ ...team.value, xi, bench, tactics: { ...(team.value.tactics as Tactics) } })
  saved = true
  router.back()
}
</script>

<template>
  <PageShell
    :title="t(setup ? 'squad.tactics.setupTitle' : 'squad.tactics.title')"
    :subtitle="t('squad.tactics.subtitle')"
    back
  >
    <p v-if="settings.assistantPicks" class="assistant-note">
      {{ t("squad.tactics.assistantNote") }}
    </p>
    <p v-else-if="setup" class="assistant-note">
      {{ t("squad.tactics.setupNote") }}
    </p>
    <template #actions>
      <AppButton variant="tonal" @click="auto">
        <Sparkles :size="16" />
        {{ t("squad.tactics.bestXI") }}
      </AppButton>
    </template>

    <AppSubTabBar
      :model-value="tab"
      :options="TABS"
      size="sm"
      @update:model-value="(v) => (tab = v as Tab)"
    />

    <!-- ── Line-up ── -->
    <template v-if="tab === 'lineup'">
      <section class="block">
        <span class="block-label">{{ t("match.tactics.formation") }}</span>
        <FormationPicker
          :model-value="formationChosen ? team.tactics.formation : ''"
          :marked="planFormations"
          @update:model-value="setFormation"
        />
      </section>

      <p v-if="!formationChosen" class="assistant-note">{{ t("squad.tactics.chooseFormation") }}</p>
      <template v-else>
        <PitchView
          :formation="team.tactics.formation"
          :slots="slots"
          :player="player"
          :selected="selectedSlot"
          draggable
          @select="(i) => (selectedSlot = i)"
          @swap="swap"
        />
        <p class="hint">
          <Move :size="14" />
          {{ t("squad.tactics.dragHint") }}
        </p>

        <AppCard padding="md" class="lines">
          <AppSectionHeader :title="t('squad.tactics.lines')" />
          <div class="line-grid">
            <div v-for="l in LINES" :key="l" class="line-cell">
              <span class="line-name">{{ t(`squad.pos.${l}`) }}</span>
              <StatPill
                :value="strength[l].value === null ? '–' : Math.round(strength[l].value as number)"
                :tone="
                  strength[l].value === null
                    ? 'var(--text-muted)'
                    : abilityTone(strength[l].value as number)
                "
              />
            </div>
          </div>
          <p v-if="empty" class="warn">
            <TriangleAlert :size="14" />
            {{ t("squad.tactics.emptySlots", { n: empty }) }}
          </p>
          <p v-if="offPosition" class="warn">
            <TriangleAlert :size="14" />
            {{ t("squad.tactics.offPosition", { n: offPosition }) }}
          </p>
          <p class="legend-line">
            <span class="fit-dot fit-dot--good"></span>
            {{ t("squad.tactics.fitGood") }}
            <span class="fit-dot fit-dot--near"></span>
            {{ t("squad.tactics.fitNear") }}
            <span class="fit-dot fit-dot--off"></span>
            {{ t("squad.tactics.fitOff") }}
          </p>
        </AppCard>

        <AppCard padding="md" class="chemistry">
          <details>
            <summary class="fold-title">
              {{ t("squad.tactics.chemistry") }} · {{ $tx(spiritLabel(spirit)) }}
            </summary>
            <div class="fold-body">
              <span class="tie-note">{{ t("squad.tactics.chemistryNote") }}</span>
              <ul v-if="ties.length" class="ties">
                <li v-for="tie in ties" :key="tie.key" class="tie" :class="`tie--${tie.kind}`">
                  <span class="tie-points">{{ signed(tie.points) }}</span>
                  {{ tie.text }}
                </li>
              </ul>
              <p v-else class="tie-note">{{ t("squad.tactics.noTies") }}</p>
            </div>
          </details>
        </AppCard>
      </template>
    </template>

    <!-- ── Team plan ── -->
    <template v-else-if="tab === 'plan'">
      <AppCard padding="md" class="instructions">
        <AppField
          :label="t('squad.orders.plans')"
          :hint="t('squad.orders.plansHint')"
          layout="stack"
        >
          <AppButtonGroup
            :model-value="plan"
            block
            :options="PLAN_OPTIONS"
            @update:model-value="(v) => (plan = v as PlanKey)"
          />
        </AppField>
        <div v-if="!cur" class="start-plan">
          <p class="tie-note">{{ t("squad.orders.emptyPlan", { plan: planLabel(plan) }) }}</p>
          <AppButton v-for="k in sources" :key="k" variant="tonal" block @click="copyPlan(k)">
            <Copy :size="16" />
            {{ t("squad.orders.copyFrom", { plan: planLabel(k) }) }}
          </AppButton>
        </div>
        <template v-else>
          <template v-if="plan !== 'a'">
            <span class="block-label">{{ t("match.tactics.formation") }}</span>
            <FormationPicker
              :model-value="cur.formation"
              @update:model-value="(f) => (cur!.formation = f)"
            />
          </template>
          <AppField
            :label="t('squad.tactics.mentality')"
            :hint="t('squad.orders.mentalityHint')"
            layout="stack"
          >
            <AppSelect v-model="mentality" :options="mentalityOptions()" />
          </AppField>
        </template>
      </AppCard>

      <template v-if="cur">
        <AppCard padding="md" class="instructions">
          <AppSectionHeader :title="t('squad.tactics.inPossession')" />
          <AppField
            :label="t('squad.tactics.tempo')"
            :hint="t('squad.orders.tempoHint')"
            layout="stack"
          >
            <AppButtonGroup v-model="tempo" block :options="tempoOptions()" />
          </AppField>
          <AppField
            :label="t('squad.tactics.width')"
            :hint="t('squad.orders.widthHint')"
            layout="stack"
          >
            <AppButtonGroup v-model="width" block :options="widthOptions()" />
          </AppField>
        </AppCard>

        <AppCard padding="md" class="instructions">
          <AppSectionHeader :title="t('squad.tactics.outOfPossession')" />
          <AppField
            :label="t('squad.tactics.pressing')"
            :hint="t('squad.orders.pressingHint')"
            layout="stack"
          >
            <AppButtonGroup v-model="pressing" block :options="pressingOptions()" />
          </AppField>
          <AppField
            :label="t('squad.tactics.line')"
            :hint="t('squad.orders.lineHint')"
            layout="stack"
          >
            <AppButtonGroup v-model="line" block :options="lineOptions()" />
          </AppField>
        </AppCard>

        <AppCard padding="md" class="instructions">
          <AppSectionHeader :title="t('squad.tactics.transition')" />
          <AppField
            :label="t('squad.tactics.counter')"
            :hint="t('squad.orders.counterHint')"
            layout="row"
          >
            <AppToggle v-model="counter" :aria-label="t('squad.tactics.counter')" />
          </AppField>
        </AppCard>

        <AppButton v-if="plan !== 'a'" variant="text" block class="danger" @click="clearPlan">
          <Trash2 :size="16" />
          {{ t("squad.orders.clearPlan") }}
        </AppButton>
      </template>
    </template>

    <!-- ── Orders: the opponent, single players and the takers ── -->
    <template v-else>
      <template v-if="next && !settings.assistantPicks">
        <p class="next-line">
          {{
            t("squad.tactics.nextMatch", {
              name: nationName(next.opp),
              date: formatDate(next.fixture.date),
            })
          }}
        </p>
        <OppositionCard
          :keys="next.keys"
          :name="(id) => nameOf(id)"
          :value="opposition"
          @change="setOpposition"
        />
      </template>
      <p v-else-if="!next" class="tie-note">{{ t("squad.tactics.noNextMatch") }}</p>

      <AppCard padding="md" class="instructions">
        <AppSectionHeader :title="t('squad.tactics.leaders')" />
        <AppField
          :label="t('squad.tactics.captain')"
          :hint="t('squad.orders.captainHint')"
          layout="stack"
        >
          <AppSelect
            :model-value="team.captainId ?? ''"
            :options="xiOptions"
            :placeholder="t('squad.tactics.choose')"
            @update:model-value="(v) => (team.captainId = v)"
          />
        </AppField>
        <AppField :label="t('squad.tactics.penalties')" layout="stack">
          <AppSelect
            :model-value="team.penaltyTakerId ?? ''"
            :options="xiOptions"
            :placeholder="t('squad.tactics.choose')"
            @update:model-value="(v) => (team.penaltyTakerId = v)"
          />
        </AppField>
        <AppField
          :label="t('squad.tactics.setPieces')"
          :hint="t('squad.orders.setPiecesHint')"
          layout="stack"
        >
          <AppSelect
            :model-value="team.setPieceTakerId ?? ''"
            :options="xiOptions"
            :placeholder="t('squad.tactics.choose')"
            @update:model-value="(v) => (team.setPieceTakerId = v)"
          />
        </AppField>
      </AppCard>

      <AppCard padding="md" class="instructions">
        <AppSectionHeader :title="t('squad.orders.title')" />
        <span class="tie-note">{{ t("squad.orders.hint") }}</span>
        <p v-if="!outfield.length" class="tie-note">{{ t("squad.tactics.ordersEmpty") }}</p>
        <AppField
          v-for="o in outfield"
          :key="o.id"
          :label="`${o.pos} · ${player(o.id)?.last ?? ''}`"
          layout="row"
        >
          <AppSelect
            :model-value="String(team.orders?.[o.id] ?? 'none')"
            :options="orderOptions"
            @update:model-value="(v) => setOrder(o.id, String(v))"
          />
        </AppField>
        <ul class="legend">
          <li v-for="o in ORDERS" :key="o">
            <strong>{{ t(`squad.orders.${o}`) }}</strong>
            — {{ t(`squad.orders.${o}Hint`) }}
          </li>
        </ul>
      </AppCard>
    </template>

    <StickyCta above-nav>
      <AppButton variant="filled" block @click="save">{{ t("squad.tactics.save") }}</AppButton>
    </StickyCta>

    <AppSheet
      v-if="selectedSlot !== null"
      :title="t('squad.tactics.pick', { pos: FORMATIONS[team.tactics.formation][selectedSlot] })"
      max-height="min(640px, 85dvh)"
      max-height-mobile="85dvh"
      @close="selectedSlot = null"
    >
      <div class="pick-filter">
        <AppSubTabBar
          :model-value="groupFilter"
          :options="GROUP_OPTIONS"
          size="sm"
          @update:model-value="(v) => (groupFilter = v as PositionGroup | 'ALL')"
        />
      </div>
      <div class="pick-list">
        <button v-for="p in candidates" :key="p.id" class="pick" @click="choose(p)">
          <PlayerRow :player="p" static compact>
            <template #trailing>
              <span
                v-if="signed(chem(p))"
                class="chem"
                :class="chem(p) > 0 ? 'chem--up' : 'chem--down'"
                :title="t('squad.tactics.chemWith')"
              >
                {{ signed(chem(p)) }}
              </span>
              <span v-if="inXI.has(p.id)" class="in-xi">{{ t("squad.tactics.inXI") }}</span>
              <StatPill
                :value="
                  Math.round(
                    matchAbility(p) *
                      positionFit(p, FORMATIONS[team.tactics.formation][selectedSlot!])
                  )
                "
                :tone="
                  positionFit(p, FORMATIONS[team.tactics.formation][selectedSlot!]) >= 1
                    ? 'var(--success)'
                    : 'var(--warning)'
                "
              />
            </template>
          </PlayerRow>
        </button>
      </div>
    </AppSheet>

    <AppSheet
      v-if="proposal && proposalDiff"
      :title="t('squad.tactics.staffXI')"
      :subtitle="t('squad.tactics.staffXIHint')"
      max-height="min(640px, 85dvh)"
      max-height-mobile="85dvh"
      @close="proposal = null"
    >
      <div class="proposal">
        <p v-if="proposal.tactics.formation !== team.tactics.formation" class="change">
          {{
            t("squad.tactics.formationChange", {
              from: team.tactics.formation,
              to: proposal.tactics.formation,
            })
          }}
        </p>
        <p
          v-if="
            !proposalDiff.in.length &&
            !proposalDiff.moved.length &&
            proposal.tactics.formation === team.tactics.formation
          "
          class="tie-note"
        >
          {{ t("squad.tactics.noChanges") }}
        </p>
        <ul class="changes">
          <li v-for="(id, i) in proposalDiff.in" :key="id" class="change-row">
            <span class="change-in">
              <ArrowUp :size="14" />
              {{ nameOf(id) }}
            </span>
            <span v-if="proposalDiff.out[i]" class="change-out">
              <ArrowDown :size="14" />
              {{ nameOf(proposalDiff.out[i]) }}
            </span>
          </li>
          <li v-for="id in proposalDiff.out.slice(proposalDiff.in.length)" :key="id">
            <span class="change-out">
              <ArrowDown :size="14" />
              {{ nameOf(id) }}
            </span>
          </li>
          <li v-for="id in proposalDiff.moved" :key="`m-${id}`" class="change-moved">
            <Move :size="14" />
            {{ nameOf(id) }} → {{ proposal.xi.find((s) => s.playerId === id)?.pos }}
          </li>
        </ul>
        <div class="proposal-actions">
          <AppButton variant="outlined" @click="proposal = null">
            {{ t("common.cancel") }}
          </AppButton>
          <AppButton variant="filled" @click="applySheet(proposal)">
            {{ t("squad.tactics.useStaffXI") }}
          </AppButton>
        </div>
      </div>
    </AppSheet>
  </PageShell>
</template>

<style scoped>
.block {
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
}

.block-label {
  font-size: var(--fs-sm);
  font-weight: 700;
  color: var(--text-muted);
}

.hint {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--sp-1);
  margin: 0;
  font-size: var(--fs-xs);
  color: var(--text-muted);
  text-align: center;
}

.lines :deep(.card-body),
.chemistry :deep(.card-body),
.instructions :deep(.card-body) {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
}

.instructions :deep(.card-body) {
  gap: var(--sp-3);
}

.line-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--sp-2);
}

.line-cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.line-name {
  font-size: var(--fs-xs);
  font-weight: 700;
  color: var(--text-muted);
}

.warn {
  display: flex;
  align-items: center;
  gap: var(--sp-1);
  margin: 0;
  font-size: var(--fs-sm);
  color: var(--warning);
}

.legend-line {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px var(--sp-2);
  margin: 0;
  font-size: var(--fs-xs);
  color: var(--text-muted);
}

.fit-dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  margin-inline-end: -4px;
  border-radius: 50%;
  border: 2px solid;
}

.fit-dot--good {
  border-color: var(--fit-good);
}

.fit-dot--near {
  border-color: var(--fit-near);
}

.fit-dot--off {
  border-color: var(--fit-off);
}

.fold-title {
  cursor: pointer;
  font-weight: 700;
}

.fold-body {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
  margin-top: var(--sp-2);
}

.start-plan {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
}

.danger {
  color: var(--danger);
}

.next-line {
  margin: 0;
  font-size: var(--fs-sm);
  font-weight: 700;
}

.tie-note {
  margin: 0;
  font-size: var(--fs-xs);
  color: var(--text-muted);
}

.ties {
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: var(--fs-sm);
}

.tie {
  padding: 2px 0;
}

.tie-points {
  display: inline-block;
  min-width: 34px;
  font-weight: 700;
  color: var(--success);
}

.tie--feud .tie-points {
  color: var(--danger);
}

.chem {
  font-size: var(--fs-xs);
  font-weight: 700;
}

.chem--up {
  color: var(--success);
}

.chem--down {
  color: var(--danger);
}

.pick-filter {
  flex-shrink: 0;
  padding: var(--sp-2) var(--sp-3);
  border-bottom: 1px solid var(--border-light);
}

.pick-list {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding-bottom: env(safe-area-inset-bottom);
}

.pick {
  display: block;
  width: 100%;
  flex-shrink: 0;
  padding: 0;
  border: none;
  background: none;
  color: inherit;
  text-align: start;
}

.in-xi {
  font-size: var(--fs-xs);
  font-weight: 700;
  color: var(--accent);
}

.legend {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
  font-size: var(--fs-xs);
  color: var(--text-muted);
}

.assistant-note {
  margin: 0;
  padding: var(--sp-2) var(--sp-3);
  border-radius: var(--radius);
  background: var(--accent-subtle);
  color: var(--accent);
  font-size: var(--fs-sm);
}

.proposal {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
  padding: var(--sp-3) var(--sp-3) calc(var(--sp-3) + var(--safe-bottom));
}

.change {
  margin: 0;
  font-weight: 700;
}

.changes {
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: var(--fs-sm);
}

.change-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0 var(--sp-3);
}

.change-in,
.change-out,
.change-moved {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.change-in {
  color: var(--success);
}

.change-out {
  color: var(--danger);
}

.change-moved {
  color: var(--text-muted);
}

.proposal-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--sp-2);
  margin-top: var(--sp-2);
}
</style>
