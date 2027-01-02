<script setup lang="ts">
/** A row of headline numbers under a person's hero card. */
defineProps<{ items: { label: string; value: string | number; tone?: string }[] }>()
</script>

<template>
  <div class="tiles">
    <div v-for="i in items" :key="i.label" class="tile">
      <span class="tile-label">{{ i.label }}</span>
      <strong class="tile-value" :style="i.tone ? { color: i.tone } : undefined">
        {{ i.value }}
      </strong>
    </div>
  </div>
</template>

<style scoped>
.tiles {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  margin-inline: calc(-1 * var(--bleed));
  padding: var(--sp-3) 0;
  background: var(--surface);
}

.tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 0;
  padding: 0 var(--sp-1);
  text-align: center;
}

.tile + .tile {
  border-inline-start: 1px solid var(--border-light);
}

.tile-label {
  order: 1;
  font-size: var(--fs-sm);
  line-height: 1.2;
  color: var(--text-muted);
}

.tile-value {
  font-family: var(--font-num);
  font-size: 36px;
  font-weight: 700;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
</style>
