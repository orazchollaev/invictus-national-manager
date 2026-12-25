<script setup lang="ts">
defineProps<{
  /** Sit above the bottom navigation (screens that show it). */
  aboveNav?: boolean
}>()
</script>

<template>
  <!-- The spacer keeps the last card clear of the bar instead of hiding under it. -->
  <div class="cta-spacer" :class="{ 'cta-spacer--tall': $slots.top }" aria-hidden="true"></div>
  <div class="cta-bar" :class="{ 'cta-bar--nav': aboveNav }">
    <!-- An optional row above the action: a setting that shapes what it does. -->
    <div v-if="$slots.top" class="cta-top"><slot name="top" /></div>
    <div class="cta-inner"><slot /></div>
  </div>
</template>

<style scoped>
.cta-spacer {
  height: 64px;
  flex-shrink: 0;
}
.cta-spacer--tall {
  height: 108px;
}

.cta-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: var(--z-bottom-bar);
  padding: var(--sp-2) var(--sp-4) calc(var(--safe-bottom) + var(--sp-2));
  background: var(--bg);
  border-top: 1px solid var(--border-light);
}

/* Runs on behind the floating bottom bar, so no content shows between the two. */
.cta-bar--nav {
  padding-bottom: calc(var(--mobile-nav-offset) + var(--sp-2));
}

.cta-top {
  max-width: 760px;
  margin: 0 auto var(--sp-2);
}

.cta-inner {
  max-width: 760px;
  margin: 0 auto;
  display: flex;
  gap: var(--sp-2);
}

.cta-inner > :deep(*) {
  flex: 1;
}
</style>
