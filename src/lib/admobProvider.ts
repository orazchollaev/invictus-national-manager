import { ref } from "vue"
import type { AdProvider, RewardedResult } from "./ads"

type AdMobModule = typeof import("@capacitor-community/admob")

/** True when the user is in a region (EEA/UK…) where Google requires a way back into the consent form. */
export const privacyOptionsRequired = ref(false)

/** Set once the consent form has been on screen this launch, so no app-open ad lands right on top of it. */
let consentFormShown = false

/**
 * Asks Google's UMP for the user's consent state and shows the consent form
 * when one is due. Without it, EEA/UK requests go out with no consent string
 * and most of them come back unfilled. Best-effort: with no UMP message set
 * up in the AdMob console, or offline, ads are requested as before.
 */
async function gatherConsent({ AdMob, AdmobConsentStatus }: AdMobModule) {
  try {
    let info = await AdMob.requestConsentInfo()
    if (info.status === AdmobConsentStatus.REQUIRED && info.isConsentFormAvailable) {
      consentFormShown = true
      info = await AdMob.showConsentForm()
    }
    // The plugin does not export this enum from its entry point.
    privacyOptionsRequired.value = info.privacyOptionsRequirementStatus === "REQUIRED"
  } catch {
    // best-effort: ads are still requested without a consent string
  }
}

let loaded: Promise<AdMobModule> | null = null

/** Loads and initializes the plugin once, with the consent check. */
function loadAdMob() {
  loaded ??= import("@capacitor-community/admob").then(async (mod) => {
    await mod.AdMob.initialize()
    await gatherConsent(mod)
    return mod
  })
  return loaded
}

/** Reopens the consent form so the user can change their choice. */
export async function showPrivacyOptions() {
  const { AdMob } = await loadAdMob()
  await AdMob.showPrivacyOptionsForm()
}

/**
 * AdMob behind the app's AdProvider. Each call loads one ad and shows it; a
 * loaded ad holds its own WebView, so nothing is kept between triggers.
 */
export async function createAdMobProvider(): Promise<AdProvider> {
  const mod = await loadAdMob()
  const { AdMob, RewardAdPluginEvents } = mod

  return {
    async interstitial(adId, onReady) {
      await AdMob.prepareInterstitial({ adId })
      onReady()
      await AdMob.showInterstitial()
      return true
    },

    async appOpen(adId, onReady) {
      // The consent form was just on screen: an ad straight after it reads as a trap.
      if (consentFormShown) {
        consentFormShown = false
        return false
      }
      await AdMob.loadAppOpen({ adId })
      onReady()
      await AdMob.showAppOpen()
      return true
    },

    async rewarded(adId, onReady): Promise<RewardedResult> {
      const handles: { remove: () => Promise<void> }[] = []
      try {
        await AdMob.prepareRewardVideoAd({ adId })
        let rewarded = false
        let failed = false
        let onClosed = () => {}
        const closed = new Promise<void>((resolve) => (onClosed = resolve))
        // showRewardVideoAd only settles when a reward is earned, so the close
        // is read from the events. Registered before the ad shows, so a fast
        // close is never missed.
        handles.push(
          ...(await Promise.all([
            AdMob.addListener(RewardAdPluginEvents.Rewarded, () => (rewarded = true)),
            AdMob.addListener(RewardAdPluginEvents.Dismissed, () => onClosed()),
            AdMob.addListener(RewardAdPluginEvents.FailedToShow, () => {
              failed = true
              onClosed()
            }),
          ]))
        )
        onReady()
        AdMob.showRewardVideoAd()
          .then(() => (rewarded = true))
          .catch(() => {})
        await closed
        if (rewarded) return "rewarded"
        return failed ? "failed" : "dismissed"
      } finally {
        await Promise.all(handles.map((h) => h.remove().catch(() => {})))
      }
    },
  }
}
