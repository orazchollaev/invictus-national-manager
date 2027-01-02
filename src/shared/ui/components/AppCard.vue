<script setup lang="ts">
/**
 * The one card surface. Collapses the 17 divergent card definitions
 * (`.section-box`, `.form-card`, `.t-card`, `.srp-card`, `.stat-card`,
 * `.dc-panel`, `.stats-panel`, `.mc`, `.tie-card`, …) into one contract.
 *
 * variant  elevated  surface + hairline + shadow — the default card
 *          outlined  surface + hairline, no shadow — dense/nested cards
 *          filled    --bg fill — cards sitting *inside* another card
 *
 * `title` renders the canonical section header strip — that is literally
 * AppSectionHeader, rather than a second copy of it. The two had drifted:
 * this file's own header was accent-coloured with no rule, while the
 * component named after the pattern (and the panels across the tournament
 * tabs) drew a muted label with a 3px accent rule. The named component wins.
 */
import AppSectionHeader from "./AppSectionHeader.vue"

withDefaults(
  defineProps<{
    variant?: "elevated" | "outlined" | "filled"
    padding?: "none" | "sm" | "md" | "lg"
    title?: string
    /** Left accent rail — used by list rows to signal team colour/state. */
    rail?: boolean
    /** Lift on hover. For cards that are links or open something. */
    interactive?: boolean
  }>(),
  {
    variant: "elevated",
    padding: "none",
  }
)
</script>

<template>
  <div
    class="card"
    :class="[`card--${variant}`, { 'card--rail': rail, 'card--interactive': interactive }]"
  >
    <AppSectionHeader v-if="title || $slots.title || $slots.actions" class="card-header">
      <slot name="title">{{ title }}</slot>
      <template v-if="$slots.actions" #actions>
        <slot name="actions" />
      </template>
    </AppSectionHeader>
    <div class="card-body" :class="`card-body--${padding}`">
      <slot />
    </div>
    <div v-if="$slots.footer" class="card-footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<style scoped>
.card {
  margin-inline: calc(-1 * var(--bleed));
  background: var(--surface);
  overflow: hidden;
  min-width: 0;
}

/* A section of the page, edge to edge: the strip of ground above and below separates
   it from the next one, so there is no outline, no shadow and nothing lifts. */
.card--elevated {
  box-shadow: none;
}
.card--outlined {
  box-shadow: var(--elev-0);
}
.card--filled {
  background: var(--bg);
  box-shadow: var(--elev-0);
}

.card--interactive {
  transition: background var(--dur-fast) var(--ease);
}
.card--interactive:hover {
  background: color-mix(in srgb, var(--rail-color, var(--accent)) 5%, var(--surface));
}
.card--interactive:active {
  background: var(--bg-hover);
}
.card-header {
  padding: var(--sp-4) var(--sp-4) 0;
}

.card-body--none {
  padding: 0;
}
.card-body--sm {
  padding: var(--sp-2);
}
.card-body--md {
  padding: var(--sp-3) var(--sp-4);
}
.card-body--lg {
  padding: var(--sp-4);
}

.card-footer {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  padding: var(--sp-3) var(--sp-4);
  border-top: 1px solid var(--border-light);
  background: var(--bg);
}

.card :deep(table tr:last-child td),
.card :deep(table tr:last-child th) {
  border-bottom: none;
}

@media (max-width: 600px) {
  .card-footer {
    padding: var(--sp-2) var(--sp-3);
  }
}

@media (prefers-reduced-motion: reduce) {
  .card--interactive {
    transition: none;
  }
}
</style>
