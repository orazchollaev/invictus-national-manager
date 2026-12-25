import { describe, expect, it } from "vitest"
import { makeRng } from "@/domain/core/rng"
import {
  ERA_TUNING,
  driftTrend,
  generationBoost,
  rollGeneration,
  wonderChance,
  youthBand,
} from "@/domain/world/eras"
import { newgen } from "@/domain/players/lifecycle"
import type { NationState } from "@/domain/world/types"
import type { NationDef } from "@/domain/core/types"

const nation = () => ({ id: "X", youthLevel: 50 }) as NationState

describe("generations", () => {
  it("comes now and then, golden or lean, and rests in between", () => {
    const n = nation()
    for (let y = 2027; y < 2027 + 600; y++) rollGeneration(n, y, makeRng(y))
    // Only the last few are kept.
    expect(n.generations!.length).toBeLessThanOrEqual(ERA_TUNING.history)
    const all: NationState[] = []
    for (let seed = 0; seed < 40; seed++) {
      const m = nation()
      for (let y = 2027; y < 2127; y++) rollGeneration(m, y, makeRng(seed * 1000 + y))
      all.push(m)
    }
    const kinds = all.flatMap((m) => m.generations ?? []).map((g) => g.kind)
    const golden = kinds.filter((k) => k === "golden").length
    // Roughly one golden generation every quarter century or so, per nation.
    expect(golden / all.length).toBeGreaterThan(2)
    expect(golden / all.length).toBeLessThan(6)
    expect(kinds.length - golden).toBeGreaterThan(0)
    // Rests are respected between consecutive generations.
    for (const m of all) {
      const gs = m.generations ?? []
      for (let i = 1; i < gs.length; i++)
        expect(gs[i].from).toBeGreaterThan(gs[i - 1].until + ERA_TUNING.rest)
    }
  })

  it("lifts a golden intake and lowers a lean one", () => {
    const n = nation()
    n.generations = [{ kind: "golden", boost: 5, from: 2030, until: 2032 }]
    expect(generationBoost(n, 2029)).toBe(0)
    expect(generationBoost(n, 2031)).toBe(5)
    expect(wonderChance(n, 2031)).toBeGreaterThan(wonderChance(n, 2034))
    n.generations.push({ kind: "lean", boost: -3, from: 2040, until: 2041 })
    expect(generationBoost(n, 2040)).toBe(-3)
  })

  it("shows in the youngsters a golden intake turns out", () => {
    const def = { id: "X", youthLevel: 50, confed: "UEFA", cultures: [["english", 1]] } as NationDef
    const clubs = new Map([["X", [["a"], ["b"], ["c"], ["d"], ["e"]]]])
    const avg = (boost: number) => {
      let sum = 0
      for (let i = 0; i < 400; i++)
        sum += newgen(`p${i}`, def, [], "2030-01-01", clubs, makeRng(i), {
          boost,
          wonder: 0.04,
        }).pa
      return sum / 400
    }
    expect(avg(5) - avg(0)).toBeGreaterThan(3.5)
  })
})

describe("eras", () => {
  it("bounds the academies in a wide band around the start", () => {
    expect(youthBand({ youthLevel: 50 })).toEqual([32, 68])
    expect(youthBand({ youthLevel: 95 })).toEqual([77, 100])
    expect(youthBand({ youthLevel: 5 })).toEqual([1, 23])
  })

  it("walks the football culture slowly within −1 … +1", () => {
    const n = nation()
    const rng = makeRng(3)
    let moved = 0
    for (let y = 0; y < 200; y++) {
      const before = n.trend ?? 0
      driftTrend(n, rng)
      expect(Math.abs(n.trend!)).toBeLessThanOrEqual(1)
      moved = Math.max(moved, Math.abs(n.trend! - before))
    }
    expect(moved).toBeLessThan(0.8)
  })
})
