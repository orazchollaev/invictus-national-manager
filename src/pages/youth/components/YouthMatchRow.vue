<script setup lang="ts">
import { computed, ref } from "vue"
import { useI18n } from "vue-i18n"
import type { YouthMatch } from "@/domain/competition/youth/types"
import NationFlag from "@/features/nations/components/NationFlag.vue"
import { useWorldStore } from "@/data/world/store"
import { formatShort } from "@/shared/i18n/dates"
import { surname } from "@/domain/players/ability"
import { scorerList, youthScore } from "@/features/competitions/utils/youth"

const props = defineProps<{ match: YouthMatch }>()
const { t } = useI18n()
const world = useWorldStore()
const open = ref(false)

const mine = computed(
  () => !!world.me && (props.match.h === world.me || props.match.a === world.me)
)
const name = (id: string) => {
  const p = world.world?.state.players[id]
  return p ? surname(p) : "—"
}
const home = computed(() => scorerList(props.match.sh, name))
const away = computed(() => scorerList(props.match.sa, name))
const scorers = computed(() => !!(home.value || away.value))
</script>

<template>
  <div class="ym" :class="{ 'ym--mine': mine }">
    <button
      type="button"
      class="ym-row"
      :disabled="!scorers"
      :aria-expanded="open"
      @click="open = !open"
    >
      <span class="ym-date">{{ formatShort(match.d) }}</span>
      <span class="ym-team ym-team--home">
        <NationFlag :id="match.h" :size="18" name="short" />
      </span>
      <span class="ym-score" dir="ltr">
        <template v-if="match.r">
          {{ youthScore(match) }}
          <small v-if="match.p">
            {{ t("competitions.fixture.pens") }} {{ match.p[0] }}–{{ match.p[1] }}
          </small>
        </template>
        <template v-else>{{ t("competitions.fixture.vs") }}</template>
      </span>
      <span class="ym-team"><NationFlag :id="match.a" :size="18" name="short" /></span>
    </button>
    <div v-if="open && scorers" class="ym-scorers">
      <span class="ym-side ym-side--home">{{ home }}</span>
      <span class="ym-side">{{ away }}</span>
    </div>
  </div>
</template>

<style scoped>
.ym {
  border-bottom: 1px solid var(--border-light);
}

.ym--mine {
  background: var(--accent-subtle);
}

.ym-row {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  width: 100%;
  min-height: 44px;
  padding: var(--sp-2) var(--sp-3);
  border: 0;
  background: none;
  color: var(--text);
  font: inherit;
  font-size: var(--fs-sm);
  text-align: start;
  cursor: pointer;
}

.ym-row:disabled {
  cursor: default;
}

.ym-date {
  width: 48px;
  flex-shrink: 0;
  color: var(--text-muted);
  font-weight: 600;
}

.ym-team {
  flex: 1;
  min-width: 0;
  display: flex;
  font-weight: 700;
}

.ym-team--home {
  justify-content: flex-end;
}

.ym-team--home :deep(.nation) {
  flex-direction: row-reverse;
}

.ym-score {
  min-width: 52px;
  padding: 2px var(--sp-2);
  border-radius: var(--radius-pill);
  background: var(--fill-1);
  text-align: center;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.ym-scorers {
  display: flex;
  gap: var(--sp-3);
  padding: 0 var(--sp-3) var(--sp-2);
  padding-inline-start: calc(48px + var(--sp-5));
  font-size: var(--fs-xs);
  color: var(--text-muted);
}

.ym-side {
  flex: 1;
  min-width: 0;
}

.ym-side--home {
  text-align: end;
}
</style>
