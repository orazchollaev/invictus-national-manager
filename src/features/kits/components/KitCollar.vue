<script setup lang="ts">
/** The neck of the worn shirt at the top of a screen, in the --kit colours around it. */
defineProps<{
  /** The back of the neck: shallow, for a screen that shows the shirt from behind. */
  back?: boolean
}>()
</script>

<template>
  <svg class="collar" :viewBox="back ? '0 0 190 30' : '0 0 172 60'" aria-hidden="true">
    <path :d="back ? 'M4-5C50 27 140 27 186-5Z' : 'M4-4C22 62 150 62 168-4Z'" />
  </svg>
</template>

<style scoped>
.collar {
  position: absolute;
  top: -1px;
  left: 50%;
  display: block;
  width: 172px;
  transform: translateX(-50%);
  pointer-events: none;
}

.collar path {
  fill: color-mix(in srgb, var(--kit) 72%, black);
  stroke: var(--kit-trim);
  stroke-width: 8;
}
</style>
