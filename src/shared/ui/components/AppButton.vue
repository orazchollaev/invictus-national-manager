<script setup lang="ts">
import { useHaptic } from "@/shared/composables/useHaptic"

const props = withDefaults(
  defineProps<{
    variant?: "filled" | "tonal" | "outlined" | "text" | "danger"
    size?: "xs" | "sm" | "md"
    iconOnly?: boolean
    pill?: boolean
    block?: boolean
    solid?: boolean
    disabled?: boolean
    type?: "button" | "submit" | "reset"
  }>(),
  {
    variant: "outlined",
    size: "md",
    type: "button",
  }
)

const { tap: hapticTap, warning: hapticWarning } = useHaptic()

/** Every tap gets a tick; destructive buttons get the heavier warning buzz. */
function onPointerDown() {
  if (props.disabled) return
  if (props.variant === "danger") hapticWarning()
  else hapticTap()
}
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    class="btn"
    :class="[
      `btn--${variant}`,
      `btn--${size}`,
      {
        'btn--icon': iconOnly,
        'btn--pill': pill,
        'btn--block': block,
        'btn--solid': solid,
      },
    ]"
    @pointerdown="onPointerDown"
  >
    <slot />
  </button>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--sp-1);
  font-family: var(--font-ui);
  font-weight: 600;
  line-height: 1.4;
  white-space: nowrap;
  cursor: pointer;
  border: 1px solid transparent;
  border-radius: var(--radius);
  background: transparent;
  color: var(--text);
  transition:
    background var(--dur-fast) var(--ease),
    border-color var(--dur-fast) var(--ease),
    box-shadow var(--dur-fast) var(--ease),
    color var(--dur-fast) var(--ease),
    transform var(--dur-fast) var(--ease);
}

/* ── Sizes ───────────────────────────────────────────────────── */
.btn--xs {
  font-size: var(--fs-xs);
  padding: var(--sp-1) var(--sp-2);
}
.btn--sm {
  min-height: 34px;
  font-size: var(--fs-sm);
  padding: var(--sp-1) var(--sp-3);
}
.btn--md {
  min-height: var(--control-h);
  font-size: var(--fs-base);
  padding: var(--sp-2) var(--sp-4);
}

.btn--icon {
  padding: 0;
  gap: 0;
}
.btn--icon.btn--xs {
  width: 24px;
  height: 24px;
}
.btn--icon.btn--sm {
  width: 34px;
  height: 34px;
}
/* As tall as an AppButtonGroup or a search field: they stand side by side. */
.btn--icon.btn--md {
  width: var(--control-h);
  height: var(--control-h);
}

.btn--pill {
  border-radius: var(--radius-pill);
}
.btn--block {
  display: flex;
  width: 100%;
}

/* ── Variants ────────────────────────────────────────────────── */
.btn--outlined {
  background: var(--surface);
  border-color: var(--border);
}
/* Nothing lifts or casts a shadow: presses dim instead (see :active below). */
.btn--outlined:hover:not(:disabled) {
  background: var(--accent-subtle);
  border-color: var(--accent);
  color: var(--accent);
}

.btn--filled {
  background: var(--act);
  border-color: var(--act);
  color: var(--act-ink);
}
.btn--filled:hover:not(:disabled) {
  filter: brightness(0.94);
}

.btn--tonal {
  background: var(--fill-1);
  border-color: transparent;
  color: var(--text);
}
.btn--tonal:hover:not(:disabled) {
  background: var(--fill-2);
}

.btn--text {
  color: var(--accent);
}
.btn--text:hover:not(:disabled) {
  background: var(--bg-hover);
  color: var(--text);
}

.btn--danger {
  background: var(--surface);
  border-color: var(--danger);
  color: var(--danger);
}
.btn--danger:hover:not(:disabled) {
  background: color-mix(in srgb, var(--danger) 12%, var(--surface));
}
.btn--danger.btn--solid {
  background: var(--danger);
  border-color: var(--danger);
  color: var(--on-accent);
}
.btn--danger.btn--solid:hover:not(:disabled) {
  background: color-mix(in srgb, var(--danger) 85%, #000);
  border-color: color-mix(in srgb, var(--danger) 85%, #000);
}

/* ── Shared states ───────────────────────────────────────────── */
.btn:active:not(:disabled) {
  opacity: 0.55;
}
.btn:focus-visible {
  outline: none;
  box-shadow: var(--focus-ring);
}
.btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .btn {
    transition: none;
  }
}
</style>
