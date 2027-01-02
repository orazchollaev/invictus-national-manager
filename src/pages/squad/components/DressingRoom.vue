<script setup lang="ts">
/** The named squad as its dressing room: a rail for each line, a shirt for each player. */
import { computed } from "vue"
import { useI18n } from "vue-i18n"
import { Hospital, TrendingDown, TrendingUp } from "@lucide/vue"
import KitPeg from "@/features/kits/components/KitPeg.vue"
import { useSquadNumbers } from "@/features/kits/composables/useSquadNumbers"
import { kitOf } from "@/features/kits/utils/kits"
import { useWorldStore } from "@/data/world/store"
import { positionGroup } from "@/domain/players/ability"
import type { Player, PositionGroup } from "@/domain/core/types"

const props = defineProps<{ players: Player[] }>()

const { t } = useI18n()
const world = useWorldStore()
const kit = computed(() => kitOf(world.me))
const numbers = useSquadNumbers(() => world.me)
const PER_ROW = 4
const LINES: PositionGroup[] = ["GK", "DEF", "MID", "FWD"]

const rails = computed(() =>
  LINES.map((line) => {
    const players = props.players
      .filter((p) => positionGroup(p.pos) === line)
      .sort((a, b) => b.ca - a.ca)
    return { line, players, empty: (PER_ROW - (players.length % PER_ROW)) % PER_ROW }
  }).filter((r) => r.players.length)
)
const out = (p: Player) => !!p.injury && p.injury.until > world.date
</script>

<template>
  <section v-for="r in rails" :key="r.line" class="room">
    <h2 class="room-title">
      {{ t(`squad.pos.${r.line}`) }}
      <span class="room-count num">{{ r.players.length }}</span>
    </h2>
    <div class="hang">
      <KitPeg
        v-for="p in r.players"
        :key="p.id"
        :kit="kit"
        :no="numbers.get(p.id) ?? ''"
        :title="p.last"
        :to="`/player/${p.id}`"
        :class="{ 'peg--out': out(p) }"
      >
        <span class="meta">
          {{ p.pos }}
          <span class="num">{{ Math.round(p.ca) }}</span>
          <Hospital v-if="out(p)" :size="13" class="bad" :aria-label="t('squad.status.injured')" />
          <TrendingUp v-else-if="p.form >= 2" :size="13" class="good" />
          <TrendingDown v-else-if="p.form <= -2" :size="13" class="bad" />
        </span>
      </KitPeg>
      <KitPeg v-for="n in r.empty" :key="`empty-${n}`" />
    </div>
  </section>
</template>

<style scoped>
.room {
  margin-inline: calc(-1 * var(--bleed));
  padding: var(--sp-4) 10px var(--sp-2);
  background: var(--wall);
}

.room-title {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding: 0 var(--sp-1-5) var(--sp-2);
  font-size: 18px;
  line-height: 1.25;
}

.room-count {
  color: var(--text-muted);
  font-size: 20px;
}

.hang {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px 2px;
}

.meta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  color: var(--text-muted);
}

.meta .num {
  color: var(--text);
  font-size: 17px;
  line-height: 1.1;
}

.peg--out :deep(.peg-shirt) {
  opacity: 0.45;
}

.good {
  color: var(--success);
}

.bad {
  color: var(--danger);
}
</style>
