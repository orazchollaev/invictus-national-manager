<script setup lang="ts">
/** The score as two halves in the two shirts' colours; the slot hangs between them. */
import type { Kit } from "@/features/kits/utils/kits"
import KitShirt from "@/features/kits/components/KitShirt.vue"

defineProps<{
  names: [string, string]
  kits: [Kit, Kit]
  /** Left out before the match is played. */
  score?: [number, number]
  /** A goal just scored: its side's colour floods the board for a moment. */
  goal?: {
    key: number
    side: 0 | 1
    title: string
    text: string
    name: string
    no?: number
  } | null
}>()
</script>

<template>
  <!-- Home on the left in every language, to match the pitch and momentum bar below. -->
  <div class="board" dir="ltr">
    <div
      v-for="i in [0, 1] as const"
      :key="i"
      class="half"
      :style="{ background: kits[i].base, color: kits[i].ink }"
    >
      <b class="half-name">{{ names[i] }}</b>
      <span class="half-score">{{ score ? score[i] : "" }}</span>
    </div>
    <div class="tab"><slot /></div>
    <div
      v-if="goal"
      :key="goal.key"
      class="flood"
      :class="{ 'flood--away': goal.side }"
      :style="{ background: kits[goal.side].base, color: kits[goal.side].ink }"
    >
      <KitShirt :kit="kits[goal.side]" :no="goal.no ?? ''" :name="goal.name" class="flood-shirt" />
      <p class="flood-text">
        <strong>{{ goal.title }}</strong>
        {{ goal.text }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.board {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  overflow: hidden;
}

.half {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;
  min-height: 156px;
  padding: 40px var(--sp-4) 10px;
}

.half + .half {
  text-align: end;
}

.half-name {
  font-size: 19px;
  line-height: 1.1;
  overflow-wrap: anywhere;
}

.half-score {
  font: 850 104px/0.8 var(--font-num);
}

/* What hangs over the seam: the clock, or how the match ended. */
.tab {
  position: absolute;
  top: 0;
  left: 50%;
  max-width: 80%;
  padding: var(--sp-1) 14px 5px;
  border-radius: 0 0 var(--radius) var(--radius);
  background: var(--text);
  color: var(--surface);
  font: 700 23px/1.05 var(--font-num);
  text-align: center;
  white-space: nowrap;
  transform: translateX(-50%);
}

.flood {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  padding: var(--sp-4) 18px var(--sp-2);
  clip-path: inset(0 100% 0 0);
  animation: flood 3.2s cubic-bezier(0.7, 0, 0.2, 1);
}

.flood--away {
  clip-path: inset(0 0 0 100%);
}

.flood-shirt {
  flex: none;
  width: 104px;
}

.flood-text {
  min-width: 0;
  font-weight: 600;
  line-height: 1.25;
}

.flood-text strong {
  display: block;
  font: 850 min(62px, 15vw) / 0.9 var(--font-num);
}

@keyframes flood {
  16%,
  80% {
    clip-path: inset(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .flood {
    animation: flood 3.2s steps(1) !important;
  }
}
</style>
