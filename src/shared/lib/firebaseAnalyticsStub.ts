/**
 * Stands in for `firebase/analytics`, which @capacitor-firebase/analytics imports
 * for its web implementation. The game ships on Android only and shared/lib/analytics.ts
 * never calls the plugin off-native, so that code never runs; aliasing it here
 * (vite.config.ts) saves installing the whole Firebase JS SDK just to bundle it.
 */
function unavailable(): never {
  throw new Error("Firebase Analytics web SDK is not bundled")
}

export const getAnalytics = unavailable
export const logEvent = unavailable
export const setAnalyticsCollectionEnabled = unavailable
export const setConsent = unavailable
export const setUserId = unavailable
export const setUserProperties = unavailable
