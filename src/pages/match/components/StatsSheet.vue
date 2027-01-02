<script setup lang="ts">
import { computed, ref } from "vue"
import { useI18n } from "vue-i18n"
import { AppSheet, AppSubTabBar, AppStatPill } from "@/shared/ui"
import PitchView from "@/features/squad/components/PitchView.vue"
import type { Player } from "@/domain/core/types"
import type { LiveSide } from "@/domain/match/engine"
import type { LaneShares } from "@/domain/match/lanes"
import type { Kit } from "@/features/kits/utils/kits"
import type { TeamStats } from "@/domain/match/types"
import { matchRatingTone } from "@/features/players/utils/format"
import StatsPanel from "@/features/match/components/StatsPanel.vue"

const props = defineProps<{
  home: TeamStats
  away: TeamStats
  lanes: LaneShares
  kits: [Kit, Kit]
  /** The user's side: its eleven and their stamina. */
  side: LiveSide
  slots: (string | null)[]
  player: (id: string) => Player | undefined
  name: (id: string) => string
  /** Live rating of every player who has appeared, by id. */
  ratings: Record<string, number>
  /** Everyone who has appeared for each side, for the ratings table. */
  appeared: { home: string[]; away: string[] }
  teams: [string, string]
}>()

const emit = defineEmits<{ close: [] }>()

const { t } = useI18n()

const tab = ref("stats")

/** Each side's players, best rated first. */
const table = computed(() =>
  (["home", "away"] as const).map((s, i) => ({
    team: props.teams[i],
    rows: [...props.appeared[s]].sort((a, b) => (props.ratings[b] ?? 0) - (props.ratings[a] ?? 0)),
  }))
)
/** The best rated player on the pitch so far. */
const top = computed(() => {
  let best = ""
  for (const [id, r] of Object.entries(props.ratings))
    if (!best || r > props.ratings[best]) best = id
  return best
})
</script>

<template>
  <AppSheet
    :title="t('match.centre.title')"
    max-height-mobile="85dvh"
    max-height="85dvh"
    @close="emit('close')"
  >
    <div class="body">
      <AppSubTabBar
        :model-value="tab"
        :options="[
          { value: 'stats', label: t('match.centre.stats') },
          { value: 'ratings', label: t('match.live.ratings') },
          { value: 'team', label: t('match.centre.myTeam') },
        ]"
        @update:model-value="(v) => (tab = v)"
      />
      <StatsPanel v-if="tab === 'stats'" :home="home" :away="away" :lanes="lanes" :kits="kits" />
      <div v-else-if="tab === 'ratings'" class="ratings">
        <section v-for="col in table" :key="col.team">
          <h3 class="zones">{{ col.team }}</h3>
          <ul class="rated">
            <li v-for="id in col.rows" :key="id">
              <span class="name">{{ name(id) }}</span>
              <span v-if="id === top" class="star">{{ t("match.live.top") }}</span>
              <AppStatPill :value="ratings[id]?.toFixed(1)" :tone="matchRatingTone(ratings[id])" />
            </li>
          </ul>
        </section>
      </div>
      <div v-else class="team-panel">
        <PitchView
          :formation="side.tactics.formation"
          :slots="slots"
          :player="player"
          :ratings="ratings"
        />
        <ul class="stamina">
          <li v-for="p in side.pitch" :key="p.id">
            <span class="role">{{ p.slot }}</span>
            <span class="name">{{ name(p.id) }}</span>
            <span class="bar"><span :style="{ width: `${p.stamina}%` }"></span></span>
            <AppStatPill
              :value="ratings[p.id]?.toFixed(1)"
              :tone="matchRatingTone(ratings[p.id])"
            />
          </li>
        </ul>
      </div>
    </div>
  </AppSheet>
</template>

<style scoped>
/* The sheet is a flex column: the body takes what is left and scrolls inside it. */
.body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: var(--sp-3) var(--sp-3) calc(var(--sp-3) + var(--safe-bottom));
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
}

.ratings {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
}

.zones {
  margin: 0 0 var(--sp-1);
  font-size: var(--fs-xs);
  font-weight: 700;
  color: var(--text-muted);
}

.rated {
  margin: 0;
  padding: 0;
  list-style: none;
}

.rated li {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  min-height: 34px;
  border-bottom: 1px solid var(--border-light);
  font-size: var(--fs-sm);
}

.star {
  font-size: var(--fs-xs);
  font-weight: 700;
  color: var(--accent);
}

.team-panel {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
}

.stamina {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--sp-1-5);
}

.stamina li {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  font-size: var(--fs-sm);
}

.role {
  width: 28px;
  font-weight: 800;
  color: var(--text-muted);
  font-size: var(--fs-xs);
}

.name {
  flex: 1;
}

.bar {
  width: 90px;
  height: 6px;
  background: var(--border-light);
  overflow: hidden;
  border-radius: 2px;
}

.bar span {
  display: block;
  height: 100%;
  background: var(--success);
}
</style>
