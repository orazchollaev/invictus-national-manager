import { describe, expect, it } from "vitest"
import { FORMATIONS } from "@/domain/match/formations"
import type { SheetSlot } from "@/domain/match/types"
import { makePlayer } from "@tests/domain/helpers"
import {
  carryFormation,
  lineStrength,
  lineupDiff,
  placePlayer,
  swapSlots,
} from "@/pages/tactics/utils/lineup"

const f442 = FORMATIONS["4-4-2"]
const f532 = FORMATIONS["5-3-2"]

function empty(positions = f442): SheetSlot[] {
  return positions.map((pos) => ({ playerId: "", pos }))
}

describe("carryFormation", () => {
  it("keeps players, one entry per slot", () => {
    const xi = empty()
    xi[f442.indexOf("ST")] = { playerId: "a", pos: "ST" }
    const out = carryFormation(xi, FORMATIONS["4-3-3"])
    expect(out).toHaveLength(11)
    expect(out[FORMATIONS["4-3-3"].indexOf("ST")]).toEqual({ playerId: "a", pos: "ST" })
  })

  it("gives each slot the position of the new shape", () => {
    const xi = empty()
    xi[4] = { playerId: "a", pos: "LB" }
    const out = carryFormation(xi, f532)
    expect(out[4].pos).toBe("CB")
    expect(out[4].playerId).toBe("a")
  })

  it("pads a short eleven with empty slots", () => {
    const out = carryFormation([], f442)
    expect(out).toHaveLength(11)
    expect(out.every((s) => s.playerId === "")).toBe(true)
  })
})

describe("placePlayer", () => {
  it("puts a player in a slot", () => {
    const out = placePlayer(empty(), f442, 9, "a")
    expect(out[9]).toEqual({ playerId: "a", pos: "ST" })
  })

  it("replaces whoever was there", () => {
    let xi = placePlayer(empty(), f442, 9, "a")
    xi = placePlayer(xi, f442, 9, "b")
    expect(xi[9]).toEqual({ playerId: "b", pos: "ST" })
  })

  it("swaps two players who are both in the eleven", () => {
    let xi = placePlayer(empty(), f442, 9, "a")
    xi = placePlayer(xi, f442, 10, "b")
    xi = placePlayer(xi, f442, 10, "a")
    expect(xi[10].playerId).toBe("a")
    expect(xi[9].playerId).toBe("b")
  })

  it("puts the same player in the same slot again", () => {
    let xi = placePlayer(empty(), f442, 9, "a")
    xi = placePlayer(xi, f442, 9, "a")
    expect(xi[9].playerId).toBe("a")
  })

  it("never changes the input", () => {
    const xi = empty()
    placePlayer(xi, f442, 9, "a")
    expect(xi.every((s) => s.playerId === "")).toBe(true)
  })
})

describe("swapSlots", () => {
  it("swaps two players, or moves one into an empty slot", () => {
    let xi = placePlayer(empty(), f442, 9, "a")
    xi = placePlayer(xi, f442, 1, "b")
    const out = swapSlots(xi, f442, 9, 1)
    expect(out[9]).toEqual({ playerId: "b", pos: "ST" })
    expect(out[1]).toEqual({ playerId: "a", pos: "RB" })
    const moved = swapSlots(xi, f442, 9, 10)
    expect(moved[9].playerId).toBe("")
    expect(moved[10].playerId).toBe("a")
  })
})

describe("lineStrength", () => {
  const sharp = { form: 0, sharp: 70, morale: 60 }
  it("averages each line and counts players out of position", () => {
    const players = f442.map((pos, i) => makePlayer(`p${i}`, pos, 70, sharp))
    players[9] = makePlayer("cb", "CB", 70, sharp)
    const s = lineStrength(players, f442)
    expect(s.GK.value).toBeCloseTo(70)
    expect(s.DEF.value).toBeCloseTo(70)
    expect(s.FWD.offPosition).toBe(1)
    expect(s.FWD.value!).toBeLessThan(70)
  })

  it("leaves an empty line empty", () => {
    expect(lineStrength([], f442).MID.value).toBeNull()
  })
})

describe("lineupDiff", () => {
  it("lists who comes in, drops out and moves", () => {
    let before = placePlayer(empty(), f442, 9, "a")
    before = placePlayer(before, f442, 1, "b")
    let after = placePlayer(empty(), f442, 4, "a")
    after = placePlayer(after, f442, 10, "c")
    expect(lineupDiff(before, after)).toEqual({ in: ["c"], out: ["b"], moved: ["a"] })
  })
})
