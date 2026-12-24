<script setup lang="ts">
/**
 * The training camp on Home, one quiet row under the next match. It never opens by itself
 * and never holds the calendar: left alone, the assistant runs the camp on match day.
 * Once held, it says what the side worked on and for how long that still counts.
 */
import { computed, ref } from "vue"
import { useI18n } from "vue-i18n"
import { ChevronRight, Tent } from "@lucide/vue"
import { AppChip } from "@/components/ui"
import type { CampState } from "@/engine/career/camp"
import { CAMP_ICONS, campSnapshot } from "@/modules/core/utils/camp"
import { useSettingsStore } from "@/modules/settings/store"
import { useWorldStore } from "@/modules/world/store"
import CampSheet from "./CampSheet.vue"

const { t } = useI18n()
const world = useWorldStore()
const settings = useSettingsStore()

const camp = world.derive<CampState | null>(
  (w) => (w.state.pendingCallup ? null : campSnapshot(w)),
  null
)
const shown = computed(() => camp.value && (camp.value.focus || !settings.assistantPicks))
const undecided = computed(() => camp.value?.story && camp.value.story.chosen === undefined)
const open = ref(false)
</script>

<template>
  <button
    v-if="camp && shown"
    type="button"
    class="camp"
    :class="{ 'camp--new': !camp.focus }"
    @click="open = true"
  >
    <span class="icon">
      <component :is="camp.focus ? CAMP_ICONS[camp.focus] : Tent" :size="20" />
    </span>
    <span class="text">
      <span class="title">
        {{ camp.focus ? t(`camp.focus.${camp.focus}.title`) : t("camp.title") }}
      </span>
      <span class="hint">
        {{ camp.focus ? t("camp.left", { n: camp.left }) : t("camp.optional") }}
      </span>
    </span>
    <AppChip v-if="undecided" variant="warning">{{ t("camp.decision") }}</AppChip>
    <ChevronRight :size="18" class="chevron" />
  </button>
  <CampSheet v-if="open && camp" :camp="camp" @close="open = false" />
</template>

<style scoped>
.camp {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  width: 100%;
  padding: var(--sp-3) var(--sp-4);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-lg);
  background: var(--surface);
  color: var(--text);
  font: inherit;
  text-align: start;
  cursor: pointer;
}

.camp--new {
  border-color: color-mix(in srgb, var(--accent) 35%, var(--border-light));
}

.icon {
  display: grid;
  flex: none;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--accent-subtle);
  color: var(--accent);
}

.text {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.title {
  font-weight: 700;
}

.hint {
  font-size: var(--fs-sm);
  color: var(--text-muted);
}

.chevron {
  flex: none;
  color: var(--text-muted);
}
</style>
