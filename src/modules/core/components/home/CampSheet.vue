<script setup lang="ts">
/**
 * The camp itself: pick what to work on (the staff's pick is already chosen, so one tap
 * is enough), then see who shone and settle whatever came up.
 */
import { computed, ref } from "vue"
import { useI18n } from "vue-i18n"
import { Check, TrendingDown, TrendingUp } from "@lucide/vue"
import { AppButton, AppChip, AppSheet } from "@/components/ui"
import { PersonFace } from "@/modules/core/components/face"
import { campAdvice, campChoices, type CampFocus, type CampState } from "@/engine/career/camp"
import { fullName } from "@/engine/players/ability"
import type { Player } from "@/engine/types"
import { CAMP_ICONS } from "@/modules/core/utils/camp"
import { useWorldStore } from "@/modules/world/store"

const props = defineProps<{ camp: CampState }>()
const emit = defineEmits<{ close: [] }>()

const { t } = useI18n()
const world = useWorldStore()
const sheet = ref<InstanceType<typeof AppSheet> | null>(null)

const choices = world.derive((w) => campChoices(w, props.camp), [] as CampFocus[])
const advice = world.derive((w) => campAdvice(w, props.camp), null as CampFocus | null)
const picked = ref<CampFocus | null>(advice.value)

const playerOf = (id?: string): Player | undefined =>
  id ? world.world?.state.players[id] : undefined
const star = computed(() => playerOf(props.camp.star))
const story = computed(() => props.camp.story)
const about = computed(() =>
  (story.value?.players ?? []).map(playerOf).filter((p): p is Player => !!p)
)
const storyParams = computed(() => ({
  a: about.value[0] ? fullName(about.value[0]) : "",
  b: about.value[1] ? fullName(about.value[1]) : "",
  club: world.world?.clubs.get(story.value?.clubId ?? "")?.name ?? "",
}))
const decided = computed(() => story.value?.chosen !== undefined)

function start() {
  if (picked.value) world.runCamp(picked.value)
}
</script>

<template>
  <AppSheet ref="sheet" :title="t('camp.title')" @close="emit('close')">
    <div v-if="!camp.focus" class="body">
      <p class="intro">{{ t("camp.intro") }}</p>
      <div class="grid" role="radiogroup" :aria-label="t('camp.title')">
        <button
          v-for="f in choices"
          :key="f"
          type="button"
          class="choice"
          :class="{ 'choice--on': picked === f }"
          role="radio"
          :aria-checked="picked === f"
          @click="picked = f"
        >
          <span class="choice-head">
            <component :is="CAMP_ICONS[f]" :size="20" class="choice-icon" />
            <AppChip v-if="advice === f" variant="accent">{{ t("camp.recommended") }}</AppChip>
          </span>
          <span class="choice-title">{{ t(`camp.focus.${f}.title`) }}</span>
          <span class="choice-hint">{{ t(`camp.focus.${f}.hint`) }}</span>
        </button>
      </div>
    </div>

    <div v-else class="body">
      <div class="held">
        <component :is="CAMP_ICONS[camp.focus]" :size="20" class="choice-icon" />
        <span class="held-text">
          <span class="choice-title">{{ t(`camp.focus.${camp.focus}.title`) }}</span>
          <span class="choice-hint">{{ t("camp.left", { n: camp.left }) }}</span>
        </span>
        <Check :size="18" class="held-check" />
      </div>

      <div v-if="star" class="held">
        <PersonFace :player="star" :size="40" head />
        <span class="held-text">
          <span class="choice-hint">{{ t("camp.star") }}</span>
          <span class="choice-title">{{ fullName(star) }}</span>
        </span>
        <AppChip variant="success">
          <TrendingUp :size="12" />
          {{ t("camp.effect.form") }}
        </AppChip>
      </div>

      <div v-if="story" class="story">
        <div class="story-head">
          <PersonFace v-for="p in about" :key="p.id" :player="p" :size="40" head />
          <span class="story-label">{{ t("camp.decision") }}</span>
        </div>
        <p class="story-body">{{ t(`camp.story.${story.kind}.body`, storyParams) }}</p>
        <div v-if="!decided" class="answers">
          <AppButton variant="outlined" block @click="world.settleCamp(0)">
            {{ t(`camp.story.${story.kind}.a`) }}
          </AppButton>
          <AppButton variant="outlined" block @click="world.settleCamp(1)">
            {{ t(`camp.story.${story.kind}.b`) }}
          </AppButton>
        </div>
        <div v-else class="outcome" aria-live="polite">
          <span class="choice-title">
            {{ t(`camp.story.${story.kind}.${story.chosen === 0 ? "a" : "b"}`) }}
          </span>
          <span v-if="story.good !== undefined" class="choice-hint">
            {{ story.good ? t("camp.good") : t("camp.bad") }}
          </span>
          <span class="effects">
            <AppChip
              v-for="e in story.effects"
              :key="e.kind"
              :variant="e.up ? 'success' : 'danger'"
              size="sm"
            >
              <TrendingUp v-if="e.up" :size="13" />
              <TrendingDown v-else :size="13" />
              {{ t(`camp.effect.${e.kind}`) }}
            </AppChip>
          </span>
        </div>
      </div>
    </div>

    <template #footer>
      <div class="actions">
        <AppButton v-if="!camp.focus" variant="filled" block :disabled="!picked" @click="start">
          {{ t("camp.start") }}
        </AppButton>
        <AppButton v-else variant="filled" block @click="sheet?.close()">
          {{ t("common.close") }}
        </AppButton>
      </div>
    </template>
  </AppSheet>
</template>

<style scoped>
.body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--sp-3);
  min-height: 0;
  padding: var(--sp-3) var(--sp-4);
  overflow-y: auto;
}

.intro {
  margin: 0;
  font-size: var(--fs-sm);
  color: var(--text-muted);
}

.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--sp-2);
}

.choice {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;
  gap: 2px;
  padding: var(--sp-3);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-lg);
  background: var(--surface);
  color: var(--text);
  font: inherit;
  text-align: start;
  cursor: pointer;
}

/* An odd one out takes the whole row, so the grid never ends on a gap. */
.choice:last-child:nth-child(odd) {
  grid-column: 1 / -1;
}

.choice--on {
  border-color: var(--accent);
  background: var(--accent-subtle);
}

.choice-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-1);
  min-height: 24px;
  margin-bottom: var(--sp-1);
}

.choice-icon {
  flex: none;
  color: var(--accent);
}

.choice-title {
  font-weight: 700;
}

.choice-hint {
  font-size: var(--fs-sm);
  color: var(--text-muted);
}

.held {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
}

.held-text {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.held-check {
  flex: none;
  color: var(--success);
}

.story {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
  padding: var(--sp-3);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-lg);
  background: var(--bg-hover);
}

.story-head {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
}

.story-label {
  font-size: var(--fs-xs);
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.story-body {
  margin: 0;
  line-height: 1.5;
}

.actions {
  padding: var(--sp-3) var(--sp-4) calc(var(--sp-3) + var(--safe-bottom));
}

.answers {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
}

.answers :deep(.btn) {
  min-height: var(--tap-min);
  white-space: normal;
}

.outcome {
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
}

.effects {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sp-1);
  margin-top: var(--sp-1);
}
</style>
