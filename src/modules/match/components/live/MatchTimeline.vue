<script setup lang="ts">
import { computed } from "vue"
import { useI18n } from "vue-i18n"
import { ArrowLeftRight, Cross, Goal } from "@lucide/vue"
import type { MatchEvent, MatchEventKind } from "@/engine/match/types"

const props = defineProps<{
  events: readonly MatchEvent[]
  /** The minute the match has reached. */
  minute: number
  /** 90, or 120 once extra time is played. */
  length: number
}>()

const { t } = useI18n()

type Mark = "goal" | "yellow" | "red" | "sub" | "injury"

const MARK: Partial<Record<MatchEventKind, Mark>> = {
  goal: "goal",
  "pen-goal": "goal",
  "own-goal": "goal",
  yellow: "yellow",
  "second-yellow": "red",
  red: "red",
  sub: "sub",
  injury: "injury",
}

/** One marker per event, placed along the match; home above the line, away below. */
const marks = computed(() => {
  const out: { key: number; mark: Mark; side: "home" | "away"; left: string }[] = []
  props.events.forEach((e, i) => {
    const mark = MARK[e.kind]
    if (!mark || !e.side) return
    const at = Math.min(e.minute, props.length) / props.length
    out.push({ key: i, mark, side: e.side, left: `${(at * 100).toFixed(1)}%` })
  })
  return out
})
const progress = computed(() => `${(Math.min(props.minute, props.length) / props.length) * 100}%`)
const half = computed(() => `${(45 / props.length) * 100}%`)
</script>

<template>
  <div class="timeline" dir="ltr" role="img" :aria-label="t('match.live.timeline')">
    <div class="lane lane--home">
      <span
        v-for="m in marks.filter((x) => x.side === 'home')"
        :key="m.key"
        class="mark"
        :class="`mark--${m.mark}`"
        :style="{ left: m.left }"
      >
        <Goal v-if="m.mark === 'goal'" :size="12" />
        <ArrowLeftRight v-else-if="m.mark === 'sub'" :size="12" />
        <Cross v-else-if="m.mark === 'injury'" :size="12" />
        <span v-else class="card"></span>
      </span>
    </div>
    <div class="axis">
      <span class="done" :style="{ width: progress }"></span>
      <span class="tick" :style="{ left: half }"></span>
      <span v-if="length > 90" class="tick" :style="{ left: `${(90 / length) * 100}%` }"></span>
    </div>
    <div class="lane lane--away">
      <span
        v-for="m in marks.filter((x) => x.side === 'away')"
        :key="m.key"
        class="mark"
        :class="`mark--${m.mark}`"
        :style="{ left: m.left }"
      >
        <Goal v-if="m.mark === 'goal'" :size="12" />
        <ArrowLeftRight v-else-if="m.mark === 'sub'" :size="12" />
        <Cross v-else-if="m.mark === 'injury'" :size="12" />
        <span v-else class="card"></span>
      </span>
    </div>
  </div>
</template>

<style scoped>
.timeline {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: var(--sp-2) var(--sp-3);
  border-radius: var(--radius);
  background: var(--surface);
}

.lane {
  position: relative;
  height: 14px;
}

.axis {
  position: relative;
  height: 4px;
  border-radius: var(--radius-pill);
  background: var(--border-light);
}

.done {
  position: absolute;
  inset: 0 auto 0 0;
  border-radius: var(--radius-pill);
  background: var(--accent);
  transition: width 0.4s linear;
}

.tick {
  position: absolute;
  top: -3px;
  bottom: -3px;
  width: 1px;
  background: var(--text-muted);
}

.mark {
  position: absolute;
  top: 0;
  display: flex;
  transform: translateX(-50%);
  color: var(--text-muted);
}

.mark--goal {
  color: var(--success);
}

.mark--injury {
  color: var(--danger);
}

.card {
  width: 8px;
  height: 11px;
  margin-top: 1px;
  border-radius: 1px;
}

.mark--yellow .card {
  background: var(--warning);
}

.mark--red .card {
  background: var(--danger);
}
</style>
