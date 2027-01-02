<script setup lang="ts">
import { computed, ref } from "vue"
import { useI18n } from "vue-i18n"
import { Plus } from "@lucide/vue"
import { AppButton, AppSearchInput, AppSubTabBar } from "@/shared/ui"
import { CONFEDS, type Confed, type NationDef } from "@/domain/core/types"
import { useModsStore } from "@/data/mods/store"
import { rankings } from "@/data/mods/format"
import { nationNameOf } from "@/shared/i18n/text"
import ModNation from "./ModNation.vue"
import NationSheet from "./NationSheet.vue"

const { t } = useI18n()
const store = useModsStore()

const query = ref("")
const confed = ref<Confed>("UEFA")
const editing = ref<NationDef | null>(null)
const adding = ref(false)

/** The blank nation the sheet opens on; the squad and clubs are made when it is saved. */
function blank(): NationDef {
  return {
    id: "",
    name: "",
    flag: "",
    confed: confed.value,
    subFeds: [],
    color: "#888888",
    youthLevel: 50,
    points: 1200,
    nonFifa: "regional",
    cultures: [["english", 100]],
  }
}

function open(n: NationDef | null) {
  editing.value = n ?? blank()
  adding.value = !n
}

function close() {
  editing.value = null
  adding.value = false
}

const byPoints = store.derive((m) => [...m.nations].sort((a, b) => b.points - a.points), [])
const ranks = store.derive((m) => rankings(m.nations), new Map<string, number>())

const list = computed(() => {
  const q = query.value.trim().toLowerCase()
  return byPoints.value.filter((n) =>
    q
      ? [n.name, nationNameOf(n), n.id].some((x) => x.toLowerCase().includes(q))
      : n.confed === confed.value
  )
})
</script>

<template>
  <div class="panel">
    <AppSearchInput v-model="query" :placeholder="t('mods.search')" />
    <AppButton variant="outlined" @click="open(null)">
      <Plus :size="14" />
      {{ t("mods.nation.add") }}
    </AppButton>
    <AppSubTabBar
      v-if="!query"
      :model-value="confed"
      :options="CONFEDS.map((c) => ({ value: c, label: c }))"
      @update:model-value="(v) => (confed = v as Confed)"
    />
    <div class="list">
      <button v-for="n in list" :key="n.id" class="row" @click="open(n)">
        <span class="row-num">{{ ranks.get(n.id) ?? "—" }}</span>
        <span class="row-main">
          <ModNation :nation="n" class="row-title" />
        </span>
        <span class="row-sub">{{ n.youthLevel }}</span>
        <span class="row-value">{{ Math.round(n.points) }}</span>
      </button>
    </div>
    <NationSheet v-if="editing" :nation="editing" :is-new="adding" @close="close" />
  </div>
</template>

<style scoped>
.panel {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
}
</style>
<style scoped src="./editor.css"></style>
