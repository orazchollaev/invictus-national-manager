import { Capacitor } from "@capacitor/core"

import { recordError } from "./crashlytics"

/**
 * Firebase Analytics, native only (the web build logs to the console in dev).
 * Best-effort: analytics must never break the game, so every call swallows its
 * own errors. Installs need no event: the SDK logs `first_open` by itself.
 */

type Params = Record<string, string | number | boolean | undefined>

const native = Capacitor.isNativePlatform()

/**
 * The module, never the plugin itself: a promise that resolves to a Capacitor plugin calls
 * its `.then`, which Android rejects, and logging that rejection would come back here.
 */
const load = () => import("@capacitor-firebase/analytics")

export async function initAnalytics(): Promise<void> {
  if (!native) return
  try {
    await (await load()).FirebaseAnalytics.setEnabled({ enabled: true })
  } catch {
    // best-effort
  }
}

export async function logEvent(name: string, params?: Params): Promise<void> {
  // Firebase drops undefined values anyway; leaving them out keeps the console readable.
  const clean = params
    ? Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined))
    : undefined
  if (!native) {
    if (import.meta.env.DEV) console.log(`[analytics] ${name}`, clean ?? {})
    return
  }
  try {
    await (await load()).FirebaseAnalytics.logEvent({ name, params: clean })
  } catch {
    // best-effort
  }
}

/** A screen by its route pattern (`/player/:id`), so every player is one screen, not thousands. */
export async function logScreen(screenName: string): Promise<void> {
  if (!native) return
  try {
    await (await load()).FirebaseAnalytics.setCurrentScreen({ screenName })
  } catch {
    // best-effort
  }
}

/** Something that splits every report by player type: language, assistant level. */
export async function setUserProperty(key: string, value: string): Promise<void> {
  if (!native) return
  try {
    await (await load()).FirebaseAnalytics.setUserProperty({ key, value })
  } catch {
    // best-effort
  }
}

/**
 * A crash that got past every local `catch`. Lossy on purpose: Analytics caps a
 * parameter's length, and the start of the stack is the part worth keeping.
 * `where` names the net that caught it (render, promise, window).
 *
 * The full error also goes to Crashlytics as a non-fatal, where it is grouped,
 * counted per user and kept with its whole stack.
 */
export async function logError(where: string, error: unknown): Promise<void> {
  const message = error instanceof Error ? `${error.name}: ${error.message}` : String(error)
  // V8's first stack line repeats the message; the frames after it are what locate the bug.
  const stack =
    error instanceof Error ? (error.stack ?? "").split("\n").slice(1).join("\n").trim() : ""
  if (import.meta.env.DEV) console.error(`[${where}]`, error)
  await Promise.all([
    recordError(where, error),
    logEvent("app_error", {
      where: where.slice(0, 100),
      message: message.slice(0, 100),
      stack: stack.slice(0, 100),
    }),
  ])
}
