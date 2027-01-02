<script setup lang="ts">
/** The ladder of challenges: won, open, or locked until the manager has the stars. */
import { useI18n } from "vue-i18n"
import { CircleCheck, Lock } from "@lucide/vue"
import NationFlag from "@/features/nations/components/NationFlag.vue"
import { challengeOpen, type ChallengeDef } from "@/domain/career/challenges"
import { challengeGoal } from "@/features/challenges/utils/challenge"
import { useLegacyStore } from "@/data/legacy/store"

defineProps<{
  challenges: { def: ChallengeDef; nationId: string }[]
  /** The one picked, on a screen that picks one. */
  chosen?: string | null
}>()
const emit = defineEmits<{ pick: [id: string] }>()

const { t } = useI18n()
const legacy = useLegacyStore()
const isOpen = (def: ChallengeDef) => challengeOpen(def, legacy.summary.stars)
</script>

<template>
  <div class="list">
    <button
      v-for="{ def, nationId } in challenges"
      :key="def.id"
      type="button"
      class="row"
      :class="{ 'row--on': chosen === def.id, 'row--locked': !isOpen(def) }"
      :disabled="!isOpen(def)"
      @click="emit('pick', def.id)"
    >
      <NationFlag :id="nationId" :size="36" />
      <span class="text">
        <span class="title">{{ t(`challenge.${def.id}.title`) }}</span>
        <span class="goal">{{ challengeGoal(def, nationId) }}</span>
        <span v-if="!isOpen(def)" class="lock">
          <Lock :size="12" />
          {{ t("legacy.locked", { n: def.needs ?? 0 }) }}
        </span>
      </span>
      <span class="side">
        <span class="stars" :class="{ 'stars--won': legacy.summary.won.has(def.id) }">
          {{ "★".repeat(def.stars) }}
        </span>
        <CircleCheck
          v-if="legacy.summary.won.has(def.id)"
          :size="18"
          class="won"
          :aria-label="t('challenge.card.won')"
        />
      </span>
    </button>
  </div>
</template>

<style scoped>
.list {
  display: flex;
  flex-direction: column;
  margin-inline: calc(-1 * var(--bleed));
  background: var(--surface);
}

.row {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  color: var(--text);
  font: inherit;
  text-align: start;
  cursor: pointer;
  padding: var(--sp-3) var(--sp-4);
  border: none;
  border-bottom: 1px solid var(--border-light);
  border-radius: 0;
  background: none;
}

.row--on {
  background: var(--accent-subtle);
}

.row--locked {
  cursor: default;
}

.row--locked > :first-child,
.row--locked .title,
.row--locked .goal {
  opacity: 0.5;
}

.text {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.title {
  font-weight: 700;
}

.goal {
  font-size: var(--fs-sm);
  color: var(--text-muted);
}

.lock {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-1);
  font-size: var(--fs-sm);
  font-weight: 600;
}

.side {
  display: flex;
  flex: none;
  flex-direction: column;
  align-items: flex-end;
  gap: var(--sp-1);
}

/* Outlined by colour alone until won, then gold. */
.stars {
  font-size: var(--fs-sm);
  letter-spacing: 1px;
  color: var(--border);
}

.stars--won {
  color: var(--gold);
}

.won {
  color: var(--success);
}
</style>
