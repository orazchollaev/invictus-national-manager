<script setup lang="ts">
import { computed } from "vue"
import { useI18n } from "vue-i18n"
import type { Fixture } from "@/domain/competition/types"
import NationFlag from "@/features/nations/components/NationFlag.vue"
import { formatShort } from "@/shared/i18n/dates"
import { compName } from "@/shared/i18n/text"
import { useWorldStore } from "@/data/world/store"

const props = defineProps<{ fixture: Fixture; showDate?: boolean; showComp?: boolean }>()
const { t } = useI18n()
const world = useWorldStore()
const mine = computed(
  () => world.me && (props.fixture.home === world.me || props.fixture.away === world.me)
)
const comp = computed(() =>
  props.fixture.compId === "friendly"
    ? t("competitions.fixture.friendly")
    : ((i) => (i ? compName(i) : ""))(world.world?.state.competitions[props.fixture.compId])
)
</script>

<template>
  <RouterLink
    :to="fixture.result || !mine ? `/report/${fixture.id}` : `/match/${fixture.id}`"
    class="fx"
    :class="{ 'fx--mine': mine }"
  >
    <!-- The competition gets its own line: beside the teams it cut their names short. -->
    <span v-if="showComp" class="fx-comp">
      <template v-if="showDate">{{ formatShort(fixture.date) }} ·</template>
      {{ comp }}
    </span>
    <span v-else-if="showDate" class="fx-date">{{ formatShort(fixture.date) }}</span>
    <span class="fx-team fx-team--home">
      <NationFlag :id="fixture.home" :size="18" name="short" />
    </span>
    <span class="fx-score">
      <template v-if="fixture.result">
        {{ fixture.result.h }}–{{ fixture.result.a }}
        <small v-if="fixture.result.pens">{{ t("competitions.fixture.pens") }}</small>
      </template>
      <template v-else>{{ t("competitions.fixture.vs") }}</template>
    </span>
    <span class="fx-team"><NationFlag :id="fixture.away" :size="18" name="short" /></span>
  </RouterLink>
</template>

<style scoped>
.fx {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--sp-1) var(--sp-2);
  padding: var(--sp-3);
  border-bottom: 1px solid var(--border-light);
  color: var(--text);
  text-decoration: none;
  font-size: var(--fs-sm);
}

.fx:active {
  background: var(--bg-hover);
}

.fx--mine {
  background: var(--accent-subtle);
}

.fx-date {
  width: 48px;
  color: var(--text-muted);
  font-weight: 600;
  flex-shrink: 0;
}

.fx-team {
  flex: 1;
  min-width: 0;
  display: flex;
  font-weight: 700;
}

.fx-team--home {
  justify-content: flex-end;
}

.fx-team--home :deep(.nation) {
  flex-direction: row-reverse;
}

.fx-score {
  min-width: 52px;
  padding: 2px var(--sp-2);
  border-radius: var(--radius-pill);
  background: var(--fill-1);
  text-align: center;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.fx-comp {
  flex-basis: 100%;
  text-align: center;
  color: var(--text-muted);
  font-size: var(--fs-xs);
}
</style>
