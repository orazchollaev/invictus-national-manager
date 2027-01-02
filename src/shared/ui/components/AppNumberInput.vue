<script setup lang="ts">
import { onScopeDispose, ref, watch } from "vue"
import { useHaptic } from "@/shared/composables/useHaptic"

const props = withDefaults(
  defineProps<{
    min: number
    max: number
    step?: number
    editable?: boolean
    disabled?: boolean
  }>(),
  { step: 1 }
)

const emit = defineEmits<{ bump: [value: number] }>()

const model = defineModel<number>({ required: true })

const { tap } = useHaptic()

const clamp = (v: number) => Math.max(props.min, Math.min(props.max, v))

const emitted = ref<number | null>(null)
watch(model, () => (emitted.value = null))

function bump(delta: number) {
  const next = clamp((emitted.value ?? model.value) + delta * props.step)
  emitted.value = next
  model.value = next
  emit("bump", next)
  tap()
}

const HOLD_DELAY = 400
const REPEAT_MS = 110
const FAST_AFTER = 1200
const FAST_MS = 55

let holdTimer: ReturnType<typeof setTimeout> | null = null
let repeatTimer: ReturnType<typeof setInterval> | null = null

function stopHold() {
  if (holdTimer !== null) clearTimeout(holdTimer)
  if (repeatTimer !== null) clearInterval(repeatTimer)
  holdTimer = null
  repeatTimer = null
}

function atBound(delta: number): boolean {
  return (emitted.value ?? model.value) === (delta > 0 ? props.max : props.min)
}

function startHold(delta: number) {
  stopHold()
  if (props.disabled) return
  holdTimer = setTimeout(() => {
    const startedAt = Date.now()
    repeatTimer = setInterval(() => {
      bump(delta)
      // Bounds reached — nothing left to repeat.
      if (atBound(delta)) {
        stopHold()
        return
      }
      if (Date.now() - startedAt > FAST_AFTER && repeatTimer !== null) {
        clearInterval(repeatTimer)
        repeatTimer = setInterval(() => {
          bump(delta)
          if (atBound(delta)) stopHold()
        }, FAST_MS)
      }
    }, REPEAT_MS)
  }, HOLD_DELAY)
}

onScopeDispose(stopHold)

function onInputFocus(e: FocusEvent) {
  ;(e.target as HTMLInputElement).select()
}
</script>

<template>
  <div class="num" :class="{ 'num--disabled': disabled }">
    <button
      type="button"
      class="num-btn"
      :disabled="disabled || model <= min"
      :aria-label="`−${step}`"
      @click="bump(-1)"
      @pointerdown="startHold(-1)"
      @pointerup="stopHold"
      @pointerleave="stopHold"
      @pointercancel="stopHold"
      @contextmenu.prevent
    >
      −
    </button>

    <input
      v-if="editable"
      v-model.number="model"
      type="number"
      class="num-value num-value--input"
      :min="min"
      :max="max"
      :step="step"
      :disabled="disabled"
      @focus="onInputFocus"
      @change="model = clamp(model)"
    />
    <span v-else class="num-value">{{ model }}</span>

    <button
      type="button"
      class="num-btn"
      :disabled="disabled || model >= max"
      :aria-label="`+${step}`"
      @click="bump(1)"
      @pointerdown="startHold(1)"
      @pointerup="stopHold"
      @pointerleave="stopHold"
      @pointercancel="stopHold"
      @contextmenu.prevent
    >
      +
    </button>
  </div>
</template>

<style scoped>
/* A field (same box as an input) with a key at each end. */
.num {
  display: inline-flex;
  align-items: stretch;
  flex-shrink: 0;
  height: var(--control-h);
  box-sizing: border-box;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  overflow: hidden;
  /* No double-tap zoom or text selection while hammering the buttons. */
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;
}

.num:focus-within {
  border-color: var(--accent);
}

.num--disabled {
  opacity: 0.5;
}

.num-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  padding: 0;
  border: none;
  border-radius: 0;
  box-shadow: none;
  background: var(--fill-1);
  color: var(--text);
  font-size: var(--fs-md);
  line-height: 1;
  cursor: pointer;
  touch-action: manipulation;
}

.num-btn:hover:not(:disabled) {
  background: var(--fill-2);
  color: var(--text);
}

.num-btn:active:not(:disabled) {
  background: var(--fill-3);
  transform: none;
}

.num-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.num-value {
  align-self: center;
  width: 46px;
  text-align: center;
  font-family: var(--font-ui);
  font-size: var(--fs-base);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--text);
}

.num-value--input {
  height: 100%;
  padding: 0;
  border: none;
  border-radius: 0;
  -moz-appearance: textfield;
  appearance: textfield;
}

.num-value--input:focus {
  box-shadow: none;
}
</style>
