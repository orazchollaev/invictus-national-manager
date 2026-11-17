import { Capacitor } from "@capacitor/core"
import type { ReviewVerdict } from "@/engine/world/types"

const REVIEW_DONE_KEY = "ntm:store-review-done"
/** The board's verdicts that make a good moment: the user has just been praised. */
const HAPPY: ReadonlySet<ReviewVerdict> = new Set(["delighted", "satisfied"])

/**
 * Asks for a store review once, the first time the board is pleased with a
 * finished competition. Returns whether it asked, so the caller leaves the
 * moment to it and shows nothing else on top.
 */
export function requestStoreReview(verdict: ReviewVerdict): boolean {
  if (!Capacitor.isNativePlatform() || !HAPPY.has(verdict)) return false
  try {
    if (localStorage.getItem(REVIEW_DONE_KEY)) return false
    localStorage.setItem(REVIEW_DONE_KEY, "1")
  } catch {
    return false
  }
  void import("@capacitor-community/in-app-review")
    .then(({ InAppReview }) => InAppReview.requestReview())
    .catch(() => {})
  return true
}
