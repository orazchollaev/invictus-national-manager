<script setup lang="ts">
defineProps<{
  title?: string
}>()
</script>

<template>
  <div class="section-header">
    <h2 class="section-header-title">
      <slot>{{ title }}</slot>
    </h2>

    <div v-if="$slots.actions" class="section-header-actions">
      <slot name="actions" />
    </div>
  </div>
</template>

<style scoped>
/* No class weight, so a page or card can set its own padding with one class. */
div:where(.section-header) {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-2);
  padding: 0 0 var(--sp-2);
}

/* Straight on a page the gap below is already there; the room goes above it. */
:global(.page > .section-header) {
  margin-top: var(--sp-3);
  padding-bottom: 0;
}

.section-header-title {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  min-width: 0;
  margin: 0;
  font-family: var(--font-ui);
  font-size: 18px;
  line-height: 1.25;
  font-weight: 700;
  color: var(--text);
}

.section-header-actions {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  flex-shrink: 0;
}
</style>
