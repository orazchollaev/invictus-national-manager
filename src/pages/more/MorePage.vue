<script setup lang="ts">
import { ref, type Component } from "vue"
import { useRouter } from "vue-router"
import { useI18n } from "vue-i18n"
import {
  Award,
  BookOpen,
  Briefcase,
  Mail,
  FolderOpen,
  Heart,
  Landmark,
  LogOut,
  ListOrdered,
  Medal,
  Pencil,
  Save,
  Settings,
  Shield,
  Trophy,
  UserCog,
  Users,
} from "@lucide/vue"
import { AppCard, AppPageShell } from "@/shared/ui"
import { showConfirm } from "@/shared/composables/useDialog"
import { showToast } from "@/shared/composables/useToast"
import { openSupport } from "@/features/support/composables/useSupport"
import GuideSheet from "@/features/guide/components/GuideSheet.vue"
import { useWorldStore } from "@/data/world/store"

const { t } = useI18n()
const router = useRouter()
const world = useWorldStore()

const link = (to: string, icon: Component, key: string) => ({
  to,
  icon,
  label: t(`core.more.${key}`),
})

/** Grouped by what the player is after; each group is its own card. */
const groups = [
  // My team.
  [
    link("/career", Briefcase, "career"),
    { to: "/legacy", icon: Award, label: t("legacy.title") },
    link("/staff", UserCog, "staff"),
    link("/coaches", Users, "coaches"),
  ],
  // The world around it.
  [
    link("/rankings", ListOrdered, "ranking"),
    { to: "/inbox", icon: Mail, label: t("nav.inbox") },
    link("/honours", Medal, "honours"),
    link("/stadiums", Landmark, "stadiums"),
    link("/clubs", Shield, "clubs"),
    link("/invitational", Trophy, "invitational"),
  ],
  // The app.
  [link("/editor", Pencil, "editor"), link("/settings", Settings, "settings")],
]

async function exitWithoutSaving() {
  const ok = await showConfirm(t("core.more.leaveConfirm"), {
    confirmLabel: t("core.more.exit"),
    dangerous: true,
  })
  if (!ok) return
  world.discard()
  router.replace("/menu")
}

const guideOpen = ref(false)

async function saveGame() {
  // A failed save explains itself (see the store); only success needs saying here.
  if (await world.save()) showToast(t("core.more.saved"))
}

/** Leaves only once the game is on disk: a failed save keeps him in it. */
async function saveAndExit() {
  if (!(await world.save())) return
  world.close()
  router.replace("/menu")
}
</script>

<template>
  <AppPageShell :title="t('core.more.title')">
    <AppCard v-for="(group, gi) in groups" :key="gi" padding="none" class="menu">
      <RouterLink v-for="i in group" :key="i.to" :to="i.to" class="item">
        <component :is="i.icon" :size="20" class="icon" />
        <span class="text">
          <span class="label">{{ i.label }}</span>
        </span>
      </RouterLink>
      <button v-if="gi === groups.length - 1" class="item" @click="openSupport('more')">
        <Heart :size="20" class="icon" />
        <span class="text">
          <span class="label">{{ t("settings.support.title") }}</span>
        </span>
      </button>
    </AppCard>
    <AppCard padding="none" class="menu">
      <button class="item" @click="guideOpen = true">
        <BookOpen :size="20" class="icon" />
        <span class="text">
          <span class="label">{{ t("core.more.howToPlay") }}</span>
        </span>
      </button>
      <button class="item" @click="saveGame">
        <Save :size="20" class="icon" />
        <span class="text">
          <span class="label">{{ t("core.more.saveGame") }}</span>
        </span>
      </button>
      <button class="item" @click="saveAndExit">
        <FolderOpen :size="20" class="icon" />
        <span class="text">
          <span class="label">{{ t("core.more.saveExit") }}</span>
        </span>
      </button>
      <button class="item danger" @click="exitWithoutSaving">
        <LogOut :size="20" class="icon" />
        <span class="text">
          <span class="label">{{ t("core.more.exitNoSave") }}</span>
        </span>
      </button>
    </AppCard>
    <GuideSheet v-if="guideOpen" @close="guideOpen = false" />
  </AppPageShell>
</template>

<style scoped>
.menu {
  overflow: hidden;
}

.menu + .menu {
  margin-top: var(--sp-3);
}

.item:last-child {
  border-bottom: none;
}

.item.danger .icon,
.item.danger .label {
  color: var(--danger);
}

.item {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  width: 100%;
  padding: var(--sp-4) var(--sp-3);
  border: none;
  border-bottom: 1px solid var(--border-light);
  background: none;
  color: var(--text);
  border-radius: 0;
  font: inherit;
  text-decoration: none;
  text-align: start;
}

/* The buttons drop the global button look so they read like the links above. */
button.item:hover {
  border-color: var(--border-light);
  background: none;
  color: var(--text);
  box-shadow: none;
}

button.item:active:not(:disabled) {
  transform: none;
}

.icon {
  color: var(--accent);
  flex-shrink: 0;
}

.text {
  display: flex;
  flex-direction: column;
}

.label {
  font-weight: 600;
}
</style>
