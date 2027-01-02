<script setup lang="ts">
/** Two nations' shirts face to face, the visitors in their second one if the colours clash. */
import { computed } from "vue"
import KitShirt from "@/features/kits/components/KitShirt.vue"
import { duelKits } from "@/features/kits/utils/kits"

const props = defineProps<{
  home: string
  away: string
  homeRank?: number
  awayRank?: number
}>()

const sides = computed(() => {
  const [h, a] = duelKits(props.home, props.away)
  return [
    { id: props.home, kit: h, rank: props.homeRank },
    { id: props.away, kit: a, rank: props.awayRank },
  ]
})
</script>

<template>
  <div class="duel">
    <div v-for="s in sides" :key="s.id" class="side">
      <KitShirt :kit="s.kit" class="side-shirt" />
      <strong class="side-name">{{ $nation(s.id) }}</strong>
      <span v-if="s.rank" class="side-rank">#{{ s.rank }}</span>
    </div>
    <div class="mid"><slot /></div>
  </div>
</template>

<style scoped>
.duel {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: var(--sp-1-5);
  text-align: center;
  color: var(--text);
}

.side {
  display: flex;
  flex-direction: column;
  align-items: center;
  align-self: start;
  gap: 2px;
  min-width: 0;
}

.side-shirt {
  max-width: 124px;
  margin-bottom: var(--sp-1);
}

.side-name {
  max-width: 100%;
  line-height: 1.15;
  overflow-wrap: anywhere;
}

.side-rank {
  color: var(--text-muted);
  font-size: var(--fs-sm);
}

.mid {
  grid-area: 1 / 2;
}
</style>
