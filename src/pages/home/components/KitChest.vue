<script setup lang="ts">
/** The top of Home: the front of the shirt, with the nation's name across the chest. */
import { computed } from "vue"
import { useI18n } from "vue-i18n"
import NationFlag from "@/features/nations/components/NationFlag.vue"
import KitCollar from "@/features/kits/components/KitCollar.vue"
import KitHem from "@/features/kits/components/KitHem.vue"
import { kitOf } from "@/features/kits/utils/kits"
import { fitSize } from "@/features/kits/utils/lettering"
import { resultLetter } from "@/features/players/utils/format"
import { useGroupSnapshot } from "@/pages/home/composables/useGroupSnapshot"
import { useWorldStore } from "@/data/world/store"
import { formatDate, weekday } from "@/shared/i18n/dates"
import { nationName } from "@/shared/i18n/text"

const props = defineProps<{ nation: string }>()

const { t } = useI18n()
const world = useWorldStore()
const kit = computed(() => kitOf(props.nation))
const name = computed(() => nationName(props.nation))
const rank = world.derive((w) => w.fifaRank(props.nation), 0)
const form = world.derive(
  (w) =>
    (w.state.nations[props.nation]?.results ?? [])
      .slice(-5)
      .map((r) => resultLetter(r.gf, r.ga, r.pens)),
  []
)
const group = useGroupSnapshot()
const place = computed(
  () => (group.value?.rows.findIndex((r) => r.team === props.nation) ?? -1) + 1
)
</script>

<template>
  <section class="chest" :class="`chest--${kit.pat}`">
    <KitCollar />
    <div class="top">
      <p class="date">
        <b>{{ formatDate(world.date) }}</b>
        {{ weekday(world.date) }}
      </p>
      <RouterLink :to="`/nation/${nation}`" class="crest" :aria-label="name">
        <NationFlag :id="nation" :size="38" />
        <span v-if="rank">#{{ rank }}</span>
      </RouterLink>
    </div>
    <h1 class="plate" :style="{ fontSize: fitSize(name, 92, 128) }">{{ name }}</h1>
    <KitHem :pattern="kit.pat" />
    <div class="below">
      <span v-if="group && place" class="place">
        <span class="num">{{ place }}</span>
        {{ group.title }}
      </span>
      <span class="form">
        <i v-for="(r, i) in form" :key="i" :class="`form--${r}`">
          {{ t(`competitions.table.${r.toLowerCase()}`) }}
        </i>
      </span>
    </div>
  </section>
</template>

<style scoped>
.chest {
  position: relative;
  margin-inline: calc(-1 * var(--bleed));
  background: var(--kit);
  color: var(--kit-ink);
  overflow: hidden;
  container-type: inline-size;
}

.chest--sides {
  box-shadow:
    inset 9px 0 var(--kit-extra),
    inset -9px 0 var(--kit-extra);
}

.top {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  height: 112px;
  padding: 0 20px var(--sp-4);
}

.date {
  display: flex;
  flex-direction: column;
  max-width: 105px;
  font-size: var(--fs-sm);
  line-height: 1.25;
}

.crest {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--sp-1);
  color: inherit;
  font-size: var(--fs-sm);
  font-weight: 600;
  line-height: 1.2;
}

.crest :deep(.flag-image) {
  box-shadow: 0 0 0 2px var(--kit-trim);
}

.plate {
  position: relative;
  padding: 0.2em 0 0.03em;
  background: var(--plate);
  color: var(--plate-ink);
  font-family: var(--font-num);
  font-weight: 850;
  line-height: 0.86;
  text-align: center;
  text-transform: uppercase;
  white-space: nowrap;
}

.below {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--sp-3);
  min-height: 52px;
  padding: var(--sp-3) 20px var(--sp-4);
}

.place {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  min-width: 0;
  font-weight: 600;
  line-height: 1.2;
}

.place .num {
  font-size: 34px;
  line-height: 0.8;
}

.form {
  display: flex;
  gap: var(--sp-1);
  margin-inline-start: auto;
}

.form i {
  width: 22px;
  border-radius: 3px;
  background: var(--kit-ink);
  color: var(--kit);
  font: 700 15px/22px var(--font-num);
  text-align: center;
}

.form .form--D {
  background: color-mix(in srgb, var(--kit-ink) 30%, var(--kit));
  color: var(--kit-ink);
}

.form .form--L {
  background: none;
  box-shadow: inset 0 0 0 1.5px currentColor;
  color: var(--kit-ink);
}
</style>
