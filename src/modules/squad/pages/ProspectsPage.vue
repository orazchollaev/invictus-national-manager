<script setup lang="ts">
import { computed, ref } from "vue"
import { useI18n } from "vue-i18n"
import { useRouter } from "vue-router"
import { Eye, EyeOff, Sprout, UserPlus } from "@lucide/vue"
import {
  AppButton,
  AppCard,
  AppChip,
  AppEmptyState,
  AppSectionHeader,
  AppStarRating,
  AppSubTabBar,
} from "@/components/ui"
import { AcademyCard } from "@/modules/nations/components/academy"
import { PageShell } from "@/modules/core/components"
import { PlayerRow } from "@/modules/squad/components/list"
import { useWorldStore } from "@/modules/world/store"
import { ageOn } from "@/engine/players/ability"
import { INTL_MINUTES_FULL } from "@/engine/players/lifecycle"
import { isWonderkid, potentialStars, seasonGain } from "@/modules/squad/utils/stars"
import type { Player } from "@/engine/types"
import { addDays } from "@/engine/calendar/dates"
import { compName } from "@/i18n/text"

const { t } = useI18n()
const router = useRouter()
const world = useWorldStore()
const filter = ref<"all" | "watched" | "uncapped">("all")

const data = world.derive(
  (w) => {
    const me = w.state.career.nationId
    if (!me) return null
    const youth = w.state.nations[me].youthLevel
    const watch = new Set(w.state.career.watchlist ?? [])
    const players = w
      .pool(me)
      .filter((p) => ageOn(p.born, w.state.date) <= 21)
      .map((p) => ({
        player: p,
        stars: potentialStars(p.pa, youth),
        wonder: isWonderkid(p.pa, youth),
        gain: seasonGain(p),
        watched: watch.has(p.id),
      }))
      .sort((a, b) => b.stars - a.stars || b.player.ca - a.player.ca)
    return { players, name: w.def(me).name }
  },
  null as null | {
    players: { player: Player; stars: number; wonder: boolean; gain: number; watched: boolean }[]
    name: string
  }
)

const list = computed(() =>
  (data.value?.players ?? []).filter((r) =>
    filter.value === "watched" ? r.watched : filter.value === "uncapped" ? !r.player.caps : true
  )
)

interface Standout {
  player: Player
  comp: string
  apps: number
  goals: number
  best: boolean
  watched: boolean
}

/**
 * The user's youngsters who shone at a youth tournament in the last year (or are
 * shining at one now): the ones to think of calling up.
 */
const standouts = world.derive((w) => {
  const me = w.state.career.nationId
  if (!me) return []
  const since = addDays(w.state.date, -365)
  const watch = new Set(w.state.career.watchlist ?? [])
  const out = new Map<string, Standout>()
  for (const y of w.state.youth?.tournaments ?? []) {
    if (y.status === "upcoming" || y.end < since) continue
    const rows: { id: string; apps: number; goals: number; best?: boolean }[] =
      y.status === "done"
        ? (y.stars ?? []).filter((s) => s.nation === me)
        : Object.entries(y.tally ?? {})
            .filter(([id]) => y.squads?.[me]?.includes(id))
            .map(([id, [apps, goals]]) => ({ id, apps, goals, best: false }))
            .sort((a, b) => b.goals - a.goals || b.apps - a.apps)
            .slice(0, 3)
    for (const r of rows) {
      const p = w.state.players[r.id]
      if (!p || p.nationId !== me || out.has(p.id)) continue
      out.set(p.id, {
        player: p,
        comp: compName(y, "short"),
        apps: r.apps,
        goals: r.goals,
        best: !!r.best,
        watched: watch.has(p.id),
      })
    }
  }
  return [...out.values()].sort((a, b) => b.goals - a.goals || b.player.ca - a.player.ca)
}, [] as Standout[])

/** A senior call-up is waiting: a standout can be brought straight into it. */
const callupDue = world.derive((w) => w.state.pendingCallup?.kind === "callup", false)
const senior = world.derive(
  (w) => new Set(w.state.career.nationId ? w.state.nations[w.state.career.nationId].squad : []),
  new Set<string>()
)

function callUp(p: Player) {
  router.push({ path: "/squad/callup", query: { add: p.id } })
}

/** How much of this season's international-minutes boost a player has banked. */
const boost = (p: Player) => Math.min(1, (p.intlMin ?? 0) / INTL_MINUTES_FULL)
</script>

<template>
  <PageShell
    back
    :title="t('squad.prospectsPage.title')"
    :subtitle="data ? t('squad.prospectsPage.subtitle', { n: data.players.length }) : ''"
  >
    <p class="intro">{{ t("squad.prospectsPage.intro") }}</p>
    <AppCard v-if="world.me" padding="md">
      <AcademyCard :nation-id="world.me" />
    </AppCard>
    <template v-if="standouts.length">
      <AppSectionHeader :title="t('youth.standoutsTitle')" />
      <p class="intro">{{ t("youth.standoutsHint") }}</p>
      <div class="list">
        <div v-for="r in standouts" :key="r.player.id" class="item">
          <PlayerRow :player="r.player">
            <template #extra>
              <span class="meta meta--wrap">
                <AppChip v-if="r.best" size="xs" variant="gold">{{ t("youth.best") }}</AppChip>
                {{ r.comp }} · {{ t("u21.apps", { caps: r.apps, goals: r.goals }) }}
              </span>
            </template>
          </PlayerRow>
          <AppButton
            v-if="callupDue && !senior.has(r.player.id)"
            variant="tonal"
            size="sm"
            class="callup"
            :aria-label="t('u21.callUp')"
            @click="callUp(r.player)"
          >
            <UserPlus :size="16" />
          </AppButton>
          <button
            class="watch"
            :class="{ on: r.watched }"
            :aria-label="
              r.watched ? t('squad.prospectsPage.stopWatching') : t('squad.prospectsPage.watch')
            "
            @click="world.toggleWatch(r.player.id)"
          >
            <Eye v-if="r.watched" :size="18" />
            <EyeOff v-else :size="18" />
          </button>
        </div>
      </div>
    </template>
    <AppSubTabBar
      :model-value="filter"
      :options="[
        { value: 'all', label: t('squad.prospectsPage.all') },
        { value: 'watched', label: t('squad.prospectsPage.watchlist') },
        { value: 'uncapped', label: t('squad.prospectsPage.uncapped') },
      ]"
      size="sm"
      @update:model-value="(v) => (filter = v as typeof filter)"
    />
    <AppEmptyState
      v-if="!list.length"
      :icon="Sprout"
      :title="
        filter === 'watched'
          ? t('squad.prospectsPage.noWatch')
          : t('squad.prospectsPage.noProspects')
      "
      :description="filter === 'watched' ? t('squad.prospectsPage.watchHint') : ''"
    />
    <div v-else class="list">
      <div v-for="r in list" :key="r.player.id" class="item">
        <PlayerRow :player="r.player">
          <template #trailing>
            <div class="scout">
              <AppStarRating :value="r.stars" :size="12" />
              <span class="meta">
                <strong v-if="r.wonder" class="wonder">
                  {{ t("squad.prospectsPage.wonderkid") }}
                </strong>
                <span v-if="r.gain" :class="r.gain > 0 ? 'up' : 'down'">
                  {{ r.gain > 0 ? "▲" : "▼" }}{{ Math.abs(r.gain) }}
                </span>
                {{ Math.round(r.player.ca) }}
              </span>
            </div>
          </template>
        </PlayerRow>
        <div class="boost" :title="t('squad.prospectsPage.boost', { n: r.player.intlMin ?? 0 })">
          <span :style="{ width: `${boost(r.player) * 100}%` }"></span>
        </div>
        <button
          class="watch"
          :class="{ on: r.watched }"
          :aria-label="
            r.watched ? t('squad.prospectsPage.stopWatching') : t('squad.prospectsPage.watch')
          "
          @click="world.toggleWatch(r.player.id)"
        >
          <Eye v-if="r.watched" :size="18" />
          <EyeOff v-else :size="18" />
        </button>
      </div>
    </div>
  </PageShell>
</template>

<style scoped>
.intro {
  margin: 0;
  font-size: var(--fs-sm);
  color: var(--text-muted);
}

.list {
  border-radius: var(--radius);
  background: var(--surface);
  overflow: hidden;
}

.item {
  position: relative;
  display: flex;
  align-items: center;
}

.item :deep(.prow) {
  flex: 1;
  min-width: 0;
}

.scout {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
}

.meta {
  display: inline-flex;
  gap: var(--sp-1);
  font-size: var(--fs-xs);
  font-weight: 700;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
}

.wonder {
  color: var(--gold-text);
}

.meta--wrap {
  flex-wrap: wrap;
  align-items: center;
}

.callup {
  flex-shrink: 0;
}

.up {
  color: var(--success);
}

.down {
  color: var(--danger);
}

.boost {
  position: absolute;
  inset-inline: var(--sp-3) 56px;
  bottom: 0;
  height: 2px;
  background: transparent;
}

.boost span {
  display: block;
  height: 100%;
  background: var(--accent);
}

.watch {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 52px;
  flex-shrink: 0;
  border: none;
  border-bottom: 1px solid var(--border-light);
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;
}

.watch.on {
  color: var(--accent);
}
</style>
