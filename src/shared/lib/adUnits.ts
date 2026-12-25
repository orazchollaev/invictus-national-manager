/**
 * Every place in the app an ad can appear, and the AdMob unit it is served
 * from. An empty unit id keeps that placement off.
 */
export const AD_UNITS = {
  /** Interstitial: leaving the report of the user's match, every Nth match. */
  matchEnd: "ca-app-pub-5867331300737777/8938898505",
  /** Interstitial: closing the federation's review of a finished competition. */
  reviewEnd: "ca-app-pub-5867331300737777/3629450246",
  /** Interstitial: starting a new career, every Nth one. */
  newGame: "ca-app-pub-5867331300737777/6312735164",
  /** App-open: coming back to the app after a real absence. */
  appOpen: "ca-app-pub-5867331300737777/6480256126",
  /** Rewarded: the user chooses to watch one to support the game. */
  support: "ca-app-pub-5867331300737777/5167174453",
} as const

export type AdPlacement = keyof typeof AD_UNITS
