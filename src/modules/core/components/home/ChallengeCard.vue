<script setup lang="ts">
/**
 * On Home, for a challenge career: the goal, the time left and, once decided,
 * whether it was won. Hidden for an ordinary career.
 */
import { computed } from "vue"
import { useI18n } from "vue-i18n"
import { Flag, Trophy, XCircle } from "@lucide/vue"
import { AppChip } from "@/components/ui"
import { NationFlag } from "@/modules/nations/components/badge"
import { challengeDef } from "@/engine/career/challenges"
import { daysBetween } from "@/engine/calendar/dates"
import { formatDate } from "@/i18n/dates"
import { challengeGoal } from "@/modules/career/utils/challenge"
import { useWorldStore } from "@/modules/world/store"

const { t } = useI18n()
const world = useWorldStore()

const ch = world.derive((w) => w.state.career.challenge ?? null, null)
const def = computed(() => (ch.value ? challengeDef(ch.value.id) : undefined))
const daysLeft = computed(() =>
  ch.value ? Math.max(0, daysBetween(world.date, ch.value.until)) : 0
)
const icon = computed(() =>
  ch.value?.status === "won" ? Trophy : ch.value?.status === "lost" ? XCircle : Flag
)
const variant = computed(() =>
  ch.value?.status === "won" ? "success" : ch.value?.status === "lost" ? "danger" : "accent"
)
</script>

<template>
  <section v-if="ch && def" class="challenge" :class="`challenge--${ch.status}`">
    <div class="head">
      <component :is="icon" :size="18" class="icon" />
      <span class="label">{{ t("challenge.card.title") }}</span>
      <span class="stars" aria-hidden="true">{{ "★".repeat(def.stars) }}</span>
      <AppChip :variant="variant" size="xs">{{ t(`challenge.card.${ch.status}`) }}</AppChip>
    </div>
    <div class="body">
      <NationFlag :id="ch.nationId" :size="32" />
      <div class="text">
        <strong class="title">{{ t(`challenge.${ch.id}.title`) }}</strong>
        <span class="goal">
          {{ challengeGoal(def, ch.nationId) }}
        </span>
      </div>
    </div>
    <p v-if="ch.status === 'open'" class="foot">
      {{ t("challenge.card.until", { date: formatDate(ch.until), n: daysLeft }) }}
      · {{ t("challenge.card.forfeit") }}
    </p>
    <p v-else class="foot">{{ formatDate(ch.resolved ?? ch.until) }}</p>
  </section>
</template>

<style scoped>
.challenge {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
  padding: var(--sp-4);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-lg);
  background: var(--surface);
}

.challenge--open {
  border-color: color-mix(in srgb, var(--accent) 35%, var(--border-light));
}

.head {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
}

.icon {
  color: var(--accent);
}

.challenge--won .icon {
  color: var(--gold);
}

.challenge--lost .icon {
  color: var(--danger);
}

.label {
  flex: 1;
  font-size: var(--fs-xs);
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.stars {
  color: var(--gold);
  font-size: var(--fs-sm);
}

.body {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
}

.text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.title {
  font-size: var(--fs-md);
}

.goal,
.foot {
  font-size: var(--fs-sm);
  color: var(--text-muted);
}

.foot {
  margin: 0;
}
</style>
