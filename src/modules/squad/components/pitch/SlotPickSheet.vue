<script setup lang="ts">
/**
 * Picking who plays in one slot of the eleven. Players are grouped by how well they fit
 * the slot, each with his strength there, form, sharpness and what he adds to the
 * eleven's chemistry. Whoever holds the slot now sits on top; anyone out of the next
 * match (injured or banned) sinks to the bottom of his group.
 */
import { computed, ref, watch } from "vue"
import { useI18n } from "vue-i18n"
import { Activity, Ban, Check, Cross, TrendingDown, TrendingUp } from "@lucide/vue"
import { AppSheet, AppSubTabBar } from "@/components/ui"
import { StatPill } from "@/modules/core/components"
import { PersonFace } from "@/modules/core/components/face"
import { age, positionTone } from "@/modules/core/utils/format"
import { useWorldStore } from "@/modules/world/store"
import { matchAbility, positionFit, positionGroup } from "@/engine/players/ability"
import type { Player, Position, PositionGroup } from "@/engine/types"
import { signed } from "@/modules/squad/utils/chemistry"

const props = defineProps<{
  /** The position of the slot being filled. */
  role: Position
  players: Player[]
  /** Who holds the slot now. */
  holderId: string | null
  /** Where each player of the eleven plays, by id. */
  xiRoles: Map<string, Position>
  /** What a player would add to the eleven's chemistry in this slot. */
  chem: (p: Player) => number
}>()

const emit = defineEmits<{ close: []; choose: [p: Player] }>()

const { t } = useI18n()
const world = useWorldStore()

type Fit = "good" | "near" | "off"
const FITS: Fit[] = ["good", "near", "off"]
const FIT_LABEL = { good: "fitGood", near: "fitNear", off: "fitOff" } as const
const FIT_TONE = { good: "var(--success)", near: "var(--warning)", off: "var(--danger)" }

const GROUPS = computed(() => [
  { value: "ALL", label: t("common.all") },
  { value: "GK", label: t("squad.pos.GK") },
  { value: "DEF", label: t("squad.pos.DEF") },
  { value: "MID", label: t("squad.pos.MID") },
  { value: "FWD", label: t("squad.pos.FWD") },
])

/** Opens on the slot's own line; "ALL" shows the whole squad. */
const group = ref<PositionGroup | "ALL">(positionGroup(props.role))
watch(
  () => props.role,
  (r) => (group.value = positionGroup(r))
)

function fitOf(p: Player): Fit {
  const f = positionFit(p, props.role)
  return f >= 1 ? "good" : f >= 0.88 ? "near" : "off"
}
const value = (p: Player) => Math.round(matchAbility(p) * positionFit(p, props.role))

function out(p: Player) {
  if (p.injury && p.injury.until > world.date) return "injured"
  if (p.banned && (world.world?.suspendedNext(p) ?? true)) return "banned"
  return null
}

const holder = computed(() => props.players.find((p) => p.id === props.holderId) ?? null)

const sections = computed(() => {
  const g = group.value
  const pool = props.players.filter(
    (p) =>
      p.id !== props.holderId &&
      (g === "ALL" || [p.pos, ...p.alt].some((q) => positionGroup(q) === g))
  )
  const sorted = [...pool].sort(
    (a, b) => Number(!!out(a)) - Number(!!out(b)) || value(b) - value(a)
  )
  return FITS.map((fit) => ({ fit, players: sorted.filter((p) => fitOf(p) === fit) })).filter(
    (s) => s.players.length
  )
})
</script>

<template>
  <AppSheet
    :title="t('squad.tactics.pick', { pos: role })"
    max-height="min(680px, 88dvh)"
    max-height-mobile="88dvh"
    @close="emit('close')"
  >
    <div class="filter">
      <AppSubTabBar
        :model-value="group"
        :options="GROUPS"
        size="sm"
        @update:model-value="(v) => (group = v as PositionGroup | 'ALL')"
      />
    </div>

    <div class="list">
      <button v-if="holder" class="card card--holder" @click="emit('close')">
        <Check :size="18" class="holder-check" />
        <PersonFace :player="holder" :size="40" head />
        <span class="main">
          <span class="name">
            {{ holder.first }}
            <strong>{{ holder.last }}</strong>
          </span>
          <span class="meta">
            <span class="pos" :style="{ color: positionTone(holder.pos) }">{{ holder.pos }}</span>
            <span>{{ t(`squad.tactics.${FIT_LABEL[fitOf(holder)]}`) }}</span>
          </span>
        </span>
        <StatPill :value="value(holder)" :tone="FIT_TONE[fitOf(holder)]" />
      </button>

      <section v-for="s in sections" :key="s.fit" class="section">
        <h3 class="section-title">
          <span class="dot" :style="{ background: FIT_TONE[s.fit] }"></span>
          {{ t(`squad.tactics.${FIT_LABEL[s.fit]}`) }}
          <span class="count">{{ s.players.length }}</span>
        </h3>
        <button
          v-for="p in s.players"
          :key="p.id"
          class="card"
          :class="{ 'card--out': out(p) }"
          @click="emit('choose', p)"
        >
          <PersonFace :player="p" :size="40" head />
          <span class="main">
            <span class="name">
              {{ p.first }}
              <strong>{{ p.last }}</strong>
              <Cross v-if="out(p) === 'injured'" :size="14" class="icon icon--injury" />
              <Ban v-if="out(p) === 'banned'" :size="14" class="icon icon--ban" />
            </span>
            <span class="meta">
              <span class="pos" :style="{ color: positionTone(p.pos) }">
                {{ [p.pos, ...p.alt].join(" · ") }}
              </span>
              <span>{{ age(p, world.date) }}</span>
              <span
                v-if="p.form"
                class="stat"
                :class="p.form > 0 ? 'up' : 'down'"
                :title="t('squad.player.form')"
              >
                <TrendingUp v-if="p.form > 0" :size="12" />
                <TrendingDown v-else :size="12" />
                {{ signed(p.form) }}
              </span>
              <span class="stat" :title="t('squad.player.sharpness')">
                <Activity :size="12" />
                {{ Math.round(p.sharp) }}
              </span>
            </span>
          </span>
          <span class="side">
            <span v-if="xiRoles.has(p.id)" class="tag">
              {{ t("squad.tactics.inXI") }} · {{ xiRoles.get(p.id) }}
            </span>
            <span
              v-if="signed(chem(p))"
              class="chem"
              :class="chem(p) > 0 ? 'up' : 'down'"
              :title="t('squad.tactics.chemWith')"
            >
              {{ signed(chem(p)) }}
            </span>
          </span>
          <StatPill :value="value(p)" :tone="FIT_TONE[s.fit]" />
        </button>
      </section>
    </div>
  </AppSheet>
</template>

<style scoped>
.filter {
  flex-shrink: 0;
  padding: var(--sp-2) var(--sp-3);
  border-bottom: 1px solid var(--border-light);
}

.list {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
  padding: var(--sp-3) var(--sp-3) calc(var(--sp-3) + var(--safe-bottom));
}

.section {
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
}

.section-title {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  margin: 0 0 2px;
  font-size: var(--fs-sm);
  font-weight: 800;
  color: var(--text-muted);
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.count {
  margin-inline-start: auto;
  font-weight: 700;
}

.card {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  width: 100%;
  min-height: 60px;
  padding: var(--sp-2) var(--sp-3);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-lg);
  background: var(--surface);
  color: var(--text);
  text-align: start;
}

.card--holder {
  border-color: var(--accent);
  background: var(--accent-subtle);
}

.card--out {
  opacity: 0.55;
}

.holder-check {
  flex-shrink: 0;
  color: var(--accent);
}

.main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.name {
  display: flex;
  align-items: center;
  gap: 4px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.meta {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  font-size: var(--fs-xs);
  color: var(--text-muted);
  overflow: hidden;
  white-space: nowrap;
}

.pos {
  font-weight: 800;
}

.stat {
  display: inline-flex;
  align-items: center;
  gap: 2px;
}

.side {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  flex-shrink: 0;
}

.tag {
  padding: 1px 6px;
  border-radius: var(--radius-pill);
  background: var(--accent-subtle);
  color: var(--accent);
  font-size: var(--fs-xs);
  font-weight: 700;
  white-space: nowrap;
}

.chem {
  font-size: var(--fs-xs);
  font-weight: 700;
}

.up {
  color: var(--success);
}

.down {
  color: var(--danger);
}

.icon--injury {
  color: var(--danger);
}

.icon--ban {
  color: var(--warning);
}
</style>
