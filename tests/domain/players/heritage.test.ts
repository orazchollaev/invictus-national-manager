import { describe, expect, it } from "vitest"
import nations from "@/domain/static/nations.json"
import clubRows from "@/domain/static/clubs.json"
import playerRows from "@/domain/static/players.json"
import type { NationDef } from "@/domain/core/types"
import { clubsFromRows, createWorld, type ClubRow, type PlayerRow } from "@/domain/world/create"
import { World } from "@/domain/world/world"
import { ageOn } from "@/domain/players/ability"
import {
  approach,
  approachChance,
  canSwitchTo,
  eligibleFor,
  primaryCultures,
  rivalsCourt,
  tieAfterMatch,
} from "@/domain/players/heritage"

const statics = () => ({
  nations: nations as NationDef[],
  clubs: clubsFromRows(clubRows as ClubRow[]),
})

function newWorld(nationId: string) {
  return createWorld(
    { seed: 5, start: "2026-09-01", managerName: "Test", nationality: nationId, nationId },
    statics(),
    playerRows as unknown as Record<string, PlayerRow[]>
  )
}

describe("dual nationals", () => {
  it("links a diaspora to the nations of its culture", () => {
    const primary = primaryCultures(nations as NationDef[])
    expect(primary.get("turkish")).toContain("TUR")
    expect(primary.get("maghreb")).toEqual(expect.arrayContaining(["MAR", "ALG"]))
  })

  it("gives some players of a mixed nation a second country, never their own", () => {
    const w = newWorld("TUR")
    const ger = w.pool("GER")
    const dual = ger.filter((p) => p.eligible?.length)
    expect(dual.length).toBeGreaterThan(0)
    expect(dual.length).toBeLessThan(ger.length / 2)
    for (const p of dual) expect(p.eligible).not.toContain("GER")
    // A single-culture nation has nobody abroad to give.
    expect(w.pool("MAR").every((p) => !p.eligible?.length)).toBe(true)
  })

  it("ties a player with a competitive match, not a friendly", () => {
    const w = newWorld("TUR")
    const p = w.playerList().find((x) => x.eligible?.length && !x.tied)!
    const to = p.eligible![0]
    tieAfterMatch(p, false)
    expect(canSwitchTo(p, to)).toBe(true)
    tieAfterMatch(p, true)
    expect(canSwitchTo(p, to)).toBe(false)
  })

  it("lists the untied players eligible for his nation, and moves one who says yes", () => {
    const w = newWorld("MAR")
    const list = eligibleFor(w, "MAR")
    expect(list.length).toBeGreaterThan(0)
    const p = list[0]
    const from = p.nationId
    const chance = approachChance(w, p, "MAR")
    expect(chance).toBeGreaterThan(0)
    expect(chance).toBeLessThan(1)
    // Make the case until one says yes, then check he moved pools.
    let joined = false
    for (const q of list.slice(0, 30)) {
      if (approach(w, q.id)?.yes) {
        joined = true
        expect(q.nationId).toBe("MAR")
        expect(w.pool("MAR").some((x) => x.id === q.id)).toBe(true)
        break
      }
    }
    expect(joined).toBe(true)
    // A second approach to the same player waits.
    if (p.nationId === from) expect(approach(w, p.id)).toBeNull()
  })

  it("loses an untied youngster he never calls up to the other nation", () => {
    const w = newWorld("GER")
    const young = w.pool("GER").filter((p) => p.eligible?.length && !p.tied && !p.lastCall)
    for (const p of young) p.born = "2006-01-01"
    // Courted every year until someone goes, as long as anyone is left to court.
    for (let y = 0; y < 15 && w.pool("GER").some((p) => young.includes(p)); y++) rivalsCourt(w)
    expect(young.some((p) => p.nationId !== "GER")).toBe(true)
  })

  it("gives an old save its dual nationals once, taking capped players as tied", () => {
    const w = newWorld("TUR")
    const s = w.state
    delete s.heritage
    for (const p of Object.values(s.players)) {
      delete p.eligible
      delete p.tied
    }
    const again = new World(s, statics())
    const capped = again.playerList().filter((p) => p.caps > 0)
    expect(capped.every((p) => p.tied)).toBe(true)
    expect(again.playerList().some((p) => p.eligible?.length)).toBe(true)
    expect(again.state.heritage).toBe(2)
  })

  it("ties every nation's established internationals from the start, banned nations' too", () => {
    const w = newWorld("TUR")
    const top = (id: string) =>
      w
        .pool(id)
        .filter((p) => ageOn(p.born, w.state.date) >= 21)
        .sort((a, b) => b.ca - a.ca)
        .slice(0, 20)
    for (const id of ["FRA", "GER", "RUS"]) expect(top(id).every((p) => p.tied)).toBe(true)
    // The young and the fringe can still choose.
    expect(w.playerList().some((p) => p.eligible?.length && !p.tied)).toBe(true)
  })

  it("ties the established internationals of a save from before, once", () => {
    const w = newWorld("TUR")
    const s = w.state
    s.heritage = 1
    for (const p of Object.values(s.players)) p.tied = p.caps > 0
    const again = new World(s, statics())
    const best = again.pool("FRA").sort((a, b) => b.ca - a.ca)[0]
    expect(best.tied).toBe(true)
    expect(again.state.heritage).toBe(2)
  })
})
