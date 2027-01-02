<script setup lang="ts">
import { computed } from "vue"
import { useRouter } from "vue-router"
import { useI18n } from "vue-i18n"
import { ClipboardList } from "@lucide/vue"
import { AppButton, AppChip } from "@/shared/ui"
import KitDuel from "@/features/kits/components/KitDuel.vue"
import { useWorldStore } from "@/data/world/store"
import { daysBetween } from "@/domain/calendar/dates"
import { formatShort } from "@/shared/i18n/dates"
import type { Fixture } from "@/domain/competition/types"

import { rivalry } from "@/domain/world/rivals"

const { t } = useI18n()
const router = useRouter()
const world = useWorldStore()

const next = world.derive<Fixture | null>((w) => {
  const id = w.state.career.nationId
  if (!id) return null
  // A competition whose draw has not been watched yet stays hidden.
  const hidden = w.state.pendingDraw?.compId
  return w.fixturesOf(id, w.state.date).find((f) => !f.result && f.compId !== hidden) ?? null
}, null)

const meta = world.derive((w) => {
  const f = next.value
  if (!f) return null
  const inst0 = w.state.competitions[f.compId]
  const compInst =
    f.compId !== "friendly" && inst0 ? { defId: inst0.defId, year: inst0.year } : null
  const me = w.state.career.nationId
  const venue = !f.atHome
    ? t("core.nextMatch.neutral")
    : f.home === me
      ? t("core.nextMatch.home")
      : t("core.nextMatch.away")
  // Hosted tournaments are played in the grounds of the host given the match.
  const ground = w.groundOf(f)
  return {
    compInst,
    homeRank: w.fifaRank(f.home),
    awayRank: w.fifaRank(f.away),
    venue,
    ground: ground ? `${ground.name}, ${ground.city}` : "",
    derby: rivalry(f.home, f.away),
  }
}, null)

const countdown = computed(() => {
  if (!next.value || !world.date) return ""
  const d = daysBetween(world.date, next.value.date)
  return d <= 0
    ? t("core.nextMatch.today")
    : d === 1
      ? t("core.nextMatch.tomorrow")
      : t("core.nextMatch.inDays", { n: d })
})
</script>

<template>
  <section v-if="!next || !meta" class="next">
    <div class="next-head">
      <h2 class="title">{{ t("core.nextMatch.eyebrow") }}</h2>
    </div>
    <p class="none">{{ t("core.nextMatch.none") }}</p>
    <div v-if="world.me" class="foot foot--end">
      <AppButton variant="tonal" @click="router.push('/squad/tactics')">
        <ClipboardList :size="16" />
        {{ t("core.nextMatch.teamTactics") }}
      </AppButton>
    </div>
  </section>
  <section v-else class="next">
    <div class="next-head">
      <h2 class="title">{{ t("core.nextMatch.eyebrow") }}</h2>
      <span class="head-right">
        <AppChip v-if="meta.derby" variant="danger">{{ t("core.nextMatch.derby") }}</AppChip>
      </span>
    </div>
    <div class="comp">
      {{ meta.compInst ? $comp(meta.compInst) : t("core.nextMatch.friendly") }}
    </div>
    <div class="label">{{ $tx(next.label) }}</div>

    <RouterLink :to="`/match/${next.id}`" class="teams">
      <KitDuel
        :home="next.home"
        :away="next.away"
        :home-rank="meta.homeRank"
        :away-rank="meta.awayRank"
      >
        <span class="num day">{{ formatShort(next.date) }}</span>
        <span class="countdown">{{ countdown }}</span>
      </KitDuel>
    </RouterLink>

    <div class="foot">
      <span class="venue">
        {{ meta.venue }}
        <small v-if="meta.ground" class="ground">{{ meta.ground }}</small>
      </span>
      <AppButton variant="tonal" @click="router.push('/squad/tactics')">
        <ClipboardList :size="16" />
        {{ t("core.nextMatch.teamTactics") }}
      </AppButton>
    </div>
  </section>
</template>

<style scoped>
.next {
  margin-inline: calc(-1 * var(--bleed));
  padding: var(--sp-4);
  background: var(--surface);
}

.next-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.title {
  font-size: 18px;
  line-height: 1.25;
}

.comp,
.label {
  color: var(--text-muted);
  font-size: var(--fs-sm);
}

.teams {
  display: block;
  margin: var(--sp-3) 0;
}

.teams:hover {
  text-decoration: none;
}

.day {
  display: block;
  font-size: 30px;
  line-height: 1;
}

.countdown {
  color: var(--text-muted);
  font-size: var(--fs-sm);
}

.foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-2);
}

.foot--end {
  justify-content: flex-end;
}

.none {
  margin: var(--sp-4) 0;
  text-align: center;
  color: var(--text-muted);
}

.venue {
  display: flex;
  flex-direction: column;
  min-width: 0;
  color: var(--text-muted);
  font-size: var(--fs-sm);
  line-height: 1.3;
}
</style>
