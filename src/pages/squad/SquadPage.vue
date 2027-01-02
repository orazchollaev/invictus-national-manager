<script setup lang="ts">
import { computed, ref } from "vue"
import { useI18n } from "vue-i18n"
import { useRouter } from "vue-router"
import { ClipboardList, Globe, Shirt, Sprout, UserCog, Users } from "@lucide/vue"
import {
  AppButton,
  AppButtonGroup,
  AppEmptyState,
  AppSearchInput,
  AppSelect,
  AppSubTabBar,
  AppPageShell,
} from "@/shared/ui"
import DressingRoom from "@/pages/squad/components/DressingRoom.vue"
import PlayerRow from "@/features/players/components/PlayerRow.vue"
import { useWorldStore } from "@/data/world/store"
import { positionGroup, ageOn } from "@/domain/players/ability"
import type { Player } from "@/domain/core/types"

const { t } = useI18n()
const router = useRouter()
const world = useWorldStore()

const tab = ref<"squad" | "pool">("squad")
/** The squad on its pegs, or as a list to sort and filter. */
const view = ref<"room" | "list">("room")
const inRoom = computed(() => tab.value === "squad" && view.value === "room")
const group = ref("all")
const sort = ref("ability")
const query = ref("")

const me = computed(() => world.me)

const groupOptions = computed(() => [
  { value: "all", label: t("common.all") },
  ...["GK", "DEF", "MID", "FWD"].map((g) => ({ value: g, label: t(`squad.pos.${g}`) })),
])
const sortOptions = computed(() =>
  ["position", "ability", "form", "age", "caps"].map((s) => ({
    value: s,
    label: t(`squad.sort.${s}`),
  }))
)

/** The parts of the team beyond the squad list, each named so it is found. */
const shortcuts = computed(() => [
  { to: "/squad/prospects", icon: Sprout, label: t("squad.prospects") },
  { to: "/squad/eligible", icon: Globe, label: t("heritage.title") },
  { to: "/staff", icon: UserCog, label: t("core.more.staff") },
  { to: "/u21", icon: Shirt, label: t("u21.short") },
])
const squad = world.derive(
  (w) =>
    w.state.career.nationId
      ? w.state.nations[w.state.career.nationId].squad
          .map((id) => w.state.players[id])
          .filter(Boolean)
      : [],
  [] as Player[]
)
const pool = world.derive(
  (w) => (w.state.career.nationId ? w.pool(w.state.career.nationId) : []),
  [] as Player[]
)
const pending = world.derive((w) => w.state.pendingCallup, null)

const ORDER = { GK: 0, DEF: 1, MID: 2, FWD: 3 }

const list = computed(() => {
  const src = tab.value === "squad" ? squad.value : pool.value
  const q = query.value.trim().toLowerCase()
  const out = src.filter(
    (p) =>
      (group.value === "all" || positionGroup(p.pos) === group.value) &&
      (!q || `${p.first} ${p.last}`.toLowerCase().includes(q))
  )
  const date = world.date
  const by: Record<string, (a: Player, b: Player) => number> = {
    ability: (a, b) => b.ca - a.ca,
    age: (a, b) => ageOn(a.born, date) - ageOn(b.born, date),
    form: (a, b) => b.form - a.form,
    caps: (a, b) => b.caps - a.caps,
    position: (a, b) => ORDER[positionGroup(a.pos)] - ORDER[positionGroup(b.pos)] || b.ca - a.ca,
  }
  return out.sort(by[sort.value])
})
</script>

<template>
  <AppPageShell
    :title="t('squad.title')"
    :subtitle="me ? t('squad.subtitle', { squad: squad.length, pool: pool.length }) : ''"
  >
    <template v-if="me" #actions>
      <AppButton variant="tonal" @click="router.push('/squad/tactics')">
        <ClipboardList :size="16" />
        {{ t("squad.tacticsBtn") }}
      </AppButton>
    </template>

    <AppEmptyState
      v-if="!me"
      :icon="Users"
      :title="t('squad.noTeam')"
      :description="t('squad.noTeamHint')"
    />

    <template v-else>
      <!-- Named shortcuts: as bare icons these parts of the game went unnoticed. -->
      <nav class="shortcuts">
        <RouterLink v-for="s in shortcuts" :key="s.to" :to="s.to" class="shortcut">
          <component :is="s.icon" :size="20" class="shortcut-icon" />
          {{ s.label }}
        </RouterLink>
      </nav>
      <AppButton v-if="pending" variant="filled" block @click="router.push('/squad/callup')">
        {{ t("squad.nameSquad") }}
      </AppButton>
      <AppSubTabBar
        :model-value="tab"
        :options="[
          { value: 'squad', label: t('squad.currentSquad') },
          { value: 'pool', label: t('squad.allPlayers') },
        ]"
        @update:model-value="(v) => (tab = v as 'squad' | 'pool')"
      />
      <AppButtonGroup
        v-if="tab === 'squad' && squad.length"
        :model-value="view"
        :options="[
          { value: 'room', label: t('squad.room') },
          { value: 'list', label: t('squad.listView') },
        ]"
        block
        @update:model-value="(v) => (view = v as 'room' | 'list')"
      />
      <AppSearchInput
        v-if="tab === 'pool'"
        v-model="query"
        :placeholder="t('squad.searchPlayers')"
      />
      <div v-if="!inRoom" class="filters">
        <AppSelect v-model="group" :options="groupOptions" />
        <AppSelect v-model="sort" :options="sortOptions" />
      </div>

      <AppEmptyState
        v-if="inRoom ? !squad.length : !list.length"
        :icon="Users"
        :title="tab === 'squad' ? t('squad.noSquad') : t('squad.noPlayers')"
        :description="tab === 'squad' ? t('squad.noSquadHint') : ''"
      />
      <DressingRoom v-else-if="inRoom" :players="squad" />
      <div v-else class="group-list">
        <PlayerRow v-for="p in list" :key="p.id" :player="p" />
      </div>
    </template>
  </AppPageShell>
</template>

<style scoped>
.shortcuts {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin: 0 calc(-1 * var(--bleed));
  padding: 0 var(--sp-2);
  background: var(--surface);
}

.shortcut {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  padding: var(--sp-3) 2px;
  color: var(--text);
  font-size: var(--fs-xs);
  font-weight: 600;
  line-height: 1.2;
  text-align: center;
  text-decoration: none;
}

.shortcut:active {
  background: var(--bg-hover);
}

.shortcut-icon {
  color: var(--accent);
}

.filters {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
}
</style>
