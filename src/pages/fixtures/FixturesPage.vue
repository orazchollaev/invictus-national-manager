<script setup lang="ts">
import { computed, ref } from "vue"
import { useI18n } from "vue-i18n"
import {
  AppEmptyState,
  AppSectionHeader,
  AppTab,
  AppTabs,
  AppPageShell,
  AppStatPill,
} from "@/shared/ui"
import NationFlag from "@/features/nations/components/NationFlag.vue"
import { useWorldStore } from "@/data/world/store"
import { formatShort, monthName } from "@/shared/i18n/dates"
import { compName } from "@/shared/i18n/text"
import type { Fixture } from "@/domain/competition/types"

const { t } = useI18n()
const world = useWorldStore()

const tab = ref<"upcoming" | "results">("upcoming")

const fixtures = world.derive(
  (w) => (w.state.career.nationId ? w.fixturesOf(w.state.career.nationId) : []),
  [] as Fixture[]
)
const upcoming = computed(() => fixtures.value.filter((f) => !f.result))
const played = computed(() => fixtures.value.filter((f) => f.result).reverse())
const shown = computed(() => (tab.value === "upcoming" ? upcoming.value : played.value))

/** Fixtures grouped month by month, in the order the tab shows them. */
const months = computed(() => {
  const map = new Map<string, Fixture[]>()
  for (const f of shown.value) {
    const key = f.date.slice(0, 7)
    if (!map.has(key)) map.set(key, [])
    map.get(key)!.push(f)
  }
  return [...map.entries()].map(([key, list]) => ({
    key,
    label: `${monthName(Number(key.slice(5)))} ${key.slice(0, 4)}`,
    list,
  }))
})

function comp(f: Fixture): string {
  if (f.compId === "friendly") return t("competitions.fixture.friendly")
  const inst = world.world?.state.competitions[f.compId]
  return inst ? compName(inst) : ""
}

const TONES = { w: "var(--success)", d: "var(--text-muted)", l: "var(--danger)" } as const

/** How the user's side fared in a played match: won, drawn or lost. */
function outcome(f: Fixture): keyof typeof TONES | null {
  const r = f.result
  if (!r || !world.me) return null
  const home = f.home === world.me
  let mine = home ? r.h : r.a
  let theirs = home ? r.a : r.h
  if (mine === theirs && r.pens) {
    mine = r.pens[home ? 0 : 1]
    theirs = r.pens[home ? 1 : 0]
  }
  return mine > theirs ? "w" : mine < theirs ? "l" : "d"
}

const link = (f: Fixture) => (f.result ? `/report/${f.id}` : `/match/${f.id}`)
</script>

<template>
  <AppPageShell :title="t('nav.fixtures')">
    <AppTabs v-model="tab">
      <AppTab value="upcoming">{{ t("nation.upcoming") }} · {{ upcoming.length }}</AppTab>
      <AppTab value="results">{{ t("nation.results") }} · {{ played.length }}</AppTab>
    </AppTabs>

    <template v-for="m in months" :key="m.key">
      <AppSectionHeader :title="m.label" />
      <div class="group-list">
        <RouterLink v-for="f in m.list" :key="f.id" :to="link(f)" class="match">
          <span class="teams">
            <span class="meta">{{ formatShort(f.date) }} · {{ comp(f) }}</span>
            <span class="team" :class="{ 'team--me': f.home === world.me }">
              <NationFlag :id="f.home" :size="22" name="short" />
              <b v-if="f.result" class="goals">{{ f.result.h }}</b>
            </span>
            <span class="team" :class="{ 'team--me': f.away === world.me }">
              <NationFlag :id="f.away" :size="22" name="short" />
              <b v-if="f.result" class="goals">{{ f.result.a }}</b>
            </span>
          </span>
          <span v-if="outcome(f)" class="result">
            <AppStatPill
              :value="t(`competitions.table.${outcome(f)}`)"
              :tone="TONES[outcome(f)!]"
            />
            <small v-if="f.result?.pens" class="pens">{{ t("competitions.fixture.pens") }}</small>
          </span>
        </RouterLink>
      </div>
    </template>

    <AppEmptyState v-if="!months.length" :title="t('nation.noFixtures')" />
  </AppPageShell>
</template>

<style scoped>
.match {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  padding: var(--sp-3) var(--sp-4);
  border-bottom: 1px solid var(--border-light);
  color: var(--text);
  text-decoration: none;
}

.match:active {
  background: var(--bg-hover);
}

.teams {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
}

.team {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-2);
  font-size: var(--fs-base);
}

.team--me {
  font-weight: 700;
}

.goals {
  font-size: var(--fs-md);
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.meta {
  font-size: var(--fs-xs);
  color: var(--text-muted);
}

.result {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.pens {
  color: var(--text-muted);
  font-size: var(--fs-xs);
}
</style>
