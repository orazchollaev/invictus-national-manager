<script setup lang="ts">
/** The shirt's pattern as a narrow strip under the name across its chest. */
import type { KitPattern } from "@/domain/core/kit"

defineProps<{ pattern: KitPattern }>()
</script>

<template>
  <div class="hem" :class="`hem--${pattern}`" aria-hidden="true"></div>
</template>

<style scoped>
.hem {
  height: 14px;
}

.hem--plain,
.hem--band,
.hem--sides {
  display: none;
}

.hem--thin {
  background: linear-gradient(var(--kit-trim) 0 55%, transparent 55% 72%, var(--kit-extra) 72%);
}

.hem--hoops {
  background: repeating-linear-gradient(var(--kit-extra) 0 4px, transparent 4px 7px);
}

.hem--stripes {
  background: repeating-linear-gradient(90deg, var(--kit-extra) 0 14px, transparent 14px 28px);
}

.hem--sash {
  background: linear-gradient(115deg, transparent 38%, var(--kit-extra) 38% 62%, transparent 62%);
}

.hem--cross {
  background:
    linear-gradient(90deg, transparent 27%, var(--kit-extra) 27% 31%, transparent 31%),
    linear-gradient(transparent 30%, var(--kit-extra) 30% 75%, transparent 75%);
}

.hem--check {
  height: 28px;
  background: repeating-conic-gradient(var(--kit-trim) 0 25%, transparent 0 50%) 0 0 / 28px 28px;
}
</style>
