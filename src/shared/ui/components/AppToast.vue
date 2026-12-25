<script setup lang="ts">
/**
 * The app-wide toast, driven by `showToast` (shared/composables/useToast.ts). Placed
 * once in App.vue, like AppDialog. It sits above the bottom navigation and
 * never takes a tap: it is information, not a control.
 */
import { CircleCheck } from "@lucide/vue"
import { toastState } from "@/shared/composables/useToast"
</script>

<template>
  <Transition name="toast">
    <div v-if="toastState.message" :key="toastState.id" class="toast" role="status">
      <CircleCheck :size="18" class="toast-icon" />
      <span>{{ toastState.message }}</span>
    </div>
  </Transition>
</template>

<style scoped>
.toast {
  position: fixed;
  left: 50%;
  bottom: calc(var(--mobile-nav-offset) + var(--sp-3));
  z-index: var(--z-toast);
  display: inline-flex;
  align-items: center;
  gap: var(--sp-2);
  max-width: calc(100% - 2 * var(--sp-4));
  padding: var(--sp-2) var(--sp-4);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-pill);
  background: var(--surface);
  color: var(--text);
  font-size: var(--fs-sm);
  font-weight: 600;
  box-shadow: var(--shadow-lg);
  transform: translateX(-50%);
  pointer-events: none;
}

.toast-icon {
  flex-shrink: 0;
  color: var(--accent);
}

.toast-enter-active,
.toast-leave-active {
  transition:
    opacity var(--dur-fast) var(--ease),
    transform var(--dur-fast) var(--ease);
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 8px);
}

@media (prefers-reduced-motion: reduce) {
  .toast-enter-active,
  .toast-leave-active {
    transition: none;
  }
}
</style>
