import { Capacitor } from "@capacitor/core"

// Broadcast announcements only. No backend: notifications are sent manually
// from the Firebase Console (Messaging → target "All users"). This composable
// registers the device with FCM and wires up tap handling.
//
// Custom data key "link" (Firebase Console → Additional options → Custom data)
// opens that URL when the notification is tapped, e.g. the Play Store page for
// an update announcement.

// Only web and Play Store links are followed; a broadcast payload must not be
// able to launch arbitrary intent schemes.
function safeLink(value: unknown): string | null {
  if (typeof value !== "string") return null
  const url = value.trim()
  return /^(https?:\/\/|market:\/\/)/i.test(url) ? url : null
}

function openLink(url: string): void {
  // Capacitor's WebView hands URLs outside the app to the system (browser /
  // Play Store) and leaves the app page in place.
  window.location.assign(url)
}

/** Set once the permission has been asked for, so it is asked for once. */
const ASKED_KEY = "ntm:push-asked"
let registered = false

function hasAsked(): boolean {
  try {
    return localStorage.getItem(ASKED_KEY) === "1"
  } catch {
    return true
  }
}

function markAsked(): void {
  try {
    localStorage.setItem(ASKED_KEY, "1")
  } catch {}
}

/**
 * Register for broadcasts. At launch (`ask` false) this only registers a device
 * that already gave permission: asking on the very first screen, before the game
 * had shown anything, was a permission prompt with no reason behind it. The game
 * asks once, with `ask`, when a career is under way (see HomePage).
 */
export function initPush(ask = false): Promise<void> {
  // One at a time: the launch call and Home's may overlap, and two registrations
  // would wire every listener twice.
  chain = chain.then(() => start(ask))
  return chain
}

let chain: Promise<void> = Promise.resolve()

async function start(ask: boolean): Promise<void> {
  if (!Capacitor.isNativePlatform() || registered) return

  try {
    const { PushNotifications } = await import("@capacitor/push-notifications")

    let perm = await PushNotifications.checkPermissions()
    const canAsk = perm.receive === "prompt" || perm.receive === "prompt-with-rationale"
    if (canAsk) {
      if (!ask || hasAsked()) return
      markAsked()
      perm = await PushNotifications.requestPermissions()
    }
    if (perm.receive !== "granted") return

    registered = true
    await PushNotifications.register()

    // A device's FCM token identifies that install, and a notification payload
    // is whatever was broadcast to it — neither belongs in a release build's
    // log, which anyone with the device attached can read. Kept for the one
    // thing they are actually needed for: sending a test push from the
    // Firebase Console against a development build.
    PushNotifications.addListener("registration", (token) => {
      if (import.meta.env.DEV) console.log("FCM token:", token.value)
    })

    PushNotifications.addListener("registrationError", (err) => {
      if (import.meta.env.DEV) console.warn("push registration error:", err)
    })

    PushNotifications.addListener("pushNotificationActionPerformed", (action) => {
      const link = safeLink(action.notification.data?.link)
      if (link) openLink(link)
    })
  } catch {
    // best-effort: silently ignore if unavailable
  }
}
