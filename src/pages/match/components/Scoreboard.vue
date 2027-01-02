<script setup lang="ts">
import { useI18n } from "vue-i18n"
import KitScore from "@/features/kits/components/KitScore.vue"
import type { Kit } from "@/features/kits/utils/kits"

defineProps<{
  home: string
  away: string
  kits: [Kit, Kit]
  score: [number, number]
  clock: string
  label?: string
  pens?: [number, number]
  aggregate?: [number, number]
  goal?: InstanceType<typeof KitScore>["$props"]["goal"]
}>()

const { t } = useI18n()
</script>

<template>
  <div class="board">
    <KitScore :names="[$nation(home), $nation(away)]" :kits="kits" :score="score" :goal="goal">
      {{ clock }}
      <small v-if="pens" class="board-extra">
        {{ t("match.pens", { a: pens[0], b: pens[1] }) }}
      </small>
      <small v-if="aggregate" class="board-extra">
        {{ t("match.agg", { a: aggregate[0], b: aggregate[1] }) }}
      </small>
    </KitScore>
    <div v-if="label" class="board-label">{{ label }}</div>
  </div>
</template>

<style scoped>
.board {
  position: sticky;
  top: var(--sticky-top);
  z-index: var(--z-sticky);
  background: var(--surface);
  border-bottom: 1px solid var(--border-light);
}

.board-label {
  overflow: hidden;
  padding: 3px var(--sp-4);
  color: var(--text-muted);
  font-size: var(--fs-xs);
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.board-extra {
  display: block;
  font: 600 var(--fs-xs) / 1.2 var(--font-ui);
}
</style>
