import { describe, expect, it } from "vitest"
import {
  AD_CONFIG_DEFAULTS,
  appOpenAllowedOn,
  countReached,
  fullscreenAllowed,
  parseAdConfig,
} from "@/shared/lib/adPolicy"

describe("appOpenAllowedOn", () => {
  it("never covers a match, the call-up, a draw or a review", () => {
    for (const path of ["/match/f1", "/squad/callup", "/draw/wc/groups", "/career/review/x"])
      expect(appOpenAllowedOn(path)).toBe(false)
    for (const path of ["/home", "/squad", "/squad/tactics", "/report/f1"])
      expect(appOpenAllowedOn(path)).toBe(true)
  })
})

const MIN = 60_000
const cfg = { ad_min_gap_minutes: 4, ad_grace_minutes: 15 }

describe("fullscreenAllowed", () => {
  it("holds every ad inside the grace period after the first launch", () => {
    expect(fullscreenAllowed(10 * MIN, 0, 0, cfg)).toBe(true)
    expect(fullscreenAllowed(10 * MIN, 0, 1 * MIN, cfg)).toBe(false)
    expect(fullscreenAllowed(16 * MIN, 0, 1 * MIN, cfg)).toBe(true)
  })

  it("keeps the gap between two ads", () => {
    expect(fullscreenAllowed(100 * MIN, 97 * MIN, 0, cfg)).toBe(false)
    expect(fullscreenAllowed(101 * MIN, 97 * MIN, 0, cfg)).toBe(true)
  })
})

describe("parseAdConfig", () => {
  it("overrides known keys of the right type only", () => {
    const out = parseAdConfig({
      ad_match_end_every: "5",
      ad_review_end: "false",
      ad_grace_minutes: "-3",
      ad_min_gap_minutes: "abc",
      ad_new_game_every: "yes",
      unknown: "1",
    })
    expect(out.ad_match_end_every).toBe(5)
    expect(out.ad_review_end).toBe(false)
    expect(out.ad_grace_minutes).toBe(AD_CONFIG_DEFAULTS.ad_grace_minutes)
    expect(out.ad_min_gap_minutes).toBe(AD_CONFIG_DEFAULTS.ad_min_gap_minutes)
    expect(out.ad_new_game_every).toBe(AD_CONFIG_DEFAULTS.ad_new_game_every)
    expect(out).not.toHaveProperty("unknown")
  })
})

describe("countReached", () => {
  it("fires from the Nth count on, and never when off", () => {
    expect(countReached(2, 3)).toBe(false)
    expect(countReached(3, 3)).toBe(true)
    expect(countReached(4, 3)).toBe(true)
    expect(countReached(10, 0)).toBe(false)
  })
})
