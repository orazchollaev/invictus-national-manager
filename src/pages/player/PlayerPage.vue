<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue"
import { useI18n } from "vue-i18n"
import { useRoute } from "vue-router"
import {
  Chart,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Filler,
} from "chart.js"
import {
  AppCard,
  AppChip,
  AppEmptyState,
  AppSectionHeader,
  AppPageShell,
  AppStatTiles,
} from "@/shared/ui"
import { badgesOf } from "@/domain/players/style"
import { relationsOf, signed } from "@/features/squad/utils/chemistry"
import KitBack from "@/features/kits/components/KitBack.vue"
import { useSquadNumbers } from "@/features/kits/composables/useSquadNumbers"
import { kitOf } from "@/features/kits/utils/kits"
import { backName } from "@/features/kits/utils/lettering"
import NationFlag from "@/features/nations/components/NationFlag.vue"
import PersonFace from "@/features/players/components/PersonFace.vue"
import AskMinutes from "@/pages/player/components/AskMinutes.vue"
import PlayerTalkCard from "@/pages/player/components/PlayerTalkCard.vue"
import { scoutNarrowing } from "@/domain/career/staff"
import { canSwitchTo } from "@/domain/players/heritage"
import AttributesCard from "@/pages/player/components/AttributesCard.vue"
import IntlCareerCard from "@/pages/player/components/IntlCareerCard.vue"
import MatchLogCard from "@/pages/player/components/MatchLogCard.vue"
import SeasonsCard from "@/pages/player/components/SeasonsCard.vue"
import { useWorldStore } from "@/data/world/store"
import { formatDate } from "@/shared/i18n/dates"
import { nationName } from "@/shared/i18n/text"
import {
  abilityTone,
  age,
  describeTrait,
  formLabel,
  potentialRange,
} from "@/features/players/utils/format"

Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Filler)

const { t } = useI18n()
const route = useRoute()
const world = useWorldStore()
const id = computed(() => String(route.params.id))
const p = world.derive((w) => w.state.players[id.value] ?? null, null)
const club = computed(() => (p.value ? world.world?.clubs.get(p.value.clubId) : undefined))
/** The other nation he could still choose, while no competitive match ties him. */
const otherNation = computed(() => {
  const pl = p.value
  const to = pl?.eligible?.[0]
  return pl && to && canSwitchTo(pl, to) ? to : null
})

// His own players get the scout's sharper eye.
const scout = world.derive((w) => scoutNarrowing(w), 0)
const potential = computed(() =>
  p.value
    ? potentialRange(p.value, world.date, p.value.nationId === world.me ? scout.value : 0)
    : [0, 0]
)
const numbers = useSquadNumbers(() => p.value?.nationId)
const oneFromBan = world.derive((w) => !!p.value && w.oneFromBan(p.value), false)
const injured = computed(() => !!p.value?.injury && p.value.injury.until > world.date)

const badges = computed(() => (p.value ? badgesOf(p.value, world.date) : []))

/** His bonds with the rest of his nation's players. */
const relations = computed(() =>
  p.value && world.world ? relationsOf(p.value, world.world.pool(p.value.nationId)) : []
)

const traits = computed(() => {
  if (!p.value) return []
  const pers = p.value.pers
  return [
    [t("squad.player.traits.professionalism"), pers.professionalism],
    [t("squad.player.traits.ambition"), pers.ambition],
    [t("squad.player.traits.temperament"), pers.temperament],
    [t("squad.player.traits.consistency"), pers.consistency],
    [t("squad.player.traits.bigMatches"), pers.bigMatch],
    [t("squad.player.traits.injuryResistance"), 21 - pers.injuryProne],
  ] as [string, number][]
})

const canvas = ref<HTMLCanvasElement | null>(null)
let chart: Chart | null = null

function draw() {
  if (!canvas.value || !p.value) return
  const points = [
    ...p.value.history.map((h) => [String(h.season).slice(2), h.ca] as const),
    [t("squad.player.now"), p.value.ca] as const,
  ]
  const styles = getComputedStyle(document.documentElement)
  const accent = styles.getPropertyValue("--accent").trim() || "teal"
  const muted = styles.getPropertyValue("--text-muted").trim() || "gray"
  chart?.destroy()
  chart = new Chart(canvas.value, {
    type: "line",
    data: {
      labels: points.map((x) => x[0]),
      datasets: [
        {
          data: points.map((x) => x[1]),
          borderColor: accent,
          backgroundColor: "transparent",
          tension: 0.3,
          pointRadius: 3,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { suggestedMin: 30, suggestedMax: 95, ticks: { color: muted } },
        x: { ticks: { color: muted } },
      },
    },
  })
}

onMounted(draw)
watch(p, draw)
onBeforeUnmount(() => chart?.destroy())
</script>

<template>
  <AppPageShell v-if="p">
    <template #hero>
      <KitBack :kit="kitOf(p.nationId)" :name="backName(p)" :big="numbers.get(p.id) ?? p.pos">
        <strong>{{ p.first }} {{ p.last }}</strong>
        <span>
          {{
            t("squad.player.subtitle", {
              pos: p.pos,
              alt: p.alt.length ? ` (${p.alt.join(", ")})` : "",
              age: age(p, world.date),
            })
          }}
        </span>
        <NationFlag :id="p.nationId" :size="20" name link />
        <RouterLink v-if="club" :to="`/club/${club.id}`">{{ club.name }}</RouterLink>
        <template #face><PersonFace :player="p" :size="88" /></template>
      </KitBack>
    </template>
    <div v-if="injured || p.banned || oneFromBan || otherNation" class="slab chips">
      <AppChip v-if="injured" variant="danger" size="sm">{{ t("squad.status.injured") }}</AppChip>
      <AppChip v-if="p.banned" variant="danger" size="sm">
        {{ t("squad.player.suspended") }}
      </AppChip>
      <AppChip v-else-if="oneFromBan" variant="warning" size="sm">
        {{ t("squad.callup.oneBooking") }}
      </AppChip>
      <!-- A dual national not yet tied: a competitive cap keeps him; none, and he may go. -->
      <AppChip v-if="otherNation" variant="warning" size="sm">
        {{ t("heritage.dual", { nation: nationName(otherNation) }) }}
      </AppChip>
    </div>
    <AppStatTiles
      :items="[
        { label: t('squad.player.ability'), value: Math.round(p.ca), tone: abilityTone(p.ca) },
        { label: t('squad.player.potential'), value: `${potential[0]}–${potential[1]}` },
        { label: t('squad.player.capsGoals'), value: `${p.caps} / ${p.goals}` },
      ]"
    />

    <AppCard v-if="badges.length" padding="md">
      <ul class="badges">
        <li v-for="b in badges" :key="b.id">
          <AppChip variant="accent" size="sm">{{ $tx(b.label) }}</AppChip>
          <span class="badge-text">{{ $tx(b.text) }}</span>
        </li>
      </ul>
    </AppCard>

    <IntlCareerCard :player="p" />

    <MatchLogCard :player-id="p.id" />

    <AttributesCard :player="p" />

    <AppCard padding="md">
      <AppSectionHeader :title="t('squad.player.relationships')" />
      <ul v-if="relations.length" class="rels">
        <li v-for="r in relations" :key="r.player.id" class="rel" :class="`rel--${r.kind}`">
          <span class="rel-points">{{ signed(r.points) }}</span>
          <PersonFace :player="r.player" :size="28" head />
          <RouterLink :to="`/player/${r.player.id}`" class="rel-name">
            {{ r.player.first }} {{ r.player.last }}
          </RouterLink>
          <span class="rel-kind">{{ t(`bond.${r.kind}`) }}</span>
        </li>
      </ul>
      <p v-else class="style-blurb">{{ t("squad.player.noRelations") }}</p>
    </AppCard>

    <AppCard padding="md">
      <AppSectionHeader :title="t('squad.player.clubCondition')" />
      <dl class="fact-list">
        <dt>{{ t("squad.player.club") }}</dt>
        <dd>
          <RouterLink v-if="club" :to="`/club/${club.id}`" class="club-link">
            {{ club.name }}
          </RouterLink>
          <template v-else>—</template>
          <span class="muted level">{{ t("squad.player.level", { n: club?.tier ?? "?" }) }}</span>
        </dd>
        <dt>{{ t("squad.player.role") }}</dt>
        <dd>{{ t(`squad.player.roles.${p.role}`) }}</dd>
        <dt>{{ t("squad.player.form") }}</dt>
        <dd>{{ formLabel(p.form) }}</dd>
        <dt>{{ t("squad.player.sharpness") }}</dt>
        <dd>{{ p.sharp }}%</dd>
        <dt>{{ t("squad.player.morale") }}</dt>
        <dd>{{ p.morale }}%</dd>
        <dt>{{ t("squad.player.fitness") }}</dt>
        <dd :class="{ bad: injured }">
          {{
            injured
              ? t("squad.player.backOn", {
                  label: $tx(p.injury!.label),
                  date: formatDate(p.injury!.until),
                })
              : t("squad.player.fit")
          }}
        </dd>
        <template v-if="p.banned">
          <dt>{{ t("squad.player.suspended") }}</dt>
          <dd class="bad">{{ t("squad.player.suspendedLine", { n: p.banned }) }}</dd>
        </template>
        <template v-if="p.intlRetired">
          <dt>{{ t("squad.player.international") }}</dt>
          <dd class="bad">{{ t("squad.player.retired") }}</dd>
        </template>
        <dt>{{ t("squad.player.foot") }}</dt>
        <dd>
          {{
            p.foot === "L"
              ? t("squad.player.left")
              : p.foot === "B"
                ? t("squad.player.both")
                : t("squad.player.right")
          }}
        </dd>
      </dl>
    </AppCard>

    <PlayerTalkCard v-if="p.nationId === world.me" :player="p" />

    <AskMinutes v-if="club && p.nationId === world.me" :player="p" />

    <AppCard padding="md">
      <AppSectionHeader :title="t('squad.player.character')" />
      <dl class="fact-list">
        <template v-for="[label, v] in traits" :key="label">
          <dt>{{ label }}</dt>
          <dd>{{ describeTrait(v) }}</dd>
        </template>
      </dl>
    </AppCard>

    <AppCard padding="md">
      <AppSectionHeader :title="t('squad.player.development')" />
      <div class="chart" dir="ltr"><canvas ref="canvas"></canvas></div>
    </AppCard>

    <SeasonsCard :player="p" />
  </AppPageShell>
  <AppEmptyState
    v-else
    :title="t('squad.player.notFound')"
    :description="t('squad.player.notFoundHint')"
  />
</template>

<style scoped>
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sp-1);
}

.style-blurb {
  margin: var(--sp-1) 0 0;
  font-size: var(--fs-sm);
  color: var(--text-muted);
}

.rels {
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
  margin: 0;
  padding: 0;
  list-style: none;
}

.rel {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
}

.rel-points {
  min-width: 34px;
  font-weight: 700;
  color: var(--success);
}

.rel--feud .rel-points {
  color: var(--danger);
}

.rel-name {
  flex: 1;
  color: var(--text);
  text-decoration: none;
}

.rel-kind {
  font-size: var(--fs-xs);
  color: var(--text-muted);
}

.badges {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
  margin: var(--sp-3) 0 0;
  padding: 0;
  list-style: none;
}

.badge-text {
  display: block;
  margin-top: 2px;
  font-size: var(--fs-xs);
  color: var(--text-muted);
}

.bad {
  color: var(--danger);
}

.muted {
  color: var(--text-muted);
  font-weight: 400;
}

.level {
  margin-inline-start: var(--sp-1);
}

.club-link {
  color: var(--accent);
  text-decoration: none;
}

.chart {
  position: relative;
  height: 180px;
}
</style>
