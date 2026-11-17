/**
 * Every place in the app an ad can appear, and the ad unit it is served from.
 * An empty unit id keeps that placement off, so the app ships with no ads until
 * real AdMob units are filled in here.
 */
export const AD_UNITS = {
  /** Interstitial: leaving the report of the user's match, every Nth match. */
  matchEnd: "",
  /** Interstitial: closing the federation's review of a finished competition. */
  reviewEnd: "",
  /** Interstitial: starting a new career, every Nth one. */
  newGame: "",
  /** App-open: coming back to the app after a real absence. */
  appOpen: "",
  /** Rewarded: the user chooses to watch one to support the game. */
  support: "",
} as const

export type AdPlacement = keyof typeof AD_UNITS
