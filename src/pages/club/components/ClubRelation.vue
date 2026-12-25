<script setup lang="ts">
/** The manager's goodwill with one club, and the dealings behind it. */
import { formatSigned } from "@/shared/i18n/numbers"
import { computed, ref } from "vue"
import { useI18n } from "vue-i18n"
import { AppButton, AppCard, AppSectionHeader } from "@/shared/ui"
import { NEUTRAL, type ClubEvent } from "@/domain/clubs/ties"
import { formatDate } from "@/shared/i18n/dates"
import { useWorldStore } from "@/data/world/store"
import { moodKey, relTone } from "@/features/clubs/utils/format"
import ClubMeter from "./ClubMeter.vue"

const props = defineProps<{ clubId: string }>()

const { t } = useI18n()
const world = useWorldStore()

const rel = world.derive((w) => w.clubRel(props.clubId), NEUTRAL)
const log = world.derive(
  (w) => [...(w.state.clubTies?.log[props.clubId] ?? [])].reverse(),
  [] as ClubEvent[]
)
/** Years of dealings pile up: the latest few, until asked for all. */
const all = ref(false)
const shown = computed(() => (all.value ? log.value : log.value.slice(0, 5)))
const tone = computed(() => relTone(rel.value))
</script>

<template>
  <AppCard padding="md" class="relation">
    <AppSectionHeader :title="t('clubs.relation.title')" />

    <ClubMeter
      :label="t(`clubs.mood.${moodKey(rel)}`)"
      :value="rel"
      :word="String(Math.round(rel))"
      :tone="tone"
      :mark="NEUTRAL"
    />
    <p class="hint">{{ t("clubs.relation.hint") }}</p>

    <h3 class="log-title">{{ t("clubs.relation.log") }}</h3>
    <ul v-if="log.length" class="log">
      <li v-for="(e, i) in shown" :key="i" class="log-item">
        <span class="log-delta" :class="e.delta < 0 ? 'bad' : 'good'">
          {{ formatSigned(e.delta) }}
        </span>
        <span class="log-text">{{ $tx(e.text) }}</span>
        <span class="log-date">{{ formatDate(e.date) }}</span>
      </li>
    </ul>
    <p v-else class="hint">{{ t("clubs.relation.none") }}</p>
    <AppButton v-if="log.length > shown.length" variant="text" block @click="all = true">
      {{ t("core.home.all") }} ({{ log.length }})
    </AppButton>
  </AppCard>
</template>

<style scoped>
.relation :deep(.card-body) {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
}

.hint {
  margin: 0;
  font-size: var(--fs-sm);
  color: var(--text-muted);
}

.log-title {
  margin: var(--sp-2) 0 0;
  font-size: var(--fs-xs);
  font-weight: 700;
  color: var(--text-muted);
}

.log {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
  margin: 0;
  padding: 0;
  list-style: none;
}

.log-item {
  display: grid;
  grid-template-columns: 40px 1fr auto;
  align-items: baseline;
  gap: var(--sp-2);
  font-size: var(--fs-sm);
}

.log-delta {
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.good {
  color: var(--success);
}

.bad {
  color: var(--danger);
}

.log-date {
  font-size: var(--fs-xs);
  color: var(--text-muted);
  white-space: nowrap;
}
</style>
