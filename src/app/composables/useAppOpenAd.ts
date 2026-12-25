import { App } from "@capacitor/app"
import { Capacitor } from "@capacitor/core"
import { adConfig, adsAvailable, launchCount, showAppOpenAd } from "@/shared/lib/ads"
import { appOpenAllowedOn } from "@/shared/lib/adPolicy"
import router from "@/app/router"
import { AD_UNITS } from "@/shared/lib/adUnits"

const LAST_SHOWN_KEY = "ntm:ad-app-open-last"
/**
 * Coming back sooner than this is not "opening the app": it is the return from
 * another full-screen ad, a share sheet, or a quick app switch.
 */
const MIN_BACKGROUND_MS = 60_000

let backgroundedAt = 0
let started = false

function readLastShown(): number {
  try {
    return Number(localStorage.getItem(LAST_SHOWN_KEY)) || 0
  } catch {
    return 0
  }
}

function writeLastShown(at: number) {
  try {
    localStorage.setItem(LAST_SHOWN_KEY, String(at))
  } catch {
    // storage unavailable: the shared clock still holds
  }
}

async function showIfDue(coldStart: boolean) {
  const now = Date.now()
  if (!coldStart && now - backgroundedAt < MIN_BACKGROUND_MS) return
  if (!appOpenAllowedOn(router.currentRoute.value.path)) return
  if (now - readLastShown() < adConfig.ad_app_open_interval_hours * 60 * 60_000) return
  if (await showAppOpenAd(AD_UNITS.appOpen)) writeLastShown(Date.now())
}

/**
 * Shows an app-open ad when the app returns to the foreground after a real
 * absence (and on a cold start from the configured launch on), at most once
 * per interval and never inside the shared full-screen gap. Call once, after
 * initAdClock. Does nothing while the placement has no unit.
 */
export function initAppOpenAd() {
  if (!Capacitor.isNativePlatform() || started || !adsAvailable(AD_UNITS.appOpen)) return
  started = true
  // First launch: start the interval now, so a new user's first app-open ad
  // is a full interval away.
  if (!readLastShown()) writeLastShown(Date.now())
  void App.addListener("appStateChange", ({ isActive }) => {
    if (!isActive) {
      backgroundedAt = Date.now()
      return
    }
    void showIfDue(false)
  })
  const from = adConfig.ad_app_open_cold_start_from_launch
  if (from > 0 && launchCount >= from) void showIfDue(true)
}
