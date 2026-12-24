<script setup lang="ts">
/**
 * Changes during a match, on the pitch: tap a player, then a substitute to bring on for
 * him or another player to swap places with. Changes wait in a queue until confirmed, so
 * several made together use one stoppage. The staff suggest the changes they would make.
 */
import { computed, ref } from "vue"
import { useI18n } from "vue-i18n"
import { ArrowDown, ArrowUp, Sparkles, X } from "@lucide/vue"
import { AppButton, AppChip, AppSheet } from "@/components/ui"
import { StatPill } from "@/modules/core/components"
import { PitchView } from "@/modules/squad/components/pitch"
import type { LivePlayer, LiveSide } from "@/engine/match/engine"
import { FORMATIONS } from "@/engine/match/formations"
import type { Formation } from "@/engine/match/types"
import type { Player, Position } from "@/engine/types"
import { positionFit } from "@/engine/players/ability"
import { benchValue, suggestSubs, type SubSuggestion } from "@/modules/match/utils/subs"
import type { LiveToken } from "@/modules/squad/utils/pitch"

const props = defineProps<{
  side: LiveSide
  formation: Formation
  /** On-pitch player per formation slot (null where a man is missing). */
  slots: (string | null)[]
  player: (id: string) => Player | undefined
  name: (id: string) => string
  maxSubs: number
  /** Whether the laws allow a change now (substitutions left and a stoppage window free). */
  allowed: boolean
  /** Stoppages left for changes while the ball is in play; null at a break. */
  windowsLeft: number | null
  minute: number
  /** Pre-select the player who has to come off (injury). */
  forceOut?: string | null
  /** Live rating of every player who has appeared, by id. */
  ratings?: Record<string, number>
}>()

const emit = defineEmits<{
  close: []
  apply: [subs: { outId: string; inId: string }[], moves: { id: string; slot: Position }[]]
}>()

const { t } = useI18n()

const roles = computed(() => FORMATIONS[props.formation])
const draft = ref<(string | null)[]>([...props.slots])
const queued = ref<{ outId: string; inId: string }[]>([])
const forced = props.forceOut ? props.slots.indexOf(props.forceOut) : -1
const selected = ref<number | null>(forced >= 0 ? forced : null)

const left = computed(() => props.maxSubs - props.side.subsUsed - queued.value.length)
const canSub = computed(() => props.allowed && left.value > 0)

const live = computed(() => {
  const out: Record<string, LiveToken> = {}
  for (const p of [...props.side.pitch, ...props.side.bench])
    out[p.id] = { stamina: p.stamina, yellow: p.yellow > 0, injured: p.injured }
  return out
})

const incoming = computed(() => new Set(queued.value.map((q) => q.inId)))
const marks = computed(() => {
  const m: Record<number, "in" | "moved"> = {}
  draft.value.forEach((id, i) => {
    if (!id) return
    if (incoming.value.has(id)) m[i] = "in"
    else if (id !== props.slots[i]) m[i] = "moved"
  })
  return m
})
const moved = computed(() => Object.values(marks.value).filter((m) => m === "moved").length)
const changed = computed(() => queued.value.length > 0 || moved.value > 0)

const selectedRole = computed(() => (selected.value === null ? null : roles.value[selected.value]))

const bench = computed(() => {
  const role = selectedRole.value
  return props.side.bench
    .filter((p) => !incoming.value.has(p.id))
    .sort((a, b) => (role ? benchValue(b, role) - benchValue(a, role) : b.base - a.base))
})

function fit(p: LivePlayer, role: Position) {
  const f = positionFit({ pos: p.natural, alt: p.alt }, role)
  return f >= 1 ? "good" : f >= 0.88 ? "near" : "off"
}
const FIT_LABEL = { good: "fitGood", near: "fitNear", off: "fitOff" } as const
const FIT_TONE = { good: "success", near: "warning", off: "danger" } as const

function tapPitch(i: number) {
  const s = selected.value
  if (s === null) {
    if (draft.value[i]) selected.value = i
    return
  }
  if (s !== i) {
    const d = [...draft.value]
    ;[d[s], d[i]] = [d[i], d[s]]
    draft.value = d
  }
  selected.value = null
}

function swap(a: number, b: number) {
  const d = [...draft.value]
  ;[d[a], d[b]] = [d[b], d[a]]
  draft.value = d
  selected.value = null
}

function bringOn(inId: string) {
  const i = selected.value
  if (i === null) return
  const cur = draft.value[i]
  if (!cur) return
  const already = queued.value.find((q) => q.inId === cur)
  if (already) {
    queued.value = queued.value.map((q) => (q === already ? { ...q, inId } : q))
  } else {
    if (!canSub.value) return
    queued.value = [...queued.value, { outId: cur, inId }]
  }
  const d = [...draft.value]
  d[i] = inId
  draft.value = d
  selected.value = null
}

function undo(q: { outId: string; inId: string }) {
  const d = [...draft.value]
  const i = d.indexOf(q.inId)
  if (i >= 0) d[i] = q.outId
  draft.value = d
  queued.value = queued.value.filter((x) => x !== q)
}

function reset() {
  draft.value = [...props.slots]
  queued.value = []
  selected.value = null
}

/** The staff's suggestions that still make sense with the changes already queued. */
const suggestions = computed(() => {
  if (!props.allowed) return []
  const onPitch = new Set(draft.value)
  const queuedOut = new Set(queued.value.map((q) => q.outId))
  return suggestSubs(props.side, props.ratings ?? {}, props.minute, 6, 6)
    .filter((s) => onPitch.has(s.outId) && !queuedOut.has(s.outId) && !incoming.value.has(s.inId))
    .slice(0, Math.min(3, Math.max(0, left.value)))
})

function take(s: SubSuggestion) {
  const i = draft.value.indexOf(s.outId)
  if (i < 0) return
  selected.value = i
  bringOn(s.inId)
}

function reason(s: SubSuggestion) {
  const p = props.side.pitch.find((x) => x.id === s.outId)
  if (s.reason === "tired") return t("match.sub.reason.tired", { n: Math.round(p?.stamina ?? 0) })
  if (s.reason === "poor")
    return t("match.sub.reason.poor", { r: (props.ratings?.[s.outId] ?? 0).toFixed(1) })
  return t(`match.sub.reason.${s.reason}`)
}

function confirm() {
  const moves = draft.value
    .map((id, i) => (id ? { id, slot: roles.value[i] } : null))
    .filter((m): m is { id: string; slot: Position } => !!m)
  emit("apply", queued.value, moves)
}

const hint = computed(() => {
  if (selected.value === null) return t("match.sub.tapPitch")
  return canSub.value ? t("match.sub.tapBench") : t("match.sub.tapSwap")
})

const subtitle = computed(() => {
  const subs = t("match.sub.left", { n: left.value }, left.value)
  return props.windowsLeft === null
    ? subs
    : `${subs} · ${t("match.sub.windowsLeft", { n: props.windowsLeft })}`
})
</script>

<template>
  <AppSheet
    :title="t('match.sub.title')"
    :subtitle="subtitle"
    max-height="94dvh"
    max-height-mobile="94dvh"
    :dismiss-on-outside-click="!changed"
    @close="emit('close')"
  >
    <div class="body">
      <section v-if="suggestions.length" class="suggest">
        <span class="label">
          <Sparkles :size="14" />
          {{ t("match.sub.suggested") }}
        </span>
        <div v-for="s in suggestions" :key="s.outId" class="suggest-row">
          <div class="suggest-text">
            <span class="off">
              <ArrowDown :size="14" />
              {{ name(s.outId) }}
            </span>
            <span class="on">
              <ArrowUp :size="14" />
              {{ name(s.inId) }}
            </span>
            <span class="why">{{ reason(s) }}</span>
          </div>
          <AppButton size="sm" variant="tonal" @click="take(s)">
            {{ t("match.sub.use") }}
          </AppButton>
        </div>
      </section>

      <PitchView
        :formation="formation"
        :slots="draft"
        :player="player"
        :selected="selected"
        :ratings="ratings"
        :live="live"
        :marks="marks"
        draggable
        compact
        @select="tapPitch"
        @swap="swap"
      />
      <p class="hint">{{ hint }}</p>
      <p v-if="!allowed" class="note note--warn">{{ t("match.sub.notAllowed") }}</p>

      <span class="label">{{ t("match.sub.bench") }}</span>
      <p v-if="!bench.length" class="note">{{ t("match.sub.noBench") }}</p>
      <div class="list">
        <button
          v-for="p in bench"
          :key="p.id"
          class="row"
          :class="{ 'row--idle': selected === null || !canSub }"
          :disabled="!canSub"
          @click="bringOn(p.id)"
        >
          <span class="role">{{ p.natural }}</span>
          <span class="name">{{ name(p.id) }}</span>
          <AppChip v-if="selectedRole" :variant="FIT_TONE[fit(p, selectedRole)]" size="xs">
            {{ t(`squad.tactics.${FIT_LABEL[fit(p, selectedRole)]}`) }}
          </AppChip>
          <StatPill
            :value="Math.round(selectedRole ? benchValue(p, selectedRole) : p.base)"
            :tone="
              !selectedRole || fit(p, selectedRole) === 'good' ? 'var(--success)' : 'var(--warning)'
            "
          />
        </button>
      </div>
    </div>

    <div class="foot">
      <ul v-if="queued.length" class="queue">
        <li v-for="q in queued" :key="q.outId" class="queue-item">
          <span class="on">
            <ArrowUp :size="14" />
            {{ name(q.inId) }}
          </span>
          <span class="off">
            <ArrowDown :size="14" />
            {{ name(q.outId) }}
          </span>
          <button class="undo" :aria-label="t('match.sub.undo')" @click="undo(q)">
            <X :size="16" />
          </button>
        </li>
      </ul>
      <p v-if="moved" class="note">{{ t("match.sub.moves", { n: moved }) }}</p>
      <p v-if="queued.length > 1 && windowsLeft !== null" class="note">
        {{ t("match.sub.together") }}
      </p>
      <div class="actions">
        <AppButton variant="text" :disabled="!changed" @click="reset">
          {{ t("match.sub.reset") }}
        </AppButton>
        <AppButton variant="filled" :disabled="!changed" @click="confirm">
          {{ t("match.sub.confirm") }}
        </AppButton>
      </div>
    </div>
  </AppSheet>
</template>

<style scoped>
.body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
  padding: var(--sp-2) var(--sp-3);
}

.label {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: var(--fs-sm);
  font-weight: 800;
  color: var(--text-muted);
}

.suggest {
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
  padding: var(--sp-2);
  border-radius: var(--radius);
  background: var(--accent-subtle);
}

.suggest-row {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
}

.suggest-text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 var(--sp-2);
  font-size: var(--fs-sm);
}

.why {
  flex-basis: 100%;
  font-size: var(--fs-xs);
  color: var(--text-muted);
}

.on,
.off {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-weight: 700;
}

.on {
  color: var(--success);
}

.off {
  color: var(--danger);
}

.hint {
  margin: 0;
  font-size: var(--fs-sm);
  text-align: center;
  color: var(--text-muted);
}

.note {
  margin: 0;
  font-size: var(--fs-xs);
  color: var(--text-muted);
}

.note--warn {
  color: var(--warning);
}

.list {
  display: flex;
  flex-direction: column;
}

.row {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  padding: var(--sp-2) var(--sp-1);
  border: none;
  border-bottom: 1px solid var(--border-light);
  border-radius: 0;
  background: none;
  color: var(--text);
  text-align: start;
  min-height: 48px;
}

.row--idle {
  opacity: 0.7;
}

.role {
  width: 30px;
  flex-shrink: 0;
  font-size: var(--fs-xs);
  font-weight: 800;
  color: var(--text-muted);
}

.name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.foot {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
  padding: var(--sp-2) var(--sp-3) calc(var(--sp-2) + var(--safe-bottom));
  border-top: 1px solid var(--border-light);
}

.queue {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: var(--fs-sm);
}

.queue-item {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
}

.queue-item .off {
  flex: 1;
  min-width: 0;
}

.undo {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 50%;
  background: none;
  color: var(--text-muted);
}

.actions {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: var(--sp-2);
}
</style>
