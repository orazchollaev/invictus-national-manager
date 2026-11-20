import { describe, expect, it } from "vitest"
import type { MatchEvent } from "@/engine/match/types"
import { momentum, scoreAt } from "@/modules/match/utils/momentum"

const ev = (minute: number, kind: MatchEvent["kind"], side: MatchEvent["side"]): MatchEvent => ({
  minute,
  kind,
  side,
})

describe("momentum", () => {
  it("is level with nothing happening", () => {
    expect(momentum([])).toBe(0)
    expect(momentum([ev(1, "kickoff", null)])).toBe(0)
  })

  it("leans to the side attacking and stays within −1…1", () => {
    const home = [ev(10, "attack", "home"), ev(11, "shot-saved", "home"), ev(12, "goal", "home")]
    expect(momentum(home)).toBeGreaterThan(0.5)
    expect(momentum(home)).toBeLessThanOrEqual(1)
    const away = home.map((e) => ({ ...e, side: "away" as const }))
    expect(momentum(away)).toBeCloseTo(-momentum(home))
  })

  it("forgets what happened more than ten minutes ago", () => {
    const evs = [ev(5, "goal", "home"), ev(30, "attack", "away")]
    expect(momentum(evs)).toBeLessThan(0)
  })
})

describe("scoreAt", () => {
  it("counts goals up to the minute, own goals for the side they count for", () => {
    const evs = [
      { m: 10, k: "g" as const, s: 0 as const },
      { m: 40, k: "og" as const, s: 1 as const },
      { m: 50, k: "y" as const, s: 1 as const },
      { m: 80, k: "pg" as const, s: 0 as const },
    ]
    expect(scoreAt(evs, 5)).toEqual([0, 0])
    expect(scoreAt(evs, 45)).toEqual([1, 1])
    expect(scoreAt(evs, 90)).toEqual([2, 1])
    expect(scoreAt(undefined, 90)).toEqual([0, 0])
  })
})
