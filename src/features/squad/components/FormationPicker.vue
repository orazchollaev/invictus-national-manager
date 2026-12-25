<script setup lang="ts">
/**
 * Every formation as a small drawing of its shape, in a strip that scrolls sideways.
 * Cheaper to read than a list of numbers: the user sees where his players stand.
 */
import { nextTick, onMounted, ref } from "vue"
import { FORMATION_LIST } from "@/domain/match/formations"
import type { Formation } from "@/domain/match/types"
import { slotPositions } from "@/features/squad/utils/pitch"

const props = defineProps<{
  modelValue: Formation | ""
  /** Formations to mark as a plan's (a small dot under the drawing). */
  marked?: Formation[]
}>()
const emit = defineEmits<{ "update:modelValue": [value: Formation] }>()

const SHAPES = FORMATION_LIST.map((f) => ({ id: f, dots: slotPositions(f) }))

const strip = ref<HTMLElement | null>(null)
onMounted(async () => {
  await nextTick()
  const on = strip.value?.querySelector<HTMLElement>(".shape--on")
  on?.scrollIntoView({ block: "nearest", inline: "center" })
})

function pick(f: Formation) {
  if (f !== props.modelValue) emit("update:modelValue", f)
}
</script>

<template>
  <div ref="strip" class="strip" role="radiogroup">
    <button
      v-for="s in SHAPES"
      :key="s.id"
      class="shape"
      :class="{ 'shape--on': modelValue === s.id }"
      role="radio"
      :aria-checked="modelValue === s.id"
      @click="pick(s.id)"
    >
      <span class="mini" dir="ltr" aria-hidden="true">
        <span
          v-for="(d, i) in s.dots"
          :key="i"
          class="dot"
          :style="{ left: `${d[0]}%`, top: `${d[1]}%` }"
        ></span>
      </span>
      <span class="label" dir="ltr">{{ s.id }}</span>
      <span v-if="marked?.includes(s.id)" class="mark"></span>
    </button>
  </div>
</template>

<style scoped>
.strip {
  display: flex;
  gap: var(--sp-2);
  overflow-x: auto;
  padding: 2px 2px var(--sp-1);
  scroll-snap-type: x proximity;
  scrollbar-width: none;
}

.strip::-webkit-scrollbar {
  display: none;
}

.shape {
  position: relative;
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 6px;
  border: 2px solid var(--border-light);
  border-radius: var(--radius);
  background: var(--surface);
  color: var(--text);
  scroll-snap-align: center;
}

.shape--on {
  border-color: var(--accent);
  background: var(--accent-subtle);
}

.mini {
  position: relative;
  display: block;
  width: 48px;
  height: 60px;
  border-radius: 4px;
  background: var(--pitch-a);
}

.dot {
  position: absolute;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--pitch-token);
  transform: translate(-50%, -50%);
}

.label {
  font-size: var(--fs-xs);
  font-weight: 700;
}

.shape--on .label {
  color: var(--accent);
}

.mark {
  position: absolute;
  top: 4px;
  inset-inline-end: 4px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
}
</style>
