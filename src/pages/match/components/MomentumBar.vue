<script setup lang="ts">
import { computed } from "vue"
import { useI18n } from "vue-i18n"

const props = defineProps<{
  /** −1 all away … 1 all home. */
  value: number
  homeColor: string
  awayColor: string
}>()

const { t } = useI18n()

/** Share of its half the bar fills: scaled rather than resized, so no frame needs a layout. */
const fill = computed(() => `scaleX(${Math.round(Math.abs(props.value) * 50) / 50})`)
</script>

<template>
  <div class="momentum" role="img" :aria-label="t('match.live.momentum')">
    <span class="label">{{ t("match.live.momentum") }}</span>
    <div class="track" dir="ltr">
      <span
        class="fill"
        :class="value >= 0 ? 'fill--home' : 'fill--away'"
        :style="{ transform: fill, background: value >= 0 ? homeColor : awayColor }"
      ></span>
      <span class="mid"></span>
    </div>
  </div>
</template>

<style scoped>
.momentum {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: var(--sp-2);
  font-size: var(--fs-xs);
  font-weight: 700;
  color: var(--text-muted);
}

.track {
  position: relative;
  height: 8px;
  border-radius: var(--radius-pill);
  background: var(--border-light);
  overflow: hidden;
}

.fill {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 50%;
  transition: transform 0.6s var(--ease);
}

/* Home pushes left from the centre, away right, as the teams stand on the scoreboard. */
.fill--home {
  right: 50%;
  transform-origin: right;
}

.fill--away {
  left: 50%;
  transform-origin: left;
}

.mid {
  position: absolute;
  left: 50%;
  top: -2px;
  bottom: -2px;
  width: 2px;
  background: var(--text-muted);
}
</style>
