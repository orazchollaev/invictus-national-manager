<script setup lang="ts">
/**
 * The manager's legacy: everything won across every career, whatever became of the saves.
 * A level to climb, a cabinet, an album of nations and the ladder of challenges.
 */
import { computed, ref } from "vue"
import { useI18n } from "vue-i18n"
import { useRouter } from "vue-router"
import { Award, Trophy } from "@lucide/vue"
import { AppCard, AppChip, AppEmptyState, AppSectionHeader, AppSubTabBar } from "@/components/ui"
import { PageShell, StatTiles } from "@/modules/core/components"
import { NationFlag } from "@/modules/nations/components/badge"
import { ChallengeList } from "@/modules/legacy/components/challenges"
import { CHALLENGES, challengeNation } from "@/engine/career/challenges"
import { LEGACY_LEVELS } from "@/engine/career/legacy"
import { CONFEDS } from "@/engine/types"
import { nationName } from "@/i18n/text"
import { useLegacyStore } from "@/modules/legacy/store"
import { NATION_DEFS } from "@/modules/world/services/statics"

const { t } = useI18n()
const router = useRouter()
const legacy = useLegacyStore()

const s = computed(() => legacy.summary)
const progress = computed(() => {
  const from = LEGACY_LEVELS[s.value.level]
  const { next, points } = s.value
  return next === null ? 100 : Math.round(((points - from) / (next - from)) * 100)
})
const allStars = CHALLENGES.reduce((a, c) => a + c.stars, 0)
const tiles = computed(() => [
  { label: t("legacy.careers"), value: legacy.records.length },
  { label: t("legacy.trophies"), value: s.value.trophies.length },
  { label: t("legacy.stars"), value: `${s.value.stars}/${allStars}`, tone: "var(--gold)" },
])

const tab = ref("trophies")
const tabs = computed(() => [
  { value: "trophies", label: t("legacy.trophies") },
  { value: "nations", label: t("legacy.nations") },
  { value: "challenges", label: t("legacy.challenges") },
])

/** Latest career first. */
const careers = computed(() =>
  [...legacy.records].reverse().map((r) => ({
    ...r,
    played: r.jobs.reduce((a, j) => a + j.played, 0),
    won: r.jobs.reduce((a, j) => a + j.won, 0),
  }))
)

const album = computed(() =>
  CONFEDS.map((confed) => {
    const nations = NATION_DEFS.filter((n) => n.confed === confed)
      .map((n) => ({ id: n.id, name: nationName(n.id), state: s.value.nations.get(n.id) }))
      .sort((a, b) => a.name.localeCompare(b.name))
    return { confed, nations, done: nations.filter((n) => n.state).length }
  })
)

const challenges = CHALLENGES.map((def) => ({
  def,
  nationId: challengeNation(def, NATION_DEFS) ?? "",
})).filter((c) => c.nationId)
</script>

<template>
  <PageShell back :title="t('legacy.title')">
    <AppCard padding="md">
      <div class="hero">
        <span class="badge"><Award :size="30" /></span>
        <div class="hero-text">
          <strong class="level">{{ t(`legacy.level.l${s.level}`) }}</strong>
          <span class="muted">{{ t("legacy.points", { n: s.points }) }}</span>
        </div>
      </div>
      <div class="bar" role="progressbar" :aria-valuenow="progress" :aria-valuemax="100">
        <div class="fill" :style="{ width: `${progress}%` }" />
      </div>
      <p v-if="s.next !== null" class="muted next">
        {{ t("legacy.next", { level: t(`legacy.level.l${s.level + 1}`), n: s.next }) }}
      </p>
    </AppCard>

    <StatTiles :items="tiles" />

    <AppSubTabBar :model-value="tab" :options="tabs" @update:model-value="(v) => (tab = v)" />

    <template v-if="tab === 'trophies'">
      <AppEmptyState v-if="!s.trophies.length" :title="t('legacy.noTrophies')" />
      <div v-else class="cabinet">
        <div
          v-for="(c, i) in s.trophies"
          :key="i"
          class="cup"
          :class="{ 'cup--big': c.kind !== 'trophy' }"
        >
          <Trophy :size="32" class="cup-icon" />
          <span class="cup-name">{{ $tx(c.text) }}</span>
          <NationFlag :id="c.nationId" :size="18" name class="muted" />
        </div>
      </div>

      <AppCard v-if="careers.length" padding="md">
        <AppSectionHeader :title="t('legacy.careers')" />
        <div v-for="r in careers" :key="r.id" class="career">
          <span class="career-text">
            <strong>{{ r.manager }}</strong>
            <span class="muted">{{ t("legacy.record", { p: r.played, w: r.won }) }}</span>
          </span>
          <AppChip v-if="r.unranked">{{ t("legacy.unranked") }}</AppChip>
          <span class="flags">
            <NationFlag v-for="(j, i) in r.jobs.slice(-4)" :id="j.nationId" :key="i" :size="22" />
          </span>
        </div>
      </AppCard>
    </template>

    <template v-else-if="tab === 'nations'">
      <p class="muted">{{ t("legacy.nationsHint") }}</p>
      <AppCard v-for="c in album" :key="c.confed" padding="md">
        <AppSectionHeader :title="c.confed">
          <template #actions>
            <span class="muted">{{ c.done }}/{{ c.nations.length }}</span>
          </template>
        </AppSectionHeader>
        <div class="album">
          <span
            v-for="n in c.nations"
            :key="n.id"
            class="sticker"
            :class="n.state && `sticker--${n.state}`"
            role="img"
            :aria-label="n.name"
            :title="n.name"
          >
            <NationFlag :id="n.id" :size="34" />
          </span>
        </div>
      </AppCard>
    </template>

    <ChallengeList
      v-else
      :challenges="challenges"
      @pick="(id) => router.push({ path: '/new', query: { challenge: id } })"
    />
  </PageShell>
</template>

<style scoped>
.hero {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
}

.badge {
  display: grid;
  flex: none;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--gold-faint);
  color: var(--gold);
}

.hero-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.level {
  font-size: var(--fs-lg);
}

.muted {
  margin: 0;
  font-size: var(--fs-sm);
  color: var(--text-muted);
}

.bar {
  height: 8px;
  margin-top: var(--sp-3);
  border-radius: var(--radius-pill);
  background: var(--fill-1, var(--border-light));
  overflow: hidden;
}

.fill {
  height: 100%;
  border-radius: inherit;
  background: var(--gold);
}

.next {
  margin-top: var(--sp-2);
}

.cabinet {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: var(--sp-2);
}

.cup {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--sp-1);
  min-width: 0;
  padding: var(--sp-3);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-lg);
  background: var(--surface);
  text-align: center;
}

.cup--big {
  border-color: var(--gold-glow);
  background: linear-gradient(var(--gold-faint), transparent), var(--surface);
}

.cup-icon {
  color: var(--gold);
}

.cup-name {
  font-size: var(--fs-sm);
  font-weight: 700;
}

.career {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  padding: var(--sp-2) 0;
  border-top: 1px solid var(--border-light);
}

.career-text {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}

.flags {
  display: flex;
  flex: none;
  gap: var(--sp-1);
}

.album {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(42px, 1fr));
  gap: var(--sp-2);
  margin-top: var(--sp-2);
  justify-items: center;
}

.sticker {
  padding: 2px;
  border: 2px solid transparent;
  border-radius: 50%;
  line-height: 0;
  filter: grayscale(1);
  opacity: 0.3;
}

.sticker--led,
.sticker--gold {
  filter: none;
  opacity: 1;
}

.sticker--led {
  border-color: var(--accent);
}

.sticker--gold {
  border-color: var(--gold);
  box-shadow: 0 0 8px var(--gold-glow);
}
</style>
