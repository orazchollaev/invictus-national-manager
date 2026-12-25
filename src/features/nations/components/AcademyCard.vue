<script setup lang="ts">
import { formatSigned } from "@/shared/i18n/numbers"
import { computed } from "vue"
import { useI18n } from "vue-i18n"
import { Sprout, TrendingDown, TrendingUp } from "@lucide/vue"
import { AppChip } from "@/shared/ui"
import { useWorldStore } from "@/data/world/store"
import { academyView } from "@/features/nations/utils/academy"
import { yearOf } from "@/domain/calendar/dates"

const props = defineProps<{ nationId: string }>()

const { t } = useI18n()
const world = useWorldStore()

const view = world.derive((w) => {
  const n = w.state.nations[props.nationId]
  const def = w.defs.get(props.nationId)
  if (!n || !def) return null
  return academyView(n.youthLevel, def.youthLevel, n.generations, yearOf(w.state.date))
}, null)

const changeText = computed(() => {
  const c = view.value?.change ?? 0
  return t("nation.academy.since", { change: formatSigned(c, 1, 1) })
})
</script>

<template>
  <div v-if="view" class="academy">
    <Sprout :size="20" class="academy-icon" />
    <div class="academy-text">
      <div class="academy-head">
        <span class="academy-title">{{ t("nation.academy.title") }}</span>
        <span class="academy-level">{{ view.level }}/100</span>
        <span
          v-if="Math.abs(view.change) >= 0.5"
          class="academy-change"
          :class="view.change > 0 ? 'up' : 'down'"
        >
          <component :is="view.change > 0 ? TrendingUp : TrendingDown" :size="14" />
          {{ changeText }}
        </span>
      </div>
      <div class="academy-chips">
        <AppChip
          v-if="view.current"
          size="xs"
          :variant="view.current.kind === 'golden' ? 'gold' : 'danger'"
        >
          {{ t(`nation.academy.${view.current.kind}`, { ...view.current }) }}
        </AppChip>
        <span v-else-if="view.lastGolden" class="muted">
          {{ t("nation.academy.lastGolden", { ...view.lastGolden }) }}
        </span>
      </div>
      <p class="muted">{{ t("nation.academy.hint") }}</p>
    </div>
  </div>
</template>

<style scoped>
.academy {
  display: flex;
  gap: var(--sp-3);
  align-items: flex-start;
}

.academy-icon {
  flex-shrink: 0;
  color: var(--accent);
  margin-top: 2px;
}

.academy-text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--sp-1);
}

.academy-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--sp-2);
}

.academy-title {
  font-weight: 700;
}

.academy-level {
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.academy-change {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-size: var(--fs-sm);
}

.academy-change.up {
  color: var(--success);
}

.academy-change.down {
  color: var(--danger);
}

.academy-chips:empty {
  display: none;
}

.muted {
  margin: 0;
  font-size: var(--fs-sm);
  color: var(--text-muted);
}
</style>
