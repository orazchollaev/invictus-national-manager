<script setup lang="ts">
/** A shirt: its pattern from the front, or the name and number from the back. */
import { computed, useId } from "vue"
import type { Kit } from "@/features/kits/utils/kits"

const props = defineProps<{
  kit: Kit
  /** Draws the back. An empty string is a back without a number. */
  no?: number | string
  name?: string
}>()

const clip = useId()
const back = computed(() => props.no !== undefined)
const pat = computed(() => (back.value ? "" : props.kit.pat))
const OUTLINE = "M34 7C39 14 61 14 66 7L81 12 98 34 83 45 78 39V95Q50 98 22 95V39L17 45 2 34 19 12Z"
/** Letters that fit between the shoulders. */
const nameSize = computed(() => Math.min(12.5, 48 / ((props.name?.length || 1) * 0.44)))
const CHECKS = Array.from({ length: 36 }, (_, i) => ({
  x: 22 + (i % 4) * 14,
  y: 4 + Math.floor(i / 4) * 11,
  on: (i + Math.floor(i / 4)) % 2 === 0,
})).filter((c) => c.on)
</script>

<template>
  <svg class="shirt" viewBox="0 0 100 100" aria-hidden="true">
    <clipPath :id="clip"><path :d="OUTLINE" /></clipPath>
    <g :clip-path="`url(#${clip})`">
      <rect width="100" height="100" :fill="kit.base" />
      <rect v-if="pat === 'band'" y="37" width="100" height="18" :fill="kit.trim" />
      <template v-else-if="pat === 'thin'">
        <rect y="40" width="100" height="5" :fill="kit.trim" />
        <rect y="46.5" width="100" height="2.5" :fill="kit.extra" />
      </template>
      <template v-else-if="pat === 'hoops'">
        <rect v-for="y in [30, 46, 62, 78]" :key="y" :y width="100" height="7" :fill="kit.extra" />
      </template>
      <template v-else-if="pat === 'stripes'">
        <rect v-for="x in [29, 45, 61]" :key="x" :x width="9" height="100" :fill="kit.extra" />
      </template>
      <path v-else-if="pat === 'sash'" d="M20 14L36 8 82 74V96z" :fill="kit.extra" />
      <path v-else-if="pat === 'cross'" d="M38 0h6v100h-6zM0 40h100v6H0z" :fill="kit.extra" />
      <template v-else-if="pat === 'check'">
        <rect
          v-for="c in CHECKS"
          :key="`${c.x}-${c.y}`"
          :x="c.x"
          :y="c.y"
          width="14"
          height="11"
          :fill="kit.trim"
        />
      </template>
      <path v-if="kit.pat === 'sides'" d="M22 39h6V100h-6zM72 39h6V100h-6z" :fill="kit.extra" />
      <path d="M2 34L17 45 20 40.5 5 29.5ZM98 34L83 45 80 40.5 95 29.5Z" :fill="kit.trim" />
      <path d="M78 39V98H64Q74 72 71 44Z" opacity=".09" />
    </g>
    <path
      :d="back ? 'M34 7C42 10.5 58 10.5 66 7' : 'M34 7C39 14 61 14 66 7'"
      fill="none"
      :stroke="kit.trim"
      stroke-width="3.5"
    />
    <path :d="OUTLINE" class="edge" fill="none" />
    <text v-if="name" x="50" y="27" :font-size="nameSize" font-weight="700" :fill="kit.ink">
      {{ name }}
    </text>
    <text
      v-if="back"
      x="50"
      :y="name ? 71 : 74"
      :font-size="name ? 50 : 58"
      font-weight="800"
      :fill="kit.ink"
    >
      {{ no }}
    </text>
  </svg>
</template>

<style scoped>
.shirt {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

.shirt text {
  font-family: var(--font-num);
  text-anchor: middle;
}

.edge {
  stroke: var(--kit-edge);
  stroke-width: 1;
}
</style>
