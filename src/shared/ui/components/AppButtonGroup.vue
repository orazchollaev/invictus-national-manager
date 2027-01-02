<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, type Component } from "vue"
import { ToggleGroupItem, ToggleGroupRoot } from "reka-ui"

defineProps<{
  options: { value: string; label: string; icon?: Component; disabled?: boolean }[]
  modelValue: string
  block?: boolean
}>()

const emit = defineEmits<{ "update:modelValue": [value: string] }>()

// A segmented control always has one segment on. Reka's single toggle group
// lets a second tap on the active item clear it, which arrives here as an
// empty value; dropping that keeps the current segment selected.
function onUpdate(value: unknown) {
  if (typeof value === "string" && value) emit("update:modelValue", value)
}

// A strip wider than its box scrolls sideways; fade the edge that still has
// content so the scroll is visible.
const root = ref<{ $el: HTMLElement } | null>(null)
const fadeStart = ref(false)
const fadeEnd = ref(false)

function measure() {
  const el = root.value?.$el
  if (!el) return
  const max = el.scrollWidth - el.clientWidth
  const x = Math.abs(el.scrollLeft)
  fadeStart.value = x > 1
  fadeEnd.value = max - x > 1
}

let ro: ResizeObserver | undefined
onMounted(() => {
  const el = root.value?.$el
  // The observer reports once by itself after layout; measuring here would force one.
  if (typeof ResizeObserver !== "undefined" && el) {
    ro = new ResizeObserver(measure)
    ro.observe(el)
  }
})
onBeforeUnmount(() => ro?.disconnect())
</script>

<template>
  <ToggleGroupRoot
    ref="root"
    type="single"
    class="btn-group"
    :class="[{ 'btn-group--block': block, 'fade-start': fadeStart, 'fade-end': fadeEnd }]"
    :model-value="modelValue"
    @update:model-value="onUpdate"
    @scroll.passive="measure"
  >
    <ToggleGroupItem
      v-for="opt in options"
      :key="opt.value"
      :value="opt.value"
      :disabled="opt.disabled"
      :class="{ active: modelValue === opt.value, 'icon-only': opt.icon }"
      :title="opt.icon ? opt.label : undefined"
      :aria-label="opt.icon ? opt.label : undefined"
    >
      <component :is="opt.icon" v-if="opt.icon" :size="14" />
      <template v-else>{{ opt.label }}</template>
    </ToggleGroupItem>
  </ToggleGroupRoot>
</template>

<style scoped>
/* The system segmented control: grey track, white thumb, dark label.
   The accent never fills a segment. */
.btn-group {
  display: inline-flex;
  height: var(--control-h);
  box-sizing: border-box;
  gap: 0;
  padding: 3px;
  background: var(--fill-1);
  border: 0;
  border-radius: var(--radius);
}

.btn-group--block {
  display: flex;
  width: 100%;
}
.btn-group.btn-group--block button {
  flex: 1;
  justify-content: center;
}

.btn-group button {
  display: flex;
  align-items: center;
  height: 100%;
  padding: 0 var(--sp-3);
  font-size: var(--fs-sm);
  gap: var(--sp-1);
  border: none;
  background: none;
  box-shadow: none;
  border-radius: var(--radius-sm);
  font-family: var(--font-ui);
  font-weight: 600;
  color: var(--text-muted);
  white-space: nowrap;
  cursor: pointer;
  transition:
    color var(--dur-fast) var(--ease),
    background var(--dur-fast) var(--ease),
    box-shadow var(--dur-fast) var(--ease);
}

.btn-group button:hover:not(.active):not(:disabled) {
  color: var(--text);
  background: var(--bg-hover);
}

.btn-group button.active,
.btn-group button.active:hover {
  background: var(--picked);
  color: var(--text);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
}

.btn-group button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.btn-group button:focus-visible {
  outline: none;
  box-shadow: var(--focus-ring);
}

.btn-group button.icon-only {
  padding: 0;
  width: 36px;
  justify-content: center;
}

/* A long strip of options scrolls sideways instead of wrapping onto a second
   row, which broke the pill; a block group fills the row and shares it. */
@media (max-width: 600px) {
  .btn-group:not(.btn-group--block) {
    max-width: 100%;
    overflow-x: auto;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }
  .btn-group:not(.btn-group--block)::-webkit-scrollbar {
    display: none;
  }
  .btn-group:not(.btn-group--block) button {
    flex-shrink: 0;
  }
  .btn-group.fade-end {
    mask-image: linear-gradient(to right, #000 calc(100% - 32px), transparent);
  }
  .btn-group.fade-start {
    mask-image: linear-gradient(to left, #000 calc(100% - 32px), transparent);
  }
  /* Right to left the strip starts at the right edge, so the fades swap sides. */
  [dir="rtl"] .btn-group.fade-end {
    mask-image: linear-gradient(to left, #000 calc(100% - 32px), transparent);
  }
  [dir="rtl"] .btn-group.fade-start {
    mask-image: linear-gradient(to right, #000 calc(100% - 32px), transparent);
  }
  .btn-group.fade-start.fade-end {
    mask-image: linear-gradient(
      to right,
      transparent,
      #000 32px,
      #000 calc(100% - 32px),
      transparent
    );
  }
  .btn-group.btn-group--block button {
    min-width: 0;
    padding-inline: var(--sp-1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .btn-group button {
    transition: none;
  }
}
</style>
