<script setup lang="ts">
import { computed, onMounted, ref } from "vue"
import { useRouter } from "vue-router"
import { useI18n } from "vue-i18n"
import { Award, FolderOpen, Heart, LogOut, Play, Plus, Settings, Wrench } from "@lucide/vue"
import { AppLogo } from "@/components/layout"
import { NationFlag } from "@/modules/nations/components/badge"
import { activeSlot, listSlots, type SlotMeta } from "@/modules/world/services/saves"
import { useWorldStore } from "@/modules/world/store"
import { nationDef } from "@/modules/world/services/statics"
import { flagUrl } from "@/lib/flags"
import { formatDate } from "@/i18n/dates"
import { openSupport } from "@/composables/useSupport"
import { confirmExit } from "@/composables/useExitApp"

const { t } = useI18n()
const version = __APP_VERSION__
const router = useRouter()
const world = useWorldStore()
const last = ref<SlotMeta | null>(null)
const hasSaves = ref(false)

async function refresh() {
  const slots = await listSlots()
  hasSaves.value = slots.some(Boolean)
  const n = await activeSlot()
  last.value = (n && slots[n - 1]) || slots.find(Boolean) || null
}
onMounted(refresh)

const lastNation = computed(() => nationDef(last.value?.nationId))

async function resume() {
  if (!last.value) return
  if (world.slot === last.value.slot && world.world) return router.push("/home")
  if (await world.load(last.value.slot)) router.replace("/home")
  // It could not be opened (and may have been deleted): show what is left.
  else await refresh()
}
</script>

<template>
  <div class="menu">
    <span class="version">v{{ version }}</span>
    <div class="brand">
      <AppLogo class="brand-logo" />
      <h1 class="brand-title">{{ t("app.name") }}</h1>
      <p class="brand-sub">{{ t("app.subtitle") }}</p>
    </div>

    <div class="actions">
      <button class="item item--wide item--primary" :disabled="!last" @click="resume">
        <Play :size="22" class="item-icon" />
        <span class="item-text">
          <span class="item-label">{{ t("career.menu.continue") }}</span>
          <span v-if="last" class="item-hint">
            <img
              v-if="last.nation && flagUrl(last.nation.flag)"
              :src="flagUrl(last.nation.flag)"
              :width="16"
              :height="16"
              alt=""
              class="menu-flag"
            />
            <NationFlag v-else-if="lastNation" :id="lastNation.id" :size="16" />
            {{ last.managerName }} ·
            {{
              last.nation?.name ??
              (lastNation ? $nation(lastNation.id) : t("career.menu.unemployed"))
            }}
            ·
            {{ formatDate(last.date) }}
          </span>
        </span>
      </button>
      <button class="item" @click="router.push('/new')">
        <Plus :size="20" class="item-icon" />
        <span class="item-label">{{ t("career.menu.newGame") }}</span>
      </button>
      <button class="item" :disabled="!hasSaves" @click="router.push('/load')">
        <FolderOpen :size="20" class="item-icon" />
        <span class="item-label">{{ t("career.menu.loadGame") }}</span>
      </button>
      <button class="item" @click="router.push('/mods')">
        <Wrench :size="20" class="item-icon" />
        <span class="item-label">{{ t("career.menu.mods") }}</span>
      </button>
      <button class="item" @click="router.push('/legacy')">
        <Award :size="20" class="item-icon" />
        <span class="item-label">{{ t("legacy.title") }}</span>
      </button>
      <button class="item" @click="router.push('/settings')">
        <Settings :size="20" class="item-icon" />
        <span class="item-label">{{ t("career.menu.settings") }}</span>
      </button>
      <button class="item item--exit" @click="confirmExit">
        <LogOut :size="20" class="item-icon item-icon--exit" />
        <span class="item-label">{{ t("core.more.exit") }}</span>
      </button>
      <button class="item item--wide" @click="openSupport('menu')">
        <Heart :size="20" class="item-icon item-icon--support" />
        <span class="item-label">{{ t("settings.support.title") }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.menu-flag {
  vertical-align: middle;
  border-radius: 50%;
}

.menu {
  position: relative;
  min-height: calc(100vh - var(--safe-top) - var(--safe-bottom));
  min-height: calc(100dvh - var(--safe-top) - var(--safe-bottom));
  max-width: 480px;
  margin: 0 auto;
  padding: calc(var(--safe-top) + var(--sp-5)) var(--sp-4) calc(var(--safe-bottom) + var(--sp-5));
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--sp-6);
}

.version {
  position: absolute;
  top: calc(var(--safe-top) + var(--sp-3));
  inset-inline-start: var(--sp-4);
  font-size: var(--fs-xs);
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
}

.brand {
  text-align: center;
}

.brand-logo {
  display: block;
  width: 88px;
  height: 88px;
  margin: 0 auto;
  border-radius: 22%;
}

.brand-title {
  margin: var(--sp-3) 0 0;
  font-size: var(--fs-2xl);
  font-weight: 800;
  letter-spacing: 0.02em;
}

.brand-sub {
  margin: var(--sp-1) 0 0;
  color: var(--text-muted);
  font-size: var(--fs-base);
  text-transform: uppercase;
  letter-spacing: 0.12em;
}

/* One grid: every button is the same height; the wide ones span both columns. */
.actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-auto-rows: 60px;
  gap: var(--sp-2);
}

.item {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  min-width: 0;
  padding: 0 var(--sp-4);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-lg);
  background: var(--surface);
  color: var(--text);
  text-align: start;
}

.item--wide {
  grid-column: 1 / -1;
}

.item:disabled {
  opacity: 0.5;
}

.item-icon {
  flex-shrink: 0;
  color: var(--accent);
}

.item-icon--support,
.item-icon--exit {
  color: var(--danger);
}

.item--primary {
  border-color: transparent;
  background: var(--accent);
  color: var(--on-accent);
}

.item--primary .item-icon {
  color: inherit;
}

.item-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.item-label {
  min-width: 0;
  overflow: hidden;
  font-size: var(--fs-base);
  font-weight: 700;
  line-height: 1.2;
  overflow-wrap: break-word;
}

.item-hint {
  display: flex;
  align-items: center;
  gap: var(--sp-1);
  font-size: var(--fs-sm);
  opacity: 0.8;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
</style>
