<script setup lang="ts">
import { computed, ref, watch } from "vue"
import { useI18n } from "vue-i18n"
import { useRoute, useRouter } from "vue-router"
import { Check, Sparkles } from "@lucide/vue"
import { AppButton, AppChip, AppSubTabBar } from "@/components/ui"
import { PageShell, StatPill, StickyCta } from "@/modules/core/components"
import { PlayerRow } from "@/modules/squad/components/list"
import { useWorldStore } from "@/modules/world/store"
import { pickSquad, available } from "@/engine/ai/squad"
import { positionGroup } from "@/engine/players/ability"
import { formatDate } from "@/i18n/dates"
import { abilityTone } from "@/modules/core/utils/format"
import { showAlert } from "@/composables/useDialog"
import { unavailableIn } from "@/modules/squad/utils/availability"
import { relationsOf } from "@/modules/squad/utils/chemistry"
import type { Player } from "@/engine/types"

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const world = useWorldStore()

const pending = world.derive((w) => w.state.pendingCallup, null)
const pool = world.derive(
  (w) => (w.state.career.nationId ? w.pool(w.state.career.nationId) : []),
  [] as Player[]
)
const compId = computed(() =>
  pending.value?.kind === "callup" && world.world?.state.competitions[pending.value.squadFor]
    ? pending.value.squadFor
    : undefined
)

const selected = ref<Set<string>>(new Set())
/** Players promised a place in this squad (see engine/players/talks.ts). */
const promised = world.derive(
  (w) => new Set(w.state.career.talks?.promises ?? []),
  new Set<string>()
)
const group = ref("GK")

// Above the watch below: it runs at once and reaches this through canPick.
const squadKey = computed(() =>
  pending.value?.kind === "callup" ? pending.value.squadFor : undefined
)

// Start from the previous squad, keeping whoever is still available.
watch(
  pool,
  (list) => {
    if (selected.value.size || !world.world || !world.me) return
    const prev = world.world.state.nations[world.me].squad
    const picked = new Set(prev.filter((id) => list.some((p) => p.id === id && canPick(p))))
    // Players he was promised a place start in it, if they can come.
    for (const id of promised.value) {
      const p = list.find((x) => x.id === id)
      if (p && canPick(p) && picked.size < 26) picked.add(id)
    }
    // Sent from the under-21s with a player to bring up: he starts in the squad.
    const add = list.find((p) => p.id === route.query.add)
    if (add && canPick(add) && picked.size < 26) {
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

const counts = computed(() => {
  const c: Record<string, number> = { GK: 0, DEF: 0, MID: 0, FWD: 0 }
  for (const id of selected.value) {
    const p = world.world?.state.players[id]
    if (p) c[positionGroup(p.pos)]++
  }
  return c
})

const list = computed(() =>
  pool.value.filter((p) => positionGroup(p.pos) === group.value).sort((a, b) => b.ca - a.ca)
)

/** His feuds and friendships with the players already named, to weigh before naming him. */
function ties(p: Player) {
  const named = [...selected.value]
    .map((id) => world.world?.state.players[id])
    .filter((x): x is Player => !!x)
  return relationsOf(p, named).filter((r) => r.kind !== "clubmates")
}

function toggle(p: Player) {
  if (!canPick(p)) return
  const s = new Set(selected.value)
  if (s.has(p.id)) s.delete(p.id)
  else if (s.size < 26) s.add(p.id)
  selected.value = s
}

function suggest() {
  if (!world.world) return
  selected.value = new Set(
    pickSquad(
      pool.value,
      world.date,
      26,
      [...selected.value],
      released,
      world.world.state.career.talks?.promises ?? []
    )
  )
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
  <PageShell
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
      <AppButton variant="tonal" @click="suggest">
        <Sparkles :size="16" />
        {{ t("squad.callup.suggest") }}
      </AppButton>
    </template>

    <div class="summary">
      <AppChip :variant="selected.size >= 23 ? 'success' : 'warning'" size="sm">
        {{ selected.size }}/26
      </AppChip>
      <span v-for="(n, g) in counts" :key="g" class="summary-count">{{ g }} {{ n }}</span>
    </div>

    <AppSubTabBar
      :model-value="group"
      :options="
        ['GK', 'DEF', 'MID', 'FWD'].map((g) => ({
          value: g,
          label: `${t('squad.pos.' + g)} (${counts[g]})`,
        }))
      "
      size="sm"
      @update:model-value="(v) => (group = v)"
    />

    <div class="list">
      <button
        v-for="p in list"
        :key="p.id"
        class="pick"
        :class="{ 'pick--on': selected.has(p.id), 'pick--off': !!unavailableReason(p) }"
        @click="toggle(p)"
      >
        <PlayerRow :player="p" static>
          <template #extra>
            <div v-if="unavailableReason(p)" class="reason">{{ unavailableReason(p) }}</div>
            <div v-else-if="ties(p).length" class="ties">
              <span
                v-for="r in ties(p).slice(0, 3)"
                :key="r.player.id"
                :class="r.kind === 'feud' ? 'tie tie--feud' : 'tie'"
              >
                {{ t(`bond.${r.kind}`) }}: {{ r.player.last }}
              </span>
            </div>
            <div v-else-if="world.world?.suspendedNext(p)" class="reason">
              {{ t("squad.callup.suspendedNext") }}
            </div>
            <div v-else-if="world.world?.oneFromBan(p)" class="reason reason--warn">
              {{ t("squad.callup.oneBooking") }}
            </div>
          </template>
          <template #trailing>
            <AppChip v-if="promised.has(p.id)" variant="accent" size="xs">
              {{ t("talk.promised") }}
            </AppChip>
            <StatPill :value="Math.round(p.ca)" :tone="abilityTone(p.ca)" />
            <span class="check"><Check v-if="selected.has(p.id)" :size="16" /></span>
          </template>
        </PlayerRow>
      </button>
    </div>

    <StickyCta>
      <AppButton variant="filled" block :disabled="selected.size < minSquad" @click="confirm">
        {{ t("squad.callup.announce") }}
      </AppButton>
    </StickyCta>
  </PageShell>
</template>

<style scoped>
.summary {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  font-size: var(--fs-sm);
  color: var(--text-muted);
}

.list {
  border-radius: var(--radius);
  background: var(--surface);
  overflow: hidden;
}

.pick {
  display: block;
  width: 100%;
  padding: 0;
  border: none;
  background: none;
  color: inherit;
  text-align: start;
}

.pick--on {
  background: var(--accent-subtle);
}

.pick--off {
  opacity: 0.6;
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

.check {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid var(--border-light);
  color: var(--accent);
}

.pick--on .check {
  border-color: var(--accent);
}
</style>
