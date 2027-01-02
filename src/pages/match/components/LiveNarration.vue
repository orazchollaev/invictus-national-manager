<script setup lang="ts">
import { computed } from "vue"
import { useI18n } from "vue-i18n"
import type { MatchEvent } from "@/domain/match/types"
import { commentaryText } from "@/shared/i18n"
import { clock, commentaryLine, isMinor, type CommentaryNames } from "@/domain/match/commentary"

const props = defineProps<{
  events: readonly MatchEvent[]
  names: CommentaryNames
  verbose: boolean
}>()

const { t } = useI18n()

/** The latest line worth saying, keyed by its place in the event list so a new one fades in. */
const current = computed(() => {
  for (let i = props.events.length - 1; i >= 0; i--) {
    const ev = props.events[i]
    if (!props.verbose && isMinor(ev.kind)) continue
    const text = commentaryLine(ev, i, props.names, commentaryText())
    if (text) return { key: i, clock: clock(ev), text }
  }
  return null
})
</script>

<template>
  <div class="narration" aria-live="polite">
    <p v-if="current" :key="current.key" class="text">
      <span class="clock">{{ current.clock }}</span>
      {{ current.text }}
    </p>
    <p v-else class="text text--idle">{{ t("match.waiting") }}</p>
  </div>
</template>

<style scoped>
.narration {
  min-height: calc(var(--fs-md) * 1.4 * 2.2 + var(--sp-1));
  display: flex;
  align-items: center;
  margin-inline: calc(-1 * var(--bleed));
  padding: var(--sp-2) var(--sp-4);
  background: var(--surface);
}

.text {
  margin: 0;
  font-size: var(--fs-base);
  line-height: 1.35;
  animation: fade-up var(--dur) var(--ease);
}

.text--idle {
  color: var(--text-muted);
}

.clock {
  margin-inline-end: var(--sp-1);
  font-family: var(--font-num);
  font-size: 21px;
  font-weight: 700;
  line-height: 1;
}
</style>
