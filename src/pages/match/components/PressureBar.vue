<script setup lang="ts">
import { useI18n } from "vue-i18n"

defineProps<{
  home: string
  away: string
  /** Share of the ball so far, in percent. */
  share: [number, number]
  homeColor: string
  awayColor: string
}>()

const { t } = useI18n()
</script>

<template>
  <div
    class="pressure"
    role="img"
    :aria-label="t('match.possession', { home, homePct: share[0], away, awayPct: share[1] })"
  >
    <span class="label">{{ home }} {{ share[0] }}%</span>
    <div class="bar">
      <span
        class="seg"
        :style="{ transform: `translateX(calc(${share[0] - 100}% - 1px))`, background: homeColor }"
      ></span>
      <span
        class="seg"
        :style="{ transform: `translateX(calc(${share[0]}% + 1px))`, background: awayColor }"
      ></span>
    </div>
    <span class="label">{{ share[1] }}% {{ away }}</span>
  </div>
</template>

<style scoped>
.pressure {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: var(--sp-2);
  font-size: var(--fs-xs);
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.bar {
  position: relative;
  height: 10px;
  border-radius: 2px;
  overflow: hidden;
  background: var(--border);
  box-shadow: 0 0 0 1px var(--kit-edge);
}

/* Each side's strip is as long as the bar and slid out of it: no frame needs a layout. */
.seg {
  position: absolute;
  inset: 0;
  transition: transform 0.6s var(--ease);
}
</style>
