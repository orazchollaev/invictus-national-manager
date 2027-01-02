<script setup lang="ts">
/**
 * Search field with a leading magnifier. Replaces the three separate
 * `.search-wrap` / `.search-icon` / `.search-input` triples that
 * TeamsPage, FlagPicker and TeamSelector each defined for themselves.
 */
import { Search } from "@lucide/vue"
import AppIcon from "./AppIcon.vue"

defineProps<{ placeholder?: string; disabled?: boolean }>()

const model = defineModel<string>({ required: true })
</script>

<template>
  <div class="search-field">
    <AppIcon :icon="Search" size="sm" class="search-field-icon" />
    <input
      v-model="model"
      type="text"
      class="search-field-input"
      :disabled="disabled"
      :placeholder="placeholder"
    />
  </div>
</template>

<style scoped>
.search-field {
  position: relative;
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
}

.search-field-icon {
  position: absolute;
  inset-inline-start: var(--sp-3);
  color: var(--text-muted);
  pointer-events: none;
}

/* Everything but the room for the icon comes from the global field rule. */
.search-field-input {
  padding-inline-start: calc(var(--sp-3) * 2 + 16px);
}
.search-field-input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
