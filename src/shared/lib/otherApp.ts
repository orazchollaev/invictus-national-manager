/**
 * The studio's other game: Invictus Tournament Maker. Offered in About and, now
 * and then, on launch (features/support/composables/useOtherApp).
 */
export const OTHER_APP = {
  name: "Invictus Tournament Maker",
  icon: "/logo/itm-logo.webp",
  url: "https://play.google.com/store/apps/details?id=com.orazchollaev.invictustournamentmaker",
} as const

/** The prompt's first launch, how many launches apart it comes, and how many "no"s end it. */
export const OTHER_APP_PROMPT = {
  first: 6,
  every: 12,
  maxDeclines: 2,
  cooldownMs: 7 * 24 * 60 * 60 * 1000,
} as const
