<script setup lang="ts">
import { PersonFace } from "@/modules/core/components/face"
import { computed } from "vue"
import { useI18n } from "vue-i18n"
import { RouterLink } from "vue-router"
import { ArrowDown, ArrowUp, Lightbulb, Mountain } from "@lucide/vue"
import { AppButton, AppCard, AppChip, AppSectionHeader } from "@/components/ui"
import type { ScoutReport } from "@/engine/match/scouting"
import type { Player } from "@/engine/types"
import { matchupNotes } from "@/modules/match/utils/scout"

const props = defineProps<{
  report: ScoutReport
  name: string
  player: (id: string) => Player | undefined
  /** The assistant sets the instructions himself, so there is nothing to apply. */
  assisted?: boolean
}>()

const emit = defineEmits<{ apply: [] }>()

const { t } = useI18n()

const notes = computed(() => matchupNotes(props.report))
const who = { you: "match.scout.you", them: "match.scout.them" }
</script>

<template>
  <AppCard padding="md" class="scout">
    <AppSectionHeader :title="t('match.scout.title', { name })" />
    <p class="shape">{{ report.formation }}</p>
    <div class="traits">
      <AppChip v-for="(trait, i) in report.traits" :key="i" variant="accent" size="sm">
        {{ $tx(trait) }}
      </AppChip>
    </div>

    <h3 class="sub">{{ t("match.scout.watch") }}</h3>
    <ul class="players">
      <li v-for="k in report.key" :key="k.playerId">
        <RouterLink :to="`/player/${k.playerId}`" class="player">
          <PersonFace v-if="player(k.playerId)" :player="player(k.playerId)" :size="36" head />
          <span class="player-text">
            <span class="player-name">
              {{ player(k.playerId)?.last ?? "—" }}
              <span class="player-pos">{{ player(k.playerId)?.pos }}</span>
            </span>
            <span class="player-note">
              {{ $tx(k.note) }}
            </span>
          </span>
        </RouterLink>
      </li>
    </ul>

    <template v-if="report.conditions?.length">
      <h3 class="sub">{{ t("match.scout.conditions") }}</h3>
      <ul class="notes">
        <li
          v-for="(c, i) in report.conditions"
          :key="i"
          class="note"
          :class="c.who === 'you' ? 'note--bad' : 'note--good'"
        >
          <Mountain :size="14" />
          <span>{{ $tx(c.text) }}</span>
        </li>
      </ul>
    </template>

    <h3 class="sub">{{ t("match.scout.meet") }}</h3>
    <p v-if="!notes.good.length && !notes.bad.length" class="quiet">
      {{ t("match.scout.noEdge") }}
    </p>
    <ul v-else class="notes">
      <li v-for="n in notes.good" :key="`g-${n.who}-${$tx(n.label)}`" class="note note--good">
        <ArrowUp :size="14" />
        <span>
          <strong>{{ t(who[n.who]) }}</strong>
          · {{ $tx(n.label) }}
        </span>
      </li>
      <li v-for="n in notes.bad" :key="`b-${n.who}-${$tx(n.label)}`" class="note note--bad">
        <ArrowDown :size="14" />
        <span>
          <strong>{{ t(who[n.who]) }}</strong>
          · {{ $tx(n.label) }}
        </span>
      </li>
    </ul>

    <div class="advice" :class="{ 'advice--none': !report.advice.changes.length }">
      <Lightbulb :size="18" class="advice-icon" />
      <div class="advice-body">
        <template v-if="report.advice.changes.length">
          <strong>{{ t("match.scout.suggests") }}</strong>
          <ul class="changes">
            <li v-for="(c, i) in report.advice.changes" :key="i">{{ $tx(c) }}</li>
          </ul>
          <p v-if="report.advice.reasons.length" class="quiet">
            {{ report.advice.reasons.map((r) => $tx(r)).join(" · ") }}
          </p>
          <p v-if="assisted" class="quiet">{{ t("match.scout.assisted") }}</p>
          <AppButton v-else variant="tonal" block @click="emit('apply')">
            {{ t("match.scout.apply") }}
          </AppButton>
        </template>
        <template v-else>
          <strong>{{ t("match.scout.noChanges") }}</strong>
          <p class="quiet">{{ t("match.scout.suits") }}</p>
        </template>
      </div>
    </div>
  </AppCard>
</template>

<style scoped>
.scout :deep(.card-body) {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
}

.shape {
  margin: 0;
  font-weight: 700;
}

.traits {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sp-1);
}

.sub {
  margin: var(--sp-2) 0 0;
  font-size: var(--fs-xs);
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.players,
.notes,
.changes {
  margin: 0;
  padding: 0;
  list-style: none;
}

.player-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.player {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  padding: var(--sp-1) 0;
  color: var(--text);
  text-decoration: none;
  border-bottom: 1px solid var(--border-light);
}

.player-name {
  font-weight: 700;
}

.player-pos {
  margin-inline-start: var(--sp-1);
  font-size: var(--fs-xs);
  font-weight: 600;
  color: var(--text-muted);
}

.player-note,
.quiet {
  margin: 0;
  font-size: var(--fs-xs);
  color: var(--text-muted);
}

.note {
  display: flex;
  align-items: flex-start;
  gap: var(--sp-1-5);
  padding: 2px 0;
  font-size: var(--fs-sm);
}

.note svg {
  flex-shrink: 0;
  margin-top: 3px;
}

.note--good svg {
  color: var(--success);
}

.note--bad svg {
  color: var(--danger);
}

.advice {
  display: flex;
  gap: var(--sp-2);
  margin-top: var(--sp-2);
  padding: var(--sp-3);
  border-radius: var(--radius);
  background: var(--accent-subtle);
}

.advice--none {
  background: var(--surface);
  border: 1px solid var(--border-light);
}

.advice-icon {
  flex-shrink: 0;
  color: var(--accent);
}

.advice-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: var(--sp-1);
  min-width: 0;
}

.changes {
  font-size: var(--fs-sm);
}
</style>
