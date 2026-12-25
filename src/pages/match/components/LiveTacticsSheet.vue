<script setup lang="ts">
import { computed, ref } from "vue"
import { useI18n } from "vue-i18n"
import { AppButton, AppButtonGroup, AppField, AppSelect, AppSheet, AppToggle } from "@/shared/ui"
import type { Level, Mentality, Tactics } from "@/domain/match/types"
import {
  lineOptions,
  mentalityOptions,
  pressingOptions,
  tempoOptions,
  widthOptions,
} from "@/features/squad/utils/constants"
import FormationPicker from "@/features/squad/components/FormationPicker.vue"

const props = defineProps<{
  tactics: Tactics
  /** The game plans saved on the tactics page; Plan A is what the side started with. */
  plans?: { a: Tactics; b?: Tactics; c?: Tactics }
}>()
const emit = defineEmits<{ close: []; apply: [tactics: Tactics] }>()
const { t } = useI18n()
const draft = ref<Tactics>({ ...props.tactics })
const str = (v: number) => String(v)
const planOptions = computed(() =>
  (["a", "b", "c"] as const)
    .filter((k) => props.plans?.[k])
    .map((k) => ({ value: k, label: t(`squad.orders.plan${k.toUpperCase()}`) }))
)
const plan = ref("")
function loadPlan(k: string) {
  const p = props.plans?.[k as "a" | "b" | "c"]
  if (!p) return
  plan.value = k
  draft.value = { ...p }
}
const counter = computed({
  get: () => draft.value.counter ?? false,
  set: (v: boolean) => (draft.value.counter = v),
})

/** Whether anything differs from what the side is playing now. */
const changed = computed(() => {
  const a = draft.value
  const b = props.tactics
  return (
    a.formation !== b.formation ||
    a.mentality !== b.mentality ||
    a.pressing !== b.pressing ||
    a.tempo !== b.tempo ||
    (a.line ?? 1) !== (b.line ?? 1) ||
    (a.width ?? 1) !== (b.width ?? 1) ||
    !!a.counter !== !!b.counter
  )
})
</script>

<template>
  <AppSheet
    :title="t('match.tactics.title')"
    max-height="90dvh"
    max-height-mobile="90dvh"
    @close="emit('close')"
  >
    <div class="form">
      <AppField v-if="planOptions.length > 1" :label="t('squad.orders.plans')" layout="stack">
        <AppButtonGroup
          :model-value="plan"
          block
          :options="planOptions"
          @update:model-value="(v) => loadPlan(String(v))"
        />
      </AppField>
      <section class="group">
        <span class="group-title">{{ t("match.tactics.formation") }}</span>
        <FormationPicker v-model="draft.formation" />
      </section>
      <AppField :label="t('match.tactics.mentality')" layout="stack">
        <AppSelect
          :model-value="str(draft.mentality)"
          :options="mentalityOptions()"
          @update:model-value="(v) => (draft.mentality = Number(v) as Mentality)"
        />
      </AppField>

      <section class="group">
        <span class="group-title">{{ t("squad.tactics.inPossession") }}</span>
        <AppField :label="t('match.tactics.tempo')" layout="stack">
          <AppButtonGroup
            :model-value="str(draft.tempo)"
            block
            :options="tempoOptions()"
            @update:model-value="(v) => (draft.tempo = Number(v) as Level)"
          />
        </AppField>
        <AppField :label="t('match.tactics.width')" layout="stack">
          <AppButtonGroup
            :model-value="str(draft.width ?? 1)"
            block
            :options="widthOptions()"
            @update:model-value="(v) => (draft.width = Number(v) as Level)"
          />
        </AppField>
      </section>

      <section class="group">
        <span class="group-title">{{ t("squad.tactics.outOfPossession") }}</span>
        <AppField :label="t('match.tactics.pressing')" layout="stack">
          <AppButtonGroup
            :model-value="str(draft.pressing)"
            block
            :options="pressingOptions()"
            @update:model-value="(v) => (draft.pressing = Number(v) as Level)"
          />
        </AppField>
        <AppField :label="t('match.tactics.line')" layout="stack">
          <AppButtonGroup
            :model-value="str(draft.line ?? 1)"
            block
            :options="lineOptions()"
            @update:model-value="(v) => (draft.line = Number(v) as Level)"
          />
        </AppField>
      </section>

      <section class="group">
        <span class="group-title">{{ t("squad.tactics.transition") }}</span>
        <AppField :label="t('match.tactics.counter')" layout="split">
          <AppToggle v-model="counter" :aria-label="t('match.tactics.counter')" />
        </AppField>
      </section>
    </div>
    <div class="foot">
      <AppButton variant="filled" block :disabled="!changed" @click="emit('apply', draft)">
        {{ t("match.tactics.apply") }}
      </AppButton>
    </div>
  </AppSheet>
</template>

<style scoped>
/* The sheet is a flex column: the form takes what is left and scrolls inside it. */
.form {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: var(--sp-3);
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
}

.group {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
  padding-top: var(--sp-2);
  border-top: 1px solid var(--border-light);
}

.group-title {
  font-size: var(--fs-sm);
  font-weight: 800;
  color: var(--text-muted);
}

.foot {
  flex-shrink: 0;
  padding: var(--sp-2) var(--sp-3) calc(var(--sp-2) + var(--safe-bottom));
  border-top: 1px solid var(--border-light);
}
</style>
