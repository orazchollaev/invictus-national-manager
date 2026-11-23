<script setup lang="ts">
import { computed, defineAsyncComponent, onMounted, onUnmounted, watch } from "vue"
import { useRouter } from "vue-router"
import { useI18n } from "vue-i18n"
import { App } from "@capacitor/app"
import { AppHeader, AppMobileBottomNav, ErrorBoundary } from "@/components/layout"
import { AppDialog, AppDirection, AppToast } from "@/components/ui"
import { useSettingsStore } from "@/modules/settings/store"
import { useWorldStore } from "@/modules/world/store"
import { useStatusBar } from "@/composables/useStatusBar"
import { handleBackPress } from "@/composables/useBackButton"
import { showConfirm } from "@/composables/useDialog"
import { scheduleSupportPrompt, supportOpen } from "@/composables/useSupport"
import { scheduleOtherAppPrompt } from "@/composables/useOtherApp"
import { scheduleWinterPrompt, useWinter } from "@/composables/useWinter"
import { setMusicDucked, setMusicEnabled, setMusicHidden } from "@/lib/audio/music"
import { installUiSounds, setSfxEnabled, setSfxHidden } from "@/lib/audio/sfx"
import { BusyOverlay } from "@/modules/core/components"
import { GamePopups } from "@/modules/core/components/popups"

// Loaded when first opened: it brings the QR code library, and almost nobody opens it.
const SettingsSupportModal = defineAsyncComponent(
  () => import("@/modules/settings/components/SettingsSupportModal.vue")
)

// Only in the winter season, so the rest of the year it is never loaded.
const WinterSnow = defineAsyncComponent(() => import("@/components/layout/WinterSnow.vue"))
const WinterLights = defineAsyncComponent(() => import("@/components/layout/WinterLights.vue"))

const settings = useSettingsStore()
const { active: winter } = useWinter()
const world = useWorldStore()
const { setTheme } = useStatusBar()
watch(() => settings.theme, setTheme, { immediate: true })

const router = useRouter()
const { t } = useI18n()
const ROOT_PATHS = ["/home", "/squad", "/competitions", "/fixtures", "/more", "/menu"]

/** Full-screen flows hide the bottom navigation. */
const FULLSCREEN = [
  /^\/match\//,
  /^\/new$/,
  /^\/menu$/,
  /^\/load$/,
  /^\/mods/,
  /^\/squad\/callup$/,
  /^\/draw\//,
]
// Without a game loaded there is nothing for the header or the tabs to open.
const hideNav = computed(
  () => !world.world || FULLSCREEN.some((p) => p.test(router.currentRoute.value.path))
)

watch(() => settings.sfxEnabled, setSfxEnabled, { immediate: true })
watch(() => settings.musicEnabled, setMusicEnabled, { immediate: true })
// Quieter under a live match, where the crowd and the whistle take over.
watch(
  () => router.currentRoute.value.path.startsWith("/match/"),
  (on) => setMusicDucked(on),
  { immediate: true }
)

// With the header showing, it pads the status bar itself (so it is painted
// under it from the start); <html> pads it only on header-less screens.
watch(hideNav, (hidden) => document.documentElement.classList.toggle("header-pads", !hidden), {
  immediate: true,
})

let backButtonListener: (() => void) | null = null

/**
 * Back on a root tab used to close the app on the spot, with nothing saved
 * under a weekly or monthly autosave. Now it asks, and saves before it goes.
 */
let exiting = false
async function confirmExit() {
  if (exiting) return
  exiting = true
  try {
    const ok = await showConfirm(t("app.exitConfirm"), { confirmLabel: t("app.exit") })
    if (!ok) return
    await world.saveOnLeave()
    await App.exitApp()
  } finally {
    exiting = false
  }
}

onMounted(async () => {
  scheduleSupportPrompt()
  scheduleOtherAppPrompt()
  scheduleWinterPrompt()
  installUiSounds()
  const handle = await App.addListener("backButton", () => {
    // An open sheet, menu or dialog first, then the page's own step back.
    if (handleBackPress()) return
    if (ROOT_PATHS.includes(router.currentRoute.value.path)) void confirmExit()
    else router.back()
  })
  backButtonListener = () => handle.remove()

  // Save when the app goes to the background: Android may kill it there.
  const state = await App.addListener("appStateChange", ({ isActive }) => {
    setMusicHidden(!isActive)
    setSfxHidden(!isActive)
    if (!isActive) void world.saveOnLeave()
  })
  const prev = backButtonListener
  backButtonListener = () => {
    prev()
    state.remove()
  }
})

onUnmounted(() => backButtonListener?.())
</script>

<template>
  <AppDirection>
    <div class="app-root">
      <!-- No route, header or tab-bar animations: screens swap in place, without sliding
           or fading, so nothing on screen moves under the user's eyes. -->
      <AppHeader v-if="!hideNav" />
      <main class="app-main" :class="{ 'app-main--no-nav': hideNav }">
        <ErrorBoundary>
          <RouterView />
        </ErrorBoundary>
      </main>
      <template v-if="winter">
        <WinterSnow />
        <WinterLights />
      </template>
      <AppDialog />
      <AppToast />
      <GamePopups />
      <BusyOverlay />
      <SettingsSupportModal v-if="supportOpen" @close="supportOpen = false" />
      <AppMobileBottomNav v-if="!hideNav" />
    </div>
  </AppDirection>
</template>

<style>
/* 100% rather than 100vh: <html> already pads the status bar (--safe-top),
   so #app is shorter than the viewport and 100vh would overflow it by that
   inset, leaving a small scroll on Android. */
.app-root {
  min-height: 100%;
  background: var(--bg);
}

.app-main::after {
  content: "";
  display: block;
  height: calc(var(--mobile-nav-offset) + var(--sp-4));
}

.app-main--no-nav::after {
  height: var(--safe-bottom);
}
</style>
