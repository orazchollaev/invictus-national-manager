import { afterAll, beforeAll, expect, it, vi } from "vitest"

/** The real Capacitor core, made to believe it runs in the Android app. */
const nativePromise = vi.fn(async (_plugin: string, _method: string, _options?: unknown) => ({}))
const header = (name: string, methods: string[]) => ({
  name,
  methods: methods.map((m) => ({ name: m, rtype: "promise" })),
})

const rejections: unknown[] = []
let analytics: typeof import("@/shared/lib/analytics")

/** As main.ts does; capped, so that a loop fails the test instead of hanging it. */
const onRejection = (reason: unknown) => {
  rejections.push(reason)
  if (rejections.length < 20) void analytics.logError("unhandledrejection", reason)
}

beforeAll(async () => {
  vi.stubGlobal("androidBridge", {})
  vi.stubGlobal("Capacitor", {
    nativePromise,
    PluginHeaders: [
      header("FirebaseAnalytics", ["logEvent", "setEnabled"]),
      header("FirebaseCrashlytics", ["recordException"]),
    ],
  })
  vi.resetModules()
  process.on("unhandledRejection", onRejection)
  analytics = await import("@/shared/lib/analytics")
})

afterAll(() => {
  process.off("unhandledRejection", onRejection)
  vi.unstubAllGlobals()
})

// A plugin handed out of a promise has its `.then` called, which Android rejects; that
// rejection was logged, which fetched the plugin again, and so on until memory ran out.
it("reaches Firebase on Android without setting off an endless chain of errors", async () => {
  void analytics.logEvent("app_open")
  await vi.waitFor(() => expect(nativePromise.mock.calls.length + rejections.length).not.toBe(0))
  await new Promise((resolve) => setTimeout(resolve, 200))
  expect(rejections).toEqual([])
  expect(nativePromise.mock.calls.map((c) => c.slice(0, 2))).toEqual([
    ["FirebaseAnalytics", "logEvent"],
  ])
})
