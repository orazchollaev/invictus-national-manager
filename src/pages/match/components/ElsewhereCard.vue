<script setup lang="ts">
import { computed, ref } from "vue"
import { useI18n } from "vue-i18n"
import { AppButton } from "@/shared/ui"
import NationFlag from "@/features/nations/components/NationFlag.vue"

const props = defineProps<{
  rows: { id: string; home: string; away: string; score: [number, number] }[]
}>()

const { t } = useI18n()

/** A qualifying night has dozens of matches: the first few, until asked for all. */
const SHOWN = 5
const all = ref(false)
const shown = computed(() => (all.value ? props.rows : props.rows.slice(0, SHOWN)))
</script>

<template>
  <section class="elsewhere">
    <header class="head">
      <strong>{{ t("match.live.elsewhere") }}</strong>
      <span class="note">{{ t("match.live.elsewhereNote") }}</span>
    </header>
    <ul class="list">
      <li v-for="r in shown" :key="r.id" class="row">
        <span class="team team--home">
          <span class="name">{{ $nation(r.home) }}</span>
          <NationFlag :id="r.home" :size="18" />
        </span>
        <span class="score">{{ r.score[0] }}–{{ r.score[1] }}</span>
        <span class="team">
          <NationFlag :id="r.away" :size="18" />
          <span class="name">{{ $nation(r.away) }}</span>
        </span>
      </li>
    </ul>
    <AppButton v-if="rows.length > shown.length" variant="text" size="sm" block @click="all = true">
      {{ t("core.home.all") }} ({{ rows.length }})
    </AppButton>
  </section>
</template>

<style scoped>
.elsewhere {
  margin-inline: calc(-1 * var(--bleed));
  background: var(--surface);
  padding: var(--sp-2) var(--sp-3);
}

.head {
  display: flex;
  flex-direction: column;
  margin-bottom: var(--sp-1);
  font-size: var(--fs-sm);
}

.note {
  color: var(--text-muted);
  font-size: var(--fs-xs);
}

.list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.row {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: var(--sp-2);
  padding: var(--sp-1) 0;
  font-size: var(--fs-sm);
}

.team {
  display: flex;
  align-items: center;
  gap: var(--sp-1);
  min-width: 0;
}

.team--home {
  justify-content: flex-end;
}

.name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.score {
  min-width: 40px;
  text-align: center;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}
</style>
