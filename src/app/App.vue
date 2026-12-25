<script setup lang="ts">
import { computed, defineAsyncComponent, onMounted, onUnmounted, watch } from "vue"
import { useRouter } from "vue-router"
import { App } from "@capacitor/app"
import AppHeader from "@/app/layout/AppHeader.vue"
import AppMobileBottomNav from "@/app/layout/AppMobileBottomNav.vue"
import ErrorBoundary from "@/app/layout/ErrorBoundary.vue"
import { AppDialog, AppDirection, AppToast } from "@/shared/ui"
import { useSettingsStore } from "@/data/settings/store"
import { useWorldStore } from "@/data/world/store"
import { useStatusBar } from "@/app/composables/useStatusBar"
import { handleBackPress } from "@/shared/composables/useBackButton"
import { confirmExit } from "@/features/saves/composables/useExitApp"
import { scheduleSupportPrompt, supportOpen } from "@/features/support/composables/useSupport"
import { scheduleOtherAppPrompt } from "@/features/support/composables/useOtherApp"
import { scheduleWinterPrompt, useWinter } from "@/features/winter/composables/useWinter"
import { setMusicDucked, setMusicEnabled, setMusicHidden } from "@/shared/lib/audio/music"
import { installUiSounds, setSfxEnabled, setSfxHidden } from "@/shared/lib/audio/sfx"
import BusyOverlay from "@/app/layout/BusyOverlay.vue"
import GamePopups from "@/features/notices/components/GamePopups.vue"

// Loaded when first opened: it brings the QR code library, and almost nobody opens it.
const SettingsSupportModal = defineAsyncComponent(
  () => import("@/features/support/components/SettingsSupportModal.vue")
)

// Only in the winter season, so the rest of the year it is never loaded.
const WinterSnow = defineAsyncComponent(() => import("@/features/winter/components/WinterSnow.vue"))
const WinterLights = defineAsyncComponent(
  () => import("@/features/winter/components/WinterLights.vue")
)

const settings = useSettingsStore()
const { active: winter } = useWinter()
const world = useWorldStore()
const { setTheme } = useStatusBar()
watch(() => settings.theme, setTheme, { immediate: true })

const router = useRouter()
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
