<script setup lang="ts">
/** The top of a player's or a nation's page: a shirt's back, name over number. */
import { ChevronLeft } from "@lucide/vue"
import { useI18n } from "vue-i18n"
import { useRouter } from "vue-router"
import KitCollar from "@/features/kits/components/KitCollar.vue"
import { kitVars, type Kit } from "@/features/kits/utils/kits"
import { fitSize } from "@/features/kits/utils/lettering"

defineProps<{
  kit: Kit
  name: string
  /** The number, or whatever stands in for it. */
  big: string | number
}>()

const { t } = useI18n()
const router = useRouter()
</script>

<template>
  <header class="back" :class="`back--${kit.pat}`" :style="kitVars(kit)">
    <KitCollar back />
    <button type="button" class="back-btn" :aria-label="t('common.back')" @click="router.back()">
      <ChevronLeft :size="28" />
    </button>
    <h1 class="back-name" :style="{ fontSize: fitSize(name, 80, 76) }">{{ name }}</h1>
    <div class="back-big">{{ big }}</div>
    <div class="back-foot">
      <div class="back-from"><slot /></div>
      <div class="back-face"><slot name="face" /></div>
    </div>
  </header>
</template>

<style scoped>
.back {
  position: relative;
  margin-inline: calc(-1 * var(--bleed));
  padding-top: 46px;
  background: var(--kit);
  color: var(--kit-ink);
  overflow: hidden;
  container-type: inline-size;
}

.back--sides {
  box-shadow:
    inset 9px 0 var(--kit-extra),
    inset -9px 0 var(--kit-extra);
}

.back-btn {
  position: absolute;
  top: 6px;
  inset-inline-start: 6px;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
}

.back-name {
  padding: 0.2em 0 0.03em;
  background: var(--plate);
  color: var(--plate-ink);
  font-family: var(--font-num);
  font-weight: 800;
  line-height: 0.9;
  text-align: center;
  white-space: nowrap;
}

.back-big {
  padding: 16px 0 0;
  font: 850 180px/0.78 var(--font-num);
  text-align: center;
}

.back-foot {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--sp-3);
  min-height: 84px;
  padding: 0 20px;
}

.back-from {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  min-width: 0;
  padding: var(--sp-3) 0 14px;
  line-height: 1.25;
}

.back-from :deep(a) {
  color: inherit;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
}

/* A flag can share the shirt's colour, and its bands would melt into it. */
.back :deep(.flag-image) {
  box-shadow: 0 0 0 1.5px var(--kit-ink);
}

/* A head taller than the row: the face rises beside the number. */
.back-face {
  flex-shrink: 0;
  display: flex;
  margin-top: -60px;
}
</style>
