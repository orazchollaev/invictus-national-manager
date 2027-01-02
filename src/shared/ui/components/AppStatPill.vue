<script setup lang="ts">
defineProps<{
  value: string | number
  /** CSS colour (a token). */
  tone?: string
  wide?: boolean
}>()
</script>

<template>
  <span
    class="pill"
    :class="{ 'pill--wide': wide, 'pill--word': /\p{L}{3}/u.test(String(value)) }"
    :style="{ '--pill': tone ?? 'var(--text-muted)' }"
  >
    {{ value }}
  </span>
</template>

<style scoped>
.pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 28px;
  color: var(--pill);
  font-family: var(--font-num);
  font-size: 24px;
  font-weight: 700;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.pill--wide {
  min-width: 42px;
}

/* The big numerals are for numbers and single letters; a word reads as text. */
.pill--word {
  font-family: inherit;
  font-size: var(--fs-sm);
}
</style>
