<script setup lang="ts">
import { computed, ref } from "vue"
import { useI18n } from "vue-i18n"
import { useRoute } from "vue-router"
import { GraduationCap } from "@lucide/vue"
import { AppCard, AppChip, AppEmptyState, AppSectionHeader, AppSubTabBar } from "@/components/ui"
import { PageShell } from "@/modules/core/components"
import { NationFlag } from "@/modules/nations/components/badge"
import { PlayerRow } from "@/modules/squad/components/list"
import { StandingsTable } from "@/modules/competitions/components/tables"
import { YouthMatchRow } from "@/modules/competitions/components/youth"
import { useWorldStore } from "@/modules/world/store"
import { formatDate, formatShort } from "@/i18n/dates"
import { compName } from "@/i18n/text"
import type { YouthTournament } from "@/engine/competition/youth/types"
import { youthStandings } from "@/engine/competition/youth/runtime"
import type { Player } from "@/engine/types"
import { youthScorers } from "@/modules/competitions/utils/youth"

const { t } = useI18n()
const route = useRoute()
const world = useWorldStore()
const tab = ref<"groups" | "knockout" | "players">("groups")

const tour = world.derive(
  (w) => {
    const found = w.state.youth?.tournaments.find((x) => x.id === route.params.id)
    // A fresh copy each tick: the tournament is changed in place as it is played.
    return found ? { ...found } : null
  },
  null as YouthTournament | null
)

const playerOf = (id: string): Player | undefined => world.world?.state.players[id]

const tables = computed(() =>
  (tour.value?.groups ?? []).map((g) => ({
    group: g,
    rows: youthStandings(g, (n) => tour.value?.power?.[n] ?? 0),
  }))
)
const rounds = computed(() => (tour.value?.rounds ?? []).filter((r) => r.matches.length))

/** The user's youngsters, best goals first, with their figures here. */
const mine = computed(() => {
  const t0 = tour.value
  const me = world.me
  if (!t0 || !me) return []
  return (t0.squads?.[me] ?? [])
    .map((id) => ({ p: playerOf(id), tally: t0.tally?.[id] ?? [0, 0] }))
    .filter((r): r is { p: Player; tally: [number, number] } => !!r.p)
    .sort((a, b) => b.tally[1] - a.tally[1] || b.tally[0] - a.tally[0] || b.p.ca - a.p.ca)
})
const scorers = computed(() =>
  tour.value && tour.value.status !== "done" ? youthScorers(tour.value) : []
)
const stars = computed(() =>
  (tour.value?.stars ?? []).filter((s) => playerOf(s.id)).map((s) => ({ ...s, p: playerOf(s.id)! }))
)
</script>

<template>
  <PageShell
    back
    :title="tour ? compName(tour) : t('youth.title')"
    :subtitle="
      tour
        ? `${formatShort(tour.start)} – ${formatShort(tour.end)} ${tour.year} · ${t('youth.ageLimit', { n: tour.maxAge })}`
        : ''
    "
  >
    <AppEmptyState v-if="!tour" :icon="GraduationCap" :title="t('youth.notFound')" />
    <template v-else>
      <p class="intro">{{ t("youth.intro") }}</p>
      <AppCard padding="md">
        <div class="facts">
          <div v-if="tour.hosts.length" class="fact">
            <span class="label">{{ t("youth.hosts") }}</span>
            <span class="flags">
              <NationFlag v-for="h in tour.hosts" :id="h" :key="h" :size="18" name link />
            </span>
          </div>
          <div v-if="tour.winner" class="fact">
            <span class="label">{{ t("youth.champions") }}</span>
            <NationFlag :id="tour.winner" :size="22" name link />
          </div>
          <div v-if="tour.runnerUp" class="fact">
            <span class="label">{{ t("youth.runnerUp") }}</span>
            <NationFlag :id="tour.runnerUp" :size="18" name link />
          </div>
          <p v-if="!tour.groups.length" class="muted">
            {{ t("youth.drawOn", { date: formatDate(tour.drawDate) }) }}
          </p>
        </div>
      </AppCard>

      <template v-if="tour.groups.length">
        <AppSubTabBar
          :model-value="tab"
          :options="[
            { value: 'groups', label: t('youth.groups') },
            { value: 'knockout', label: t('youth.knockout'), disabled: !rounds.length },
            { value: 'players', label: t('youth.players') },
          ]"
          size="sm"
          @update:model-value="(v) => (tab = v as typeof tab)"
        />

        <template v-if="tab === 'groups'">
          <div v-for="g in tables" :key="g.group.name" class="group">
            <StandingsTable
              :rows="g.rows"
              :title="$stage(`Group ${g.group.name}`)"
              :hosts="tour.hosts"
            />
            <div class="matches">
              <YouthMatchRow v-for="(m, i) in g.group.matches" :key="i" :match="m" />
            </div>
          </div>
        </template>

        <template v-else-if="tab === 'knockout'">
          <div v-for="r in rounds" :key="r.name" class="group">
            <AppSectionHeader :title="$stage(r.name)" />
            <div class="matches">
              <YouthMatchRow v-for="(m, i) in r.matches" :key="i" :match="m" />
            </div>
          </div>
        </template>

        <template v-else>
          <template v-if="stars.length">
            <AppSectionHeader :title="t('youth.standouts')" />
            <div class="list">
              <PlayerRow v-for="s in stars" :key="s.id" :player="s.p">
                <template #extra>
                  <span class="tags">
                    <NationFlag :id="s.nation" :size="14" />
                    <AppChip v-if="s.best" size="xs" variant="gold">{{ t("youth.best") }}</AppChip>
                    <span>{{ t("u21.apps", { caps: s.apps, goals: s.goals }) }}</span>
                  </span>
                </template>
              </PlayerRow>
            </div>
          </template>
          <template v-if="scorers.length">
            <AppSectionHeader :title="t('youth.scorers')" />
            <div class="list">
              <template v-for="[id, apps, goals] in scorers" :key="id">
                <PlayerRow v-if="playerOf(id)" :player="playerOf(id)!">
                  <template #extra>
                    <span class="tags">
                      <NationFlag :id="playerOf(id)!.nationId" :size="14" />
                      <span>{{ t("u21.apps", { caps: apps, goals }) }}</span>
                    </span>
                  </template>
                </PlayerRow>
              </template>
            </div>
          </template>
          <AppSectionHeader :title="t('youth.yourSquad')" />
          <p v-if="!mine.length" class="muted">
            {{ tour.status === "upcoming" ? t("youth.squadLater") : t("youth.notIn") }}
          </p>
          <div v-else class="list">
            <PlayerRow v-for="r in mine" :key="r.p.id" :player="r.p">
              <template #extra>
                <span class="tags">
                  {{ t("u21.apps", { caps: r.tally[0], goals: r.tally[1] }) }}
                </span>
              </template>
            </PlayerRow>
          </div>
        </template>
      </template>
    </template>
  </PageShell>
</template>

<style scoped>
.intro,
.muted {
  margin: 0;
  font-size: var(--fs-sm);
  color: var(--text-muted);
}

.facts {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
}

.fact {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
}

.label {
  width: 96px;
  flex-shrink: 0;
  font-size: var(--fs-sm);
  color: var(--text-muted);
}

.flags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sp-2);
}

.group {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
}

.matches,
.list {
  border-radius: var(--radius);
  background: var(--surface);
  overflow: hidden;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--sp-1);
  font-size: var(--fs-xs);
  color: var(--text-muted);
}
</style>
