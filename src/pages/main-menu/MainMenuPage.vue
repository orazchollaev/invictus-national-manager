<script setup lang="ts">
import { computed, onMounted, ref } from "vue"
import { useRouter } from "vue-router"
import { useI18n } from "vue-i18n"
import { Award, FolderOpen, Heart, LogOut, Play, Plus, Settings, Wrench } from "@lucide/vue"
import KitCollar from "@/features/kits/components/KitCollar.vue"
import KitHem from "@/features/kits/components/KitHem.vue"
import { actVars, HOUSE_KIT, kitOf, kitVars } from "@/features/kits/utils/kits"
import { useSettingsStore } from "@/data/settings/store"
import FlagImage from "@/features/nations/components/FlagImage.vue"
import NationFlag from "@/features/nations/components/NationFlag.vue"
import { activeSlot, listSlots, type SlotMeta } from "@/data/world/saves"
import { useWorldStore } from "@/data/world/store"
import { nationDef } from "@/shared/lib/statics"
import { formatDate } from "@/shared/i18n/dates"
import { openSupport } from "@/features/support/composables/useSupport"
import { confirmExit } from "@/features/saves/composables/useExitApp"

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
/** The menu wears the shirt of the career waiting to be continued. */
const settings = useSettingsStore()
const kit = computed(() => (lastNation.value ? kitOf(lastNation.value.id) : HOUSE_KIT))
const look = computed(() => ({ ...kitVars(kit.value), ...actVars(kit.value, settings.theme) }))

async function resume() {
  if (!last.value) return
  if (world.slot === last.value.slot && world.world) return router.push("/home")
  if (await world.load(last.value.slot)) router.replace("/home")
  // It could not be opened (and may have been deleted): show what is left.
  else await refresh()
}
</script>

<template>
  <div class="menu" :style="look">
    <KitCollar class="collar" />
    <span class="version">v{{ version }}</span>
    <div class="brand">
      <img src="/logo.webp" alt="" class="brand-logo" />
      <!-- A name, not a Turkish word: capitals must not dot its i. -->
      <h1 class="brand-title" lang="en">{{ t("app.name") }}</h1>
      <KitHem :pattern="kit.pat" class="brand-hem" />
      <p class="brand-sub">{{ t("app.subtitle") }}</p>
    </div>

    <div class="actions">
      <button class="item item--wide item--primary" :disabled="!last" @click="resume">
        <Play :size="22" class="item-icon" />
        <span class="item-text">
          <span class="item-label">{{ t("career.menu.continue") }}</span>
          <span v-if="last" class="item-hint">
            <FlagImage v-if="last.nation" :code="last.nation.flag" :size="18" />
            <NationFlag v-else-if="lastNation" :id="lastNation.id" :size="18" />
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
/* On the kit's own colour a flag would lose its edge. */
.item--primary :deep(.flag-image) {
  margin-inline: 2px;
  box-shadow: 0 0 0 1.5px var(--act-ink);
}

.menu {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: calc(100vh - var(--safe-top) - var(--safe-bottom));
  min-height: calc(100dvh - var(--safe-top) - var(--safe-bottom));
  background: var(--kit);
  color: var(--kit-ink);
  overflow: hidden;
  container-type: inline-size;
}

.menu .collar {
  width: 236px;
}

.version {
  position: absolute;
  top: var(--sp-3);
  inset-inline-start: var(--sp-4);
  font-size: var(--fs-xs);
}

.brand {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 100px 0 28px;
  text-align: center;
}

/* Gives way on a short screen, so the buttons stay in sight. */
.brand-logo {
  align-self: center;
  width: clamp(56px, 22dvh - 76px, 120px);
  margin-bottom: var(--sp-4);
}

.brand-title {
  padding: 0.14em 0 0.04em;
  background: var(--plate);
  color: var(--plate-ink);
  font: 850 min(112px, 27cqw) / 0.82 var(--font-num);
  text-transform: uppercase;
}

.brand-hem {
  margin-top: var(--sp-3);
}

.brand-sub {
  margin-top: var(--sp-3);
  font-size: 19px;
}

.actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 20px;
  width: 100%;
  max-width: 560px;
  margin: 0 auto;
  padding: var(--sp-4) var(--sp-4) var(--sp-5);
  background: var(--surface);
  color: var(--text);
}

.item {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  min-width: 0;
  min-height: 54px;
  padding: var(--sp-2) 0;
  border: 0;
  border-bottom: 1px solid var(--border-light);
  border-radius: 0;
  background: none;
  color: var(--text);
  text-align: start;
}

.item--wide {
  grid-column: 1 / -1;
}

.item--wide:last-child {
  border-bottom: 0;
}

.item:disabled {
  opacity: 0.5;
}

.item-icon {
  flex-shrink: 0;
  color: var(--text-muted);
}

.item--primary {
  min-height: 66px;
  margin-bottom: var(--sp-1);
  padding: var(--sp-3) var(--sp-4);
  border: 0;
  border-radius: var(--radius);
  background: var(--act);
  color: var(--act-ink);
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
  font-weight: 600;
  line-height: 1.2;
  overflow-wrap: break-word;
}

.item--primary .item-label {
  font-size: 19px;
  font-weight: 700;
}

.item-hint {
  display: flex;
  align-items: center;
  gap: var(--sp-1);
  overflow: hidden;
  font-size: var(--fs-sm);
  font-weight: 400;
  white-space: nowrap;
}
</style>
