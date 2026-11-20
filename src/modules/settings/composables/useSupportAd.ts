import { ref } from "vue"
import { adsAvailable, showRewardedAd } from "@/lib/ads"
import { AD_UNITS } from "@/lib/adUnits"
import { logEvent } from "@/lib/analytics"

/**
 * "Watch an ad to support": the way in for everyone who wants to give something
 * but holds no crypto. Opt-in, so it is a rewarded ad: the reward is the thanks.
 * Hidden until the support placement has a real unit id.
 */
export function useSupportAd() {
  const adAvailable = adsAvailable(AD_UNITS.support)
  const adStatus = ref<"idle" | "loading" | "thanks" | "failed">("idle")

  async function watchAd() {
    if (adStatus.value === "loading") return
    adStatus.value = "loading"
    void logEvent("support_ad_tap")
    const result = await showRewardedAd(AD_UNITS.support)
    void logEvent("support_ad_result", { result })
    if (result === "rewarded") adStatus.value = "thanks"
    else if (result === "failed") adStatus.value = "failed"
    else adStatus.value = "idle"
  }

  return { adAvailable, adStatus, watchAd }
}
