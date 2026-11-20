<script setup lang="ts">
import { computed } from "vue"
import { useI18n } from "vue-i18n"
import { AppButtonGroup, AppCard, AppField, AppSectionHeader, AppSelect } from "@/components/ui"
import type { KeyPlayer } from "@/engine/match/scouting"
import type { OppositionOrder } from "@/engine/match/types"

const props = defineProps<{
  /** The opponent's key players from the scouting report. */
  keys: KeyPlayer[]
  name: (id: string) => string
  value: OppositionOrder | null
}>()
const emit = defineEmits<{ change: [order: OppositionOrder | null] }>()

const { t } = useI18n()

const options = computed(() => [
  { value: "none", label: t("squad.orders.nobody") },
  ...[...new Set(props.keys.map((k) => k.playerId))].map((id) => ({
    value: id,
    label: props.name(id),
  })),
])
const KINDS = computed(() => [
  { value: "mark", label: t("squad.orders.mark") },
  { value: "press", label: t("squad.orders.press") },
])

function pick(id: string) {
  emit("change", id === "none" ? null : { playerId: id, kind: props.value?.kind ?? "mark" })
}
function kind(k: string) {
  if (props.value) emit("change", { ...props.value, kind: k as OppositionOrder["kind"] })
}
</script>

<template>
  <AppCard padding="md" class="opposition">
    <AppSectionHeader :title="t('squad.orders.opposition')" />
    <p class="note">{{ t("squad.orders.oppositionHint") }}</p>
    <AppField :label="t('squad.orders.target')" layout="stack">
      <AppSelect
        :model-value="value?.playerId ?? 'none'"
        :options="options"
        @update:model-value="(v) => pick(String(v))"
      />
    </AppField>
    <AppField
      v-if="value"
      :hint="t(value.kind === 'mark' ? 'squad.orders.markHint' : 'squad.orders.pressHint')"
      layout="stack"
    >
      <AppButtonGroup
        :model-value="value.kind"
        block
        :options="KINDS"
        @update:model-value="(v) => kind(String(v))"
      />
    </AppField>
  </AppCard>
</template>

<style scoped>
.opposition :deep(.card-body) {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
}

.note {
  margin: 0;
  font-size: var(--fs-xs);
  color: var(--text-muted);
}
</style>
