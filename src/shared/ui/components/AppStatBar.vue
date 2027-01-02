<script setup lang="ts">
/**
 * Two-sided comparison bar: one label, two values, one track split
 * between them. Used for the match comparison rows (possession, shots,
 * corners) and anywhere else two teams need weighing against each other.
 *
 * The track fills from the outside in, so the meeting point *is* the
 * ratio — the reader compares positions, not lengths.
 *
 * A parent names the sides' colours with --stat-home and --stat-away.
 */
import { computed } from "vue"

const props = withDefaults(
  defineProps<{
    label: string
    home: number
    away: number
    /** Appended to both values, e.g. "%". */
    unit?: string
  }>(),
  { unit: "" }
)

const homeShare = computed(() => {
  const total = props.home + props.away
  if (total <= 0) return 50
  return (props.home / total) * 100
})

const leads = computed<"home" | "away" | "level">(() => {
  if (props.home === props.away) return "level"
  return props.home > props.away ? "home" : "away"
})
</script>

<template>
  <!-- Home on the left in every language, as on the match scoreboard above it. -->
  <div class="stat-bar" dir="ltr">
    <div class="stat-head">
      <span class="stat-value" :class="{ 'stat-value--lead': leads === 'home' }">
        {{ home }}{{ unit }}
      </span>
      <span class="stat-label">{{ label }}</span>
      <span class="stat-value" :class="{ 'stat-value--lead': leads === 'away' }">
        {{ away }}{{ unit }}
      </span>
    </div>
    <div class="stat-track" :class="{ 'stat-track--none': home + away <= 0 }">
      <span class="stat-fill stat-fill--home" :style="{ width: `${homeShare}%` }" />
      <span class="stat-fill stat-fill--away" :style="{ width: `${100 - homeShare}%` }" />
    </div>
  </div>
</template>

<style scoped>
.stat-bar {
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
}

.stat-head {
  display: grid;
  grid-template-columns: 3rem 1fr 3rem;
  align-items: baseline;
  gap: var(--sp-2);
}

.stat-value {
  font-family: var(--font-num);
  font-size: var(--fs-lg);
  font-weight: 600;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
}
.stat-value:last-child {
  text-align: end;
}
.stat-value--lead {
  color: var(--text);
}

.stat-label {
  text-align: center;
  font-family: var(--font-ui);
  font-size: var(--fs-xs);
  font-weight: 600;
  color: var(--text-muted);
}

.stat-track {
  display: flex;
  gap: 2px;
  height: 6px;
}

.stat-fill {
  box-shadow: inset 0 0 0 1px var(--kit-edge);
  transition: width var(--dur) var(--ease);
}
.stat-fill--home {
  background: var(--stat-home, var(--accent));
  border-start-start-radius: 2px;
  border-end-start-radius: 2px;
}
.stat-fill--away {
  background: var(--stat-away, var(--text-muted));
  border-start-end-radius: 2px;
  border-end-end-radius: 2px;
}

/* Nothing on either side is not an even split. */
.stat-track--none .stat-fill {
  background: var(--border);
}

@media (prefers-reduced-motion: reduce) {
  .stat-fill {
    transition: none;
  }
}
</style>
