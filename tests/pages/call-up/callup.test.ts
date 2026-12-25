import { describe, expect, it } from "vitest"
import { makePlayer } from "@tests/domain/helpers"
import type { Player, Position } from "@/domain/core/types"
import { autoFill, depthCounts, depthStatus } from "@/pages/call-up/utils/callup"

const date = "2026-09-24"

function pool(): Player[] {
  const out: Player[] = []
  const add = (pos: Position, n: number) => {
    for (let i = 0; i < n; i++) out.push(makePlayer(`${pos}${i}`, pos, 60 + i))
  }
  add("GK", 5)
  add("CB", 10)
  add("CM", 10)
  add("ST", 10)
  return out
}

describe("depthStatus", () => {
  it("wants exactly three keepers and outfield lines near the staff's shape", () => {
    expect(depthStatus("GK", 2)).toBe("low")
    expect(depthStatus("GK", 3)).toBe("ok")
    expect(depthStatus("GK", 4)).toBe("high")
    expect(depthStatus("DEF", 9)).toBe("ok")
    expect(depthStatus("DEF", 5)).toBe("low")
    expect(depthStatus("FWD", 10)).toBe("high")
  })
})

describe("autoFill", () => {
  it("keeps every player already picked and fills to 26", () => {
    const p = pool()
    const mine = ["CB0", "ST0"]
    const out = autoFill(p, mine, date, () => true)
    expect(out).toHaveLength(26)
    for (const id of mine) expect(out).toContain(id)
  })

  it("follows the staff's shape and never takes a fourth keeper", () => {
    const p = pool()
    const byId = new Map(p.map((x) => [x.id, x]))
    const c = depthCounts(
      autoFill(p, [], date, () => true),
      (id) => byId.get(id)
    )
    expect(c.GK).toBe(3)
    expect(c.DEF).toBeGreaterThanOrEqual(9)
    expect(c.MID).toBeGreaterThanOrEqual(8)
  })

  it("skips players who cannot come and puts promised ones first", () => {
    const p = pool()
    const out = autoFill(p, [], date, (x) => x.id !== "ST9", ["CM0"])
    expect(out).not.toContain("ST9")
    expect(out).toContain("CM0")
  })
})
