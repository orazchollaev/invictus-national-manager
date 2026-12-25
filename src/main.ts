import { createApp, watch } from "vue"
import { createPinia } from "pinia"
import { createPersistedStatePlugin } from "pinia-plugin-persistedstate-2"

import router from "./app/router"
import App from "./app/App.vue"
import i18n, { setLocale } from "./shared/i18n"
import { initPush } from "./shared/composables/usePush"
import { initAppOpenAd } from "./app/composables/useAppOpenAd"
import { initAdClock, setAdProvider } from "./shared/lib/ads"
import { idbStorage } from "./shared/lib/idbStorage"
import {
  initAnalytics,
  logError,
  logEvent,
  logScreen,
  setUserProperty,
} from "./shared/lib/analytics"
import { useSettingsStore } from "./data/settings/store"

import "@fontsource-variable/ibm-plex-sans"
import "./assets/style/index.css"

// Android WebViews older than Chromium 93 don't have Object.hasOwn — Pinia's
// $patch (used on every hydration) calls it directly, and it throwing there
// crashes hydration before app.mount() ever runs.
if (typeof Object.hasOwn !== "function") {
  Object.hasOwn = (obj: object, prop: PropertyKey) =>
    Object.prototype.hasOwnProperty.call(obj, prop)
}

const pinia = createPinia()
// Only small preference stores use the plugin; the world is saved by hand
// (data/world/saves.ts) because it is far too large to stringify
// on every mutation.
pinia.use(createPersistedStatePlugin({ storage: idbStorage }))

async function bootstrap() {
  const app = createApp(App)
  // Errors outside any ErrorBoundary (setup, watchers, event handlers) still get counted.
  app.config.errorHandler = (error, _instance, info) => void logError(`vue:${info}`, error)
  app.use(pinia)
  app.use(router)
  app.use(i18n)

  const settings = useSettingsStore()
  try {
    const timeout = new Promise((resolve) => setTimeout(resolve, 3000))
    // The saved language (and its reading direction) is in before the first paint, so an
    // Arabic or Persian player never sees the screen flip from left-to-right.
    const ready = settings.$persistedState.isReady().then(() => setLocale(settings.locale))
    await Promise.race([ready, timeout])
  } catch {}

  app.mount("#app")

  void initAnalytics()
  void logEvent("app_open")
  // By route pattern: /player/:id is one screen, not one per player.
  router.afterEach((to) => {
    const pattern = to.matched[to.matched.length - 1]?.path ?? to.path
    void logScreen(pattern)
  })
  // Who plays in which language, and how much help they take: splits every report.
  watch(
    () => settings.locale,
    (v) => void setUserProperty("language", v),
    { immediate: true }
  )
  watch(
    () => settings.assistLevel,
    (v) => void setUserProperty("assist_level", v),
    {
      immediate: true,
    }
  )

  void initPush()
  // AdMob is registered, not loaded: the SDK starts on the first ad that is due.
  setAdProvider(() => import("./shared/lib/admobProvider").then((m) => m.createAdMobProvider()))
  initAdClock()
  initAppOpenAd()
}

window.addEventListener("unhandledrejection", (event) => {
  void logError("unhandledrejection", event.reason)
})
window.addEventListener("error", (event) => {
  void logError("window", event.error ?? event.message)
})

bootstrap().catch((error) => void logError("bootstrap", error))
