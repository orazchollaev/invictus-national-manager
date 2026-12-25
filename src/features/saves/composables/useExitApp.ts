import { App } from "@capacitor/app"
import { Capacitor } from "@capacitor/core"
import { i18n } from "@/shared/i18n"
import { showConfirm } from "@/shared/composables/useDialog"
import { useWorldStore } from "@/data/world/store"

let exiting = false

/**
 * Asks before closing the game, saves first, then closes it: the app on Android,
 * the window on the web. A browser only lets a script close a window it opened,
 * so a normal tab falls back to leaving the page.
 */
export async function confirmExit() {
  if (exiting) return
  exiting = true
  try {
    const t = i18n.global.t
    const ok = await showConfirm(t("app.exitConfirm"), { confirmLabel: t("app.exit") })
    if (!ok) return
    await useWorldStore().saveOnLeave()
    if (Capacitor.isNativePlatform()) {
      await App.exitApp()
      return
    }
    window.close()
    // Still here: the browser refused to close a tab it did not open by script.
    setTimeout(() => {
      if (!window.closed) window.location.replace("about:blank")
    }, 150)
  } finally {
    exiting = false
  }
}
