import { describe, expect, it } from "vitest"
import { levelSetup } from "@tests/domain/helpers"
import { createMatch } from "@/domain/match/engine"
import { suggestSubs } from "@/pages/match/utils/subs"

function side() {
  const m = createMatch(levelSetup(70, 70, 1))
  return m.home
}

describe("suggestSubs", () => {
  it("suggests nothing for a fresh side", () => {
    expect(suggestSubs(side(), {}, 30, 5)).toEqual([])
  })

  it("takes off the injured first, then the tired, each for a different player", () => {
    const s = side()
    const hurt = s.pitch.find((p) => p.slot === "ST")!
    const tired = s.pitch.find((p) => p.slot === "CB")!
    hurt.injured = true
    tired.stamina = 20
    tired.eff = tired.base * 0.6
    const out = suggestSubs(s, {}, 70, 5)
    expect(out[0]).toMatchObject({ outId: hurt.id, reason: "injured" })
    expect(out[1]).toMatchObject({ outId: tired.id, reason: "tired" })
    expect(new Set(out.map((x) => x.inId)).size).toBe(out.length)
  })

  it("keeps to the substitutions left", () => {
    const s = side()
    for (const p of s.pitch) if (p.slot !== "GK") p.injured = true
    expect(suggestSubs(s, {}, 70, 2)).toHaveLength(2)
    expect(suggestSubs(s, {}, 70, 0)).toEqual([])
  })

  it("only swaps a keeper for a keeper, and only when he is hurt", () => {
    const s = side()
    const gk = s.pitch.find((p) => p.slot === "GK")!
    gk.stamina = 10
    expect(suggestSubs(s, {}, 80, 5).some((x) => x.outId === gk.id)).toBe(false)
    gk.injured = true
    const out = suggestSubs(s, {}, 80, 5)
    const pick = out.find((x) => x.outId === gk.id)!
    expect(s.bench.find((b) => b.id === pick.inId)!.natural).toBe("GK")
  })

  it("flags a poor game only after the break", () => {
    const s = side()
    const p = s.pitch.find((x) => x.slot !== "GK")!
    p.eff = p.base * 0.8
    expect(suggestSubs(s, { [p.id]: 5.2 }, 30, 5)).toEqual([])
    expect(suggestSubs(s, { [p.id]: 5.2 }, 60, 5)[0]).toMatchObject({ outId: p.id, reason: "poor" })
  })
})
