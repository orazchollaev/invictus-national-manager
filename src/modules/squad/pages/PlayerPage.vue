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
import { AppCard, AppChip, AppEmptyState, AppSectionHeader } from "@/components/ui"
import { badgesOf } from "@/engine/players/style"
import { relationsOf, signed } from "@/modules/squad/utils/chemistry"
import { PageShell, ProfileHero, StatTiles } from "@/modules/core/components"
import { NationFlag } from "@/modules/nations/components/badge"
import { PersonFace } from "@/modules/core/components/face"
import { AskMinutes } from "@/modules/clubs/components/club"
import { PlayerTalkCard } from "@/modules/squad/components/talk"
import { scoutNarrowing } from "@/engine/career/staff"
import { canSwitchTo } from "@/engine/players/heritage"
import { AttributesCard } from "@/modules/squad/components/attributes"
import { IntlCareerCard, MatchLogCard, SeasonsCard } from "@/modules/squad/components/career"
import { useWorldStore } from "@/modules/world/store"
import { formatDate } from "@/i18n/dates"
import { nationName } from "@/i18n/text"
import {
  abilityTone,
  age,
  describeTrait,
  formLabel,
  potentialRange,
} from "@/modules/core/utils/format"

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
  <PageShell
    v-if="p"
    :title="`${p.first} ${p.last}`"
    :subtitle="
      t('squad.player.subtitle', {
        pos: p.pos,
        alt: p.alt.length ? ` (${p.alt.join(', ')})` : '',
        age: age(p, world.date),
      })
    "
    back
  >
    <ProfileHero>
      <template #face><PersonFace :player="p" :size="72" /></template>
      <NationFlag :id="p.nationId" :size="22" name link />
      <div class="chips">
        <AppChip variant="accent" size="sm">{{ p.pos }}</AppChip>
        <AppChip v-if="injured" variant="danger" size="sm">{{ t("squad.player.fitness") }}</AppChip>
        <AppChip v-if="p.banned" variant="danger" size="sm">
          {{ t("squad.player.suspended") }}
        </AppChip>
        <AppChip v-else-if="world.world?.oneFromBan(p)" variant="warning" size="sm">
          {{ t("squad.callup.oneBooking") }}
        </AppChip>
        <!-- A dual national not yet tied: a competitive cap keeps him; none, and he may go. -->
        <AppChip v-if="otherNation" variant="warning" size="sm">
          {{ t("heritage.dual", { nation: nationName(otherNation) }) }}
        </AppChip>
      </div>
      <RouterLink v-if="club" :to="`/club/${club.id}`" class="club-link">
        {{ club.name }}
      </RouterLink>
      <span v-else class="muted">—</span>
    </ProfileHero>

    <StatTiles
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
      <dl class="facts">
        <dt>{{ t("squad.player.club") }}</dt>
        <dd>
          <RouterLink v-if="club" :to="`/club/${club.id}`" class="club-link">
            {{ club.name }}
          </RouterLink>
          <template v-else>—</template>
          <span class="muted">{{ t("squad.player.level", { n: club?.tier ?? "?" }) }}</span>
        </dd>
        <dt>{{ t("squad.player.role") }}</dt>
        <dd class="cap">{{ p.role }}</dd>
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
      <dl class="facts">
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
  </PageShell>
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

.facts {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: var(--sp-2) var(--sp-4);
  margin: 0;
}

.facts dt {
  color: var(--text-muted);
  font-size: var(--fs-sm);
}

.facts dd {
  margin: 0;
  font-weight: 600;
}

.cap {
  text-transform: capitalize;
}

.bad {
  color: var(--danger);
}

.muted {
  color: var(--text-muted);
  font-weight: 400;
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
