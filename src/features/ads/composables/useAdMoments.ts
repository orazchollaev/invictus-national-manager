import { useRouter, type Router } from "vue-router"
import type { ReviewVerdict } from "@/domain/world/types"
import { adConfig, bumpCount, resetCount, showInterstitialAd } from "@/shared/lib/ads"
import { countReached } from "@/shared/lib/adPolicy"
import { AD_UNITS } from "@/shared/lib/adUnits"
import { useWorldStore } from "@/data/world/store"
import { requestStoreReview } from "@/shared/composables/useInAppReview"

const MATCH_COUNT_KEY = "ntm:ad-matches"
const NEW_GAME_COUNT_KEY = "ntm:ad-new-games"
/** Long enough for the next screen to mount and paint before an ad covers it. */
const SETTLE_MS = 1_500

function afterSettle(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, SETTLE_MS))
}

/** How often a deferred ad looks for a quiet moment, and for how long. */
const QUIET_POLL_MS = 2_000
const QUIET_TRIES = 60

/**
 * Nothing in hand on the home screen: no day being played, nothing the calendar
 * stopped for, no sheet, popup or dialog open, no review waiting.
 */
function quietMoment(router: Router): boolean {
  if (document.visibilityState !== "visible") return false
  if (router.currentRoute.value.path !== "/home") return false
  const world = useWorldStore()
  if (world.busy || world.interrupt.kind !== "none") return false
  const s = world.world?.state
  if (s?.pendingReview || s?.pendingSacked) return false
  return !document.querySelector('[role="dialog"], [role="alertdialog"]')
}

/** Resolves at the next quiet moment, or false if none comes for a couple of minutes. */
async function quietSoon(router: Router): Promise<boolean> {
  for (let i = 0; i < QUIET_TRIES; i++) {
    if (quietMoment(router)) return true
    await new Promise((resolve) => setTimeout(resolve, QUIET_POLL_MS))
  }
  return false
}

/**
 * Shows the interstitial for an every-Nth counter once it is due. The counter
 * resets only when an ad really showed, so a moment with no fill (or no ad
 * network at all) leaves it due for the next one.
 */
async function countedInterstitial(router: Router, key: string, every: number, unitId: string) {
  if (!countReached(bumpCount(key), every)) return
  await afterSettle()
  // Never over a popup, the press or a day still turning: wait for a quiet moment. One
  // that never comes leaves the counter due for the next time.
  if (!(await quietSoon(router))) return
  if (await showInterstitialAd(unitId)) resetCount(key)
}

/**
 * The moments in a career where an ad may appear. Every one is a natural break,
 * never the middle of a match, a draw or a decision, and each fires after the
 * screen the user is heading to has settled.
 */
/** The user's match that just ended: its report is the one that counts, not one browsed later. */
let justPlayed: string | null = null

export function useAdMoments() {
  const router = useRouter()

  /** The final whistle of the user's match has gone. */
  function onMatchPlayed(fixtureId: string) {
    justPlayed = fixtureId
  }

  /** The user leaves a match report; counted only for the match they just played. */
  function onMatchReportClosed(fixtureId: string) {
    if (justPlayed !== fixtureId) return
    justPlayed = null
    void countedInterstitial(
      router,
      MATCH_COUNT_KEY,
      adConfig.ad_match_end_every,
      AD_UNITS.matchEnd
    )
  }

  /**
   * The federation's review of a finished competition is closed. A praised
   * manager is asked for a store review once; otherwise an interstitial may
   * follow. A sacked one is left alone with the farewell.
   */
  function onReviewClosed(verdict: ReviewVerdict) {
    if (requestStoreReview(verdict)) return
    if (verdict === "sacked" || !adConfig.ad_review_end) return
    void afterSettle().then(() => showInterstitialAd(AD_UNITS.reviewEnd))
  }

  /** A new career has just started. */
  function onNewGameStarted() {
    void countedInterstitial(
      router,
      NEW_GAME_COUNT_KEY,
      adConfig.ad_new_game_every,
      AD_UNITS.newGame
    )
  }

  return { onMatchPlayed, onMatchReportClosed, onReviewClosed, onNewGameStarted }
}
