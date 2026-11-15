<script setup lang="ts">
import { useI18n } from "vue-i18n"
import { AppEmptyState } from "@/components/ui"
import { StatPill } from "@/modules/core/components"
import type { BoardObjective } from "@/engine/world/types"

defineProps<{ objectives: BoardObjective[] }>()
const { t } = useI18n()

const statusTone = (s: string) =>
  s === "met" ? "var(--success)" : s === "failed" ? "var(--danger)" : "var(--text-muted)"
</script>

<template>
  <AppEmptyState v-if="!objectives.length" :title="t('career.noObjectives')" />
  <div v-else class="list">
    <div v-for="o in objectives" :key="o.id" class="row">
      <span class="row-text">
        {{ $tx(o.text) }}
        <small v-if="o.ambition === 1" class="ambition up">{{ t("career.ambition.up") }}</small>
        <small v-else-if="o.ambition === -1" class="ambition down">
          {{ t("career.ambition.down") }}
        </small>
        <small v-else-if="o.broken" class="ambition down">
          {{ t("career.ambition.broken") }}
        </small>
      </span>
      <StatPill
        v-if="o.kind === 'debuts' && o.status === 'open'"
        :value="`${o.progress ?? 0}/${o.count}`"
      />
      <!-- Where the team stands now, against the place the board asked for. -->
      <StatPill
        v-if="o.kind === 'ranking' && o.status === 'open'"
        :value="`#${o.progress ?? '-'}`"
      />
      <StatPill v-if="o.critical" :value="t('career.key')" tone="var(--danger)" />
      <StatPill :value="t(`career.status.${o.status}`)" :tone="statusTone(o.status)" wide />
    </div>
  </div>
</template>

<style scoped>
.list {
  border: 1px solid var(--border-light);
  border-radius: var(--radius-lg);
  background: var(--surface);
  overflow: hidden;
}

.row {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  padding: var(--sp-3) var(--sp-4);
  border-bottom: 1px solid var(--border-light);
}

.row:last-child {
  border-bottom: none;
}

.row-text {
  flex: 1;
  font-weight: 600;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.ambition {
  font-size: var(--fs-xs);
  font-weight: 700;
}

.ambition.up {
  color: var(--accent);
}

.ambition.down {
  color: var(--warning);
}
</style>
