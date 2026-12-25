<script setup lang="ts">
import { computed, ref } from "vue"
import { useI18n } from "vue-i18n"
import { Hospital } from "@lucide/vue"
import type { Player } from "@/domain/core/types"
import { useWorldStore } from "@/data/world/store"
import type { Formation } from "@/domain/match/types"
import { positionFit } from "@/domain/players/ability"
import { FORMATIONS } from "@/domain/match/formations"
import { slotPositions, type LiveToken } from "@/features/squad/utils/pitch"
import PersonFace from "@/features/players/components/PersonFace.vue"

const props = defineProps<{
  formation: Formation
  /** Player id per slot, in formation order. */
  slots: (string | null)[]
  player: (id: string) => Player | undefined
  selected?: number | null
  /** Rating per player (live match), shown instead of ability. */
  ratings?: Record<string, number>
  /** In a live match: stamina, booking and knocks per player id, drawn on each token. */
  live?: Record<string, LiveToken>
  /** A mark per slot: a player coming on, one moved, or one about to come off. */
  marks?: Record<number, "in" | "moved" | "out">
  /** Tokens can be dragged onto each other to swap them. */
  draggable?: boolean
  /** A shorter pitch for a sheet. */
  compact?: boolean
}>()

const emit = defineEmits<{ select: [index: number]; swap: [from: number, to: number] }>()

const { t } = useI18n()
const world = useWorldStore()
const coords = computed(() => slotPositions(props.formation))
const roles = computed(() => FORMATIONS[props.formation])

/** Why the player in a slot cannot play today, for the badge on his token. */
function status(i: number) {
  const id = props.slots[i]
  if (id && props.live) {
    const l = props.live[id]
    return { injured: !!l?.injured, banned: false, yellow: !!l?.yellow }
  }
  const p = id ? props.player(id) : undefined
  return {
    injured: !!p?.injury && p.injury.until > world.date,
    banned: !!p?.banned && (world.world?.suspendedNext(p) ?? true),
    yellow: false,
  }
}

function fitClass(i: number) {
  const id = props.slots[i]
  const p = id ? props.player(id) : undefined
  if (!p) return "empty"
  const fit = positionFit(p, roles.value[i])
  return fit >= 1 ? "fit" : fit >= 0.88 ? "near" : "off"
}

function staminaTone(s: number) {
  return s >= 70 ? "var(--fit-good)" : s >= 45 ? "var(--fit-near)" : "var(--fit-off)"
}

// ── Drag to swap ────────────────────────────────────────────────────────────
// The pointer is followed by the token; on release it swaps with the nearest slot.
// No hit-testing of the DOM: the slots' own coordinates say which one is closest.

const pitchEl = ref<HTMLElement | null>(null)
const drag = ref<{ from: number; x: number; y: number; moved: boolean } | null>(null)
let start: { x: number; y: number; rect: DOMRect } | null = null
/** A drag ends in a click on the same button; that click must not select it. */
let swallowClick = false

function pct(e: PointerEvent) {
  const r = start!.rect
  return { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 }
}

/** The slot nearest a point on the pitch, if it is close enough to mean it. */
function nearest(x: number, y: number, except: number): number | null {
  let best: number | null = null
  let bestD = 14 * 14
  coords.value.forEach(([cx, cy], i) => {
    if (i === except) return
    const d = (cx - x) ** 2 + ((cy - y) * 0.8) ** 2
    if (d < bestD) {
      best = i
      bestD = d
    }
  })
  return best
}

const target = computed(() =>
  drag.value?.moved ? nearest(drag.value.x, drag.value.y, drag.value.from) : null
)

function down(e: PointerEvent, i: number) {
  if (!props.draggable || !props.slots[i] || !pitchEl.value) return
  start = { x: e.clientX, y: e.clientY, rect: pitchEl.value.getBoundingClientRect() }
  drag.value = { from: i, ...pct(e), moved: false }
  ;(e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId)
}

function move(e: PointerEvent) {
  if (!drag.value || !start) return
  if (!drag.value.moved && Math.hypot(e.clientX - start.x, e.clientY - start.y) < 8) return
  drag.value = { ...drag.value, ...pct(e), moved: true }
}

function up() {
  const d = drag.value
  if (d?.moved) {
    swallowClick = true
    const to = target.value
    if (to !== null) emit("swap", d.from, to)
  }
  drag.value = null
  start = null
}

function click(i: number) {
  if (swallowClick) {
    swallowClick = false
    return
  }
  emit("select", i)
}

function place(i: number) {
  const d = drag.value
  if (d?.moved && d.from === i) return { left: `${d.x}%`, top: `${d.y}%` }
  const c = coords.value[i]
  return { left: `${c[0]}%`, top: `${c[1]}%` }
}
</script>

<template>
  <!-- A drawing of the field: it never mirrors, whatever the language. -->
  <div ref="pitchEl" class="pitch" :class="{ 'pitch--compact': compact }" dir="ltr">
    <div class="pitch-lines">
      <span class="line-half"></span>
      <span class="circle"></span>
      <span class="box box--top"></span>
      <span class="box box--bottom"></span>
    </div>
    <button
      v-for="(_, i) in coords"
      :key="i"
      class="slot"
      :class="[
        fitClass(i),
        marks?.[i] ? `slot--${marks[i]}` : '',
        {
          'slot--on': selected === i,
          'slot--drag': drag?.moved && drag.from === i,
          'slot--target': target === i,
          'slot--grab': draggable && slots[i],
        },
      ]"
      :style="place(i)"
      @pointerdown="down($event, i)"
      @pointermove="move"
      @pointerup="up"
      @pointercancel="up"
      @click="click(i)"
    >
      <span class="slot-dot" :class="{ 'slot-dot--face': slots[i] && player(slots[i]!) }">
        <PersonFace
          v-if="slots[i] && player(slots[i]!)"
          :player="player(slots[i]!)"
          :size="compact ? 42 : 36"
          round
          class="slot-face"
        />
        <template v-else>+</template>
        <span v-if="slots[i] && player(slots[i]!)" class="slot-value">
          <template v-if="ratings?.[slots[i]!] !== undefined">
            {{ ratings[slots[i]!].toFixed(1) }}
          </template>
          <template v-else>{{ Math.round(player(slots[i]!)?.ca ?? 0) }}</template>
        </span>
        <span v-if="status(i).injured || status(i).banned || status(i).yellow" class="slot-badges">
          <span
            v-if="status(i).injured"
            class="badge-injury"
            role="img"
            :aria-label="t('squad.status.injured')"
          >
            <Hospital :size="10" />
          </span>
          <span
            v-if="status(i).banned"
            class="badge-card"
            role="img"
            :aria-label="t('squad.status.suspended')"
          ></span>
          <span
            v-if="status(i).yellow"
            class="badge-card badge-card--yellow"
            role="img"
            :aria-label="t('match.sub.bookedShort')"
          ></span>
        </span>
      </span>
      <span class="slot-name">{{ slots[i] ? player(slots[i]!)?.last : roles[i] }}</span>
      <span
        v-if="live && slots[i] && live[slots[i]!]"
        class="slot-stamina"
        role="img"
        :aria-label="`${t('match.live.stamina')} ${Math.round(live[slots[i]!].stamina)}%`"
      >
        <span
          :style="{
            width: `${Math.max(4, live[slots[i]!].stamina)}%`,
            background: staminaTone(live[slots[i]!].stamina),
          }"
        ></span>
      </span>
      <span v-else class="slot-role">{{ roles[i] }}</span>
    </button>
  </div>
</template>

<style scoped>
.pitch {
  position: relative;
  width: 100%;
  aspect-ratio: 68 / 88;
  max-height: 62vh;
  margin: 0 auto;
  border-radius: var(--radius);
  background: repeating-linear-gradient(0deg, var(--pitch-a) 0 10%, var(--pitch-b) 10% 20%);
  overflow: hidden;
  user-select: none;
  -webkit-user-select: none;
}

/* In a sheet: as wide as the sheet allows while the whole field still fits on screen,
   with bigger tokens and names so each player is easy to read and tap. */
.pitch--compact {
  align-self: center;
  flex-shrink: 0;
  width: min(100%, 440px, calc(60dvh * 68 / 88));
  max-height: none;
}

.pitch--compact .slot {
  width: 76px;
  gap: 2px;
}

.pitch-lines span {
  position: absolute;
  border: 2px solid var(--pitch-line);
}

.line-half {
  left: 0;
  right: 0;
  top: 50%;
  border-width: 2px 0 0 !important;
}

.circle {
  left: 50%;
  top: 50%;
  width: 26%;
  aspect-ratio: 1;
  border-radius: 50%;
  transform: translate(-50%, -50%);
}

.box {
  left: 22%;
  right: 22%;
  height: 14%;
}

.box--top {
  top: -2px;
}

.box--bottom {
  bottom: -2px;
}

.slot {
  position: absolute;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
  width: 64px;
  border: none;
  background: none;
  padding: 0;
  color: var(--pitch-ink);
}

.slot--grab {
  touch-action: none;
  cursor: grab;
}

.slot--drag {
  z-index: 2;
  cursor: grabbing;
}

.slot--drag .slot-dot {
  transform: scale(1.12);
  box-shadow: 0 6px 14px var(--pitch-shadow);
}

.slot--target .slot-dot {
  outline: 3px dashed var(--pitch-ink);
  outline-offset: 3px;
}

.slot-dot {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--pitch-token);
  color: var(--pitch-token-text);
  font-weight: 800;
  font-size: var(--fs-sm);
  box-shadow: 0 2px 6px var(--pitch-shadow);
  border: 3px solid transparent;
}

.slot-dot--face {
  width: 42px;
  height: 42px;
  background: var(--surface);
}

.pitch--compact .slot-dot--face {
  width: 48px;
  height: 48px;
}

.pitch--compact .slot-value {
  min-width: 26px;
  font-size: var(--fs-sm);
  line-height: 18px;
}

.pitch--compact .slot-name {
  max-width: 76px;
  font-size: var(--fs-sm);
}

.pitch--compact .slot-stamina {
  width: 44px;
  height: 5px;
}

/* Ability (or the live rating), top right of the token. */
.slot-value {
  position: absolute;
  right: -10px;
  top: -6px;
  min-width: 22px;
  padding: 0 4px;
  border-radius: var(--radius-pill);
  background: var(--pitch-token);
  color: var(--pitch-token-text);
  font-size: var(--fs-xs);
  line-height: 16px;
  box-shadow: 0 1px 3px var(--pitch-shadow);
}

.fit .slot-dot {
  border-color: var(--fit-good);
}

.near .slot-dot {
  border-color: var(--fit-near);
}

.off .slot-dot {
  border-color: var(--fit-off);
}

.empty .slot-dot {
  background: color-mix(in srgb, var(--pitch-token) 25%, transparent);
  color: var(--pitch-ink);
}

.slot--on .slot-dot {
  outline: 3px solid var(--pitch-ink);
  outline-offset: 2px;
}

/* Changes waiting to be made: who comes on, who moves, who is picked to come off. */
.slot--in .slot-dot {
  box-shadow:
    0 0 0 3px var(--pitch-a),
    0 0 0 5px var(--fit-good);
}

.slot--moved .slot-dot {
  box-shadow:
    0 0 0 3px var(--pitch-a),
    0 0 0 5px var(--pitch-ink);
}

.slot--out {
  opacity: 0.55;
}

/* Unavailable: a hospital for an injury, a red card for a suspension, bottom left. */
.slot-badges {
  position: absolute;
  left: -8px;
  bottom: -6px;
  display: flex;
  gap: 2px;
}

.badge-injury {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--surface);
  color: var(--danger);
  box-shadow: 0 1px 3px var(--pitch-shadow);
}

.badge-card {
  width: 11px;
  height: 15px;
  border-radius: 2px;
  background: var(--danger);
  border: 1px solid var(--surface);
  box-shadow: 0 1px 3px var(--pitch-shadow);
}

.badge-card--yellow {
  background: var(--fit-near);
}

.slot-name {
  max-width: 64px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: var(--fs-xs);
  font-weight: 700;
  text-shadow: 0 1px 2px var(--pitch-shadow);
}

.slot-role {
  max-width: 72px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: var(--fs-xs);
  opacity: 0.8;
  text-shadow: 0 1px 2px var(--pitch-shadow);
}

/* Stamina under a live token. */
.slot-stamina {
  display: block;
  width: 36px;
  height: 4px;
  border-radius: 2px;
  background: var(--pitch-shadow);
  overflow: hidden;
}

.slot-stamina span {
  display: block;
  height: 100%;
}
</style>
