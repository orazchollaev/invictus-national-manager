<script setup lang="ts">
/** One peg on the dressing-room rail, with a shirt on it and what it stands for below. */
import KitShirt from "@/features/kits/components/KitShirt.vue"
import type { Kit } from "@/features/kits/utils/kits"

defineProps<{
  /** An empty peg without one. */
  kit?: Kit
  /** The shirt hangs with its back to the room. */
  no?: number | string
  title?: string
  to?: string
}>()
</script>

<template>
  <component :is="to ? 'RouterLink' : kit ? 'button' : 'span'" :to="to" class="peg">
    <KitShirt v-if="kit" :kit="kit" :no="no" class="peg-shirt" />
    <span v-if="title" class="peg-title">{{ title }}</span>
    <slot />
  </component>
</template>

<style scoped>
.peg {
  position: relative;
  /* Hung from the rail: a taller neighbour must not pull the shirt down. */
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  min-width: 0;
  padding: 11px 0 var(--sp-1);
  border: 0;
  border-radius: var(--radius);
  background: none;
  color: var(--text);
  font-size: var(--fs-xs);
  font-weight: 400;
  line-height: 1.2;
  text-align: center;
  text-decoration: none;
}

/* The rail, in one piece from peg to peg, and the hook. */
.peg::before {
  content: "";
  position: absolute;
  inset: 0 -4px auto;
  height: 7px;
  background: var(--rail);
}

.peg::after {
  content: "";
  position: absolute;
  top: 4px;
  left: 50%;
  width: 9px;
  height: 13px;
  margin-left: -4.5px;
  border-radius: 0 0 5px 5px;
  background: var(--text);
}

.peg-shirt {
  position: relative;
  z-index: 1;
  width: 92%;
  margin: 0 auto;
  transform-origin: 50% 0;
}

.peg-title {
  display: block;
  max-width: 100%;
  overflow: hidden;
  margin-top: 2px;
  font-size: var(--fs-sm);
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

@media (hover: hover) {
  .peg:hover .peg-shirt {
    transform: rotate(2.5deg);
  }
}
</style>
