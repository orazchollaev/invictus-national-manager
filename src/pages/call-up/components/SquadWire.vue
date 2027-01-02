<script setup lang="ts">
/** The squad being named: 26 pegs on two rails, a shirt on each one taken. */
import KitShirt from "@/features/kits/components/KitShirt.vue"
import type { Kit } from "@/features/kits/utils/kits"

defineProps<{ kit: Kit; players: { id: string; no: number | undefined }[]; size: number }>()
</script>

<template>
  <div class="wire" role="img" :aria-label="`${players.length}/${size}`">
    <span v-for="p in players" :key="p.id" class="hook">
      <KitShirt :kit="kit" :no="p.no ?? ''" class="hook-shirt" />
    </span>
    <span v-for="i in Math.max(0, size - players.length)" :key="i" class="hook"></span>
  </div>
</template>

<style scoped>
.wire {
  display: grid;
  grid-template-columns: repeat(13, minmax(0, 1fr));
  row-gap: 6px;
}

.hook {
  position: relative;
  height: 31px;
  padding-top: 4px;
}

.hook::before {
  content: "";
  position: absolute;
  inset: 0 0 auto;
  height: 3px;
  background: var(--rail);
}

.hook::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 50%;
  width: 4px;
  height: 6px;
  margin-left: -2px;
  border-radius: 0 0 2px 2px;
  background: var(--text);
}

/* Each shirt swings once, as it is hung. */
.hook-shirt {
  position: relative;
  z-index: 1;
  max-width: 34px;
  margin: 0 auto;
  transform-origin: 50% 0;
  animation: swing 0.6s ease-out;
}

@keyframes swing {
  0% {
    transform: translateY(-5px) rotate(-14deg);
  }

  40% {
    transform: rotate(9deg);
  }

  70% {
    transform: rotate(-4deg);
  }
}
</style>
