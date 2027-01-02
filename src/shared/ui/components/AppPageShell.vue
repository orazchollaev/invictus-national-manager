<script setup lang="ts">
import { ChevronLeft } from "@lucide/vue"
import { useRouter } from "vue-router"
import { useI18n } from "vue-i18n"
import { useBackButton } from "@/shared/composables/useBackButton"

const props = defineProps<{
  title?: string
  subtitle?: string
  /** Show a back button in the title row. */
  back?: boolean
  /** Replaces going back in history (multi-step pages step back first). */
  onBack?: () => void
}>()

const { t } = useI18n()
const router = useRouter()

// A page with its own back step (a wizard) gets the Android back button too,
// not just the arrow in its title row.
useBackButton(() => {
  if (!props.onBack) return false
  props.onBack()
  return true
})
</script>

<template>
  <div class="page">
    <!-- A page that wears the shirt draws its own top, back button included. -->
    <slot v-if="$slots.hero" name="hero" />
    <div v-else-if="title || $slots.actions" class="page-head" :class="{ 'page-head--back': back }">
      <button
        v-if="back"
        class="page-back"
        :aria-label="t('common.back')"
        @click="onBack ? onBack() : router.back()"
      >
        <ChevronLeft :size="28" />
      </button>
      <div class="page-titles">
        <h1 v-if="title" class="page-title">{{ title }}</h1>
        <p v-if="subtitle" class="page-subtitle">{{ subtitle }}</p>
      </div>
      <div class="page-actions"><slot name="actions" /></div>
    </div>
    <slot />
  </div>
</template>

<style scoped>
.page {
  max-width: 760px;
  margin: 0 auto;
  padding: 0 var(--page-pad) var(--sp-4);
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);

  /* Sections inside run to both edges (see variables.css). */
  --bleed: var(--page-pad);
}

.page-head {
  display: flex;
  align-items: center;
  gap: var(--sp-1);
  min-height: 60px;
  margin-inline: calc(-1 * var(--bleed));
  padding: var(--sp-2) var(--sp-3) var(--sp-2) var(--page-pad);
  border-top: 5px solid var(--kit);
  background: linear-gradient(var(--kit-trim) 2px, var(--surface) 2px);
}

.page-head--back {
  padding-inline-start: var(--sp-1);
}

.page-back {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border: none;
  border-radius: var(--radius);
  background: none;
  color: var(--text);
  padding: 0;
}

.page-titles {
  flex: 1;
  min-width: 0;
}

.page-title {
  margin: 0;
  font-size: var(--fs-lg);
  font-weight: 700;
  line-height: 1.2;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.page-subtitle {
  margin: 0;
  font-size: var(--fs-sm);
  color: var(--text-muted);
}

.page-actions {
  display: flex;
  gap: var(--sp-1);
  flex-shrink: 0;
}
</style>
