<script setup lang="ts">
/**
 * Canonical in-panel division switcher — Groups/Wildcards, Bracket/Fixtures
 * and league tiers all pick from a small set of views inside one tab panel.
 * Thin semantic wrapper over AppButtonGroup so all three read as the same widget
 * instead of three separately hand-rolled AppButtonGroup blocks.
 */
import type { Component } from "vue"
import AppButtonGroup from "./AppButtonGroup.vue"

defineProps<{
  options: { value: string; label: string; icon?: Component; disabled?: boolean }[]
  modelValue: string
}>()

defineEmits<{ "update:modelValue": [value: string] }>()
</script>

<template>
  <AppButtonGroup
    class="sub-tab-bar"
    :options="options"
    :model-value="modelValue"
    @update:model-value="(v) => $emit('update:modelValue', v)"
  />
</template>

<style scoped>
/* Underlined tabs on a strip of their own, so they never read as a setting
   (that is the boxed AppButtonGroup). */
.sub-tab-bar.btn-group {
  display: flex;
  flex-shrink: 0;
  height: auto;
  gap: var(--sp-5);
  max-width: none;
  margin-inline: calc(-1 * var(--bleed));
  padding: 0 var(--sp-4);
  border: 0;
  border-bottom: 1px solid var(--border-light);
  border-radius: 0;
  background: var(--surface);
}

.sub-tab-bar.btn-group :deep(button) {
  height: 48px;
  padding: 0;
  border-bottom: 3px solid transparent;
  border-radius: 0;
  font-size: var(--fs-base);
  font-weight: 600;
}

.sub-tab-bar.btn-group :deep(button:hover) {
  background: none;
}

.sub-tab-bar.btn-group :deep(button.active) {
  border-color: var(--accent);
  background: none;
  box-shadow: none;
  color: var(--text);
}
</style>
