<script setup lang="ts">
import { formatSigned } from "@/shared/i18n/numbers"
import { computed } from "vue"
import { useI18n } from "vue-i18n"
import type { Standing } from "@/domain/competition/types"
import { House } from "@lucide/vue"
import NationFlag from "@/features/nations/components/NationFlag.vue"
import { useWorldStore } from "@/data/world/store"
import { ZONE_INFO, type Zone } from "@/features/competitions/utils/zones"
import type { Outlook } from "@/features/competitions/utils/outlook"

const props = defineProps<{
  rows: Standing[]
  title: string
  /** What each position leads to (qualify, play-off, relegation…). */
  zones?: (Zone | null)[]
  /** Who is already through or out, per position. */
  outlook?: Outlook[]
  /** A line drawn under this many rows: the cut of a best-placed ranking. */
  cut?: number
  /** The finals' hosts, marked in the table (also in their qualifying groups). */
  hosts?: string[]
}>()

const { t } = useI18n()
const world = useWorldStore()

const legend = computed(() => {
  const seen = new Set<Zone>()
  for (const z of props.zones ?? []) if (z) seen.add(z)
  return [...seen].map((z) => ({ zone: z, ...ZONE_INFO[z] }))
})

const hostHere = computed(() => props.rows.some((r) => props.hosts?.includes(r.team)))

const tone = (i: number) => {
  const z = props.zones?.[i]
  return z ? ZONE_INFO[z].tone : "transparent"
}
</script>

<template>
  <div class="table">
    <div class="table-title">{{ title }}</div>
    <div class="row head">
      <span class="pos">#</span>
      <span class="team">{{ t("competitions.table.team") }}</span>
      <span>{{ t("competitions.table.p") }}</span>
      <span>{{ t("competitions.table.w") }}</span>
      <span>{{ t("competitions.table.d") }}</span>
      <span>{{ t("competitions.table.l") }}</span>
      <span class="gd">{{ t("competitions.table.gd") }}</span>
      <span class="pts">{{ t("competitions.table.pts") }}</span>
    </div>
    <RouterLink
      v-for="(r, i) in rows"
      :key="r.team"
      :to="r.team.startsWith('?') ? '' : `/nation/${r.team}`"
      class="row"
      :class="{ mine: r.team === world.me, cut: cut === i + 1 }"
      :style="{ '--zone': tone(i) }"
    >
      <span class="pos">{{ i + 1 }}</span>
      <span class="team">
        <NationFlag :id="r.team" :size="18" name />
        <House
          v-if="hosts?.includes(r.team)"
          :size="12"
          class="mark mark--host"
          :aria-label="t('competitions.table.host')"
        />
        <span v-if="outlook?.[i] === 'qualified'" class="mark mark--in">
          {{ t("competitions.table.q") }}
        </span>
        <span v-else-if="outlook?.[i] === 'eliminated'" class="mark mark--out">
          {{ t("competitions.table.e") }}
        </span>
      </span>
      <span>{{ r.p }}</span>
      <span>{{ r.w }}</span>
      <span>{{ r.d }}</span>
      <span>{{ r.l }}</span>
      <span class="gd">{{ formatSigned(r.gd) }}</span>
      <span class="pts">{{ r.pts }}</span>
    </RouterLink>
    <div v-if="legend.length || outlook?.some(Boolean) || hostHere" class="legend">
      <span v-if="hostHere" class="legend-item">
        <House :size="12" class="mark--host" />
        {{ t("competitions.table.host") }}
      </span>
      <span v-if="outlook?.includes('qualified')" class="legend-item">
        {{ t("competitions.table.through") }}
      </span>
      <span v-if="outlook?.includes('eliminated')" class="legend-item">
        {{ t("competitions.table.out") }}
      </span>
      <span v-for="l in legend" :key="l.zone" class="legend-item">
        <span class="legend-dot" :style="{ background: l.tone }"></span>
        {{ t(l.label) }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.table {
  border: 1px solid var(--border-light);
  border-radius: var(--radius-lg);
  background: var(--surface);
  overflow: hidden;
}

.table-title {
  padding: var(--sp-3) var(--sp-4);
  border-bottom: 1px solid var(--border-light);
  font-weight: 700;
  color: var(--text);
}

.row {
  display: grid;
  grid-template-columns: 18px minmax(0, 1fr) repeat(4, 20px) 30px 28px;
  align-items: center;
  gap: 3px;
  padding: var(--sp-3) var(--sp-2) var(--sp-3) calc(var(--sp-3) - 4px);
  border-bottom: 1px solid var(--border-light);
  border-inline-start: 4px solid var(--zone, transparent);
  font-size: var(--fs-sm);
  font-variant-numeric: tabular-nums;
  color: var(--text);
  text-decoration: none;
  text-align: center;
}

.row.head {
  padding-block: var(--sp-2);
  background: var(--fill-1);
  color: var(--text-muted);
  font-size: var(--fs-xs);
  font-weight: 700;
  border-inline-start-color: transparent;
}

.team {
  text-align: start;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: var(--sp-1);
}

.mark {
  flex-shrink: 0;
  font-size: var(--fs-xs);
  font-weight: 700;
}

.mark--host {
  color: var(--accent);
}

.mark--in {
  color: var(--success);
}

.mark--out {
  color: var(--danger);
}

.pos {
  color: var(--text-muted);
}

.mine {
  background: var(--accent-subtle);
  font-weight: 700;
}

.mine .pos {
  color: var(--accent);
  font-weight: 800;
}

.cut {
  border-bottom: 2px solid var(--success);
}

.pts {
  justify-self: center;
  min-width: 28px;
  padding: 1px var(--sp-1);
  border-radius: var(--radius-pill);
  background: var(--fill-1);
  font-weight: 800;
}

.row.head .pts {
  background: none;
}

.mine .pts {
  background: var(--accent);
  color: var(--surface);
}

.legend {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sp-1) var(--sp-3);
  padding: var(--sp-3) var(--sp-4);
  font-size: var(--fs-xs);
  color: var(--text-muted);
}

.legend-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.legend-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
</style>
