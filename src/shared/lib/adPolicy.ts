/**
 * Every tunable ad number, with the value the app ships with. Kept in one
 * object so a remote source (Firebase Remote Config, later) can override them
 * through parseAdConfig without a release.
 */
export interface AdConfig {
  /** Minimum minutes between two full-screen ads the user did not ask for. */
  ad_min_gap_minutes: number
  /** Minutes after the very first launch with no unrequested full-screen ad at all. */
  ad_grace_minutes: number
  /** Every Nth finished user match shows an interstitial on the way home. 0 turns it off. */
  ad_match_end_every: number
  /** Interstitial after a competition review is closed (when the store review did not take the moment). */
  ad_review_end: boolean
  /** Every Nth new career started shows an interstitial. 0 turns it off. */
  ad_new_game_every: number
  /** Minimum hours between two app-open ads. */
  ad_app_open_interval_hours: number
  /** From this launch on, a cold start may show an app-open ad too. 0 turns cold starts off. */
  ad_app_open_cold_start_from_launch: number
}

export const AD_CONFIG_DEFAULTS: AdConfig = {
  ad_min_gap_minutes: 4,
  ad_grace_minutes: 15,
  ad_match_end_every: 3,
  ad_review_end: true,
  ad_new_game_every: 2,
  ad_app_open_interval_hours: 3,
  ad_app_open_cold_start_from_launch: 0,
}

const MINUTE = 60_000

/**
 * Whether an unrequested full-screen ad may show now: never inside the grace
 * period after the first launch, and never sooner than the gap after the last one.
 */
export function fullscreenAllowed(
  now: number,
  lastShownAt: number,
  firstLaunchAt: number,
  cfg: Pick<AdConfig, "ad_min_gap_minutes" | "ad_grace_minutes">
): boolean {
  if (firstLaunchAt && now - firstLaunchAt < cfg.ad_grace_minutes * MINUTE) return false
  return now - lastShownAt >= cfg.ad_min_gap_minutes * MINUTE
}

/**
 * Overlays string values (as a remote config hands them back) onto the
 * defaults. Unknown keys, and values that do not parse as the default's type,
 * are ignored, so a typo can never switch ads off or flood the user.
 */
export function parseAdConfig(values: Record<string, string>, defaults = AD_CONFIG_DEFAULTS) {
  const out: AdConfig = { ...defaults }
  const target = out as unknown as Record<string, number | boolean>
  for (const key of Object.keys(defaults) as (keyof AdConfig)[]) {
    const raw = values[key]?.trim()
    if (!raw) continue
    if (typeof defaults[key] === "boolean") {
      if (raw === "true" || raw === "false") target[key] = raw === "true"
    } else {
      const n = Number(raw)
      if (Number.isFinite(n) && n >= 0) target[key] = n
    }
  }
  return out
}

/** Whether a counter (1-based) has reached an "every Nth" trigger. 0 means never. */
export function countReached(count: number, every: number): boolean {
  return every > 0 && count >= every
}

/**
 * Screens an app-open ad must never cover on the way back: the live match, the call-up,
 * a draw and the federation's review are the middle of something.
 */
const NO_APP_OPEN = [/^\/match\//, /^\/squad\/callup/, /^\/draw\//, /^\/career\/review\//]

/** Whether coming back to this route may show an app-open ad. */
export function appOpenAllowedOn(path: string): boolean {
  return !NO_APP_OPEN.some((re) => re.test(path))
}
