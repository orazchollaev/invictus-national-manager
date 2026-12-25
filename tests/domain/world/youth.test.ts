import { describe, expect, it } from "vitest"
import nations from "@/domain/static/nations.json"
import clubRows from "@/domain/static/clubs.json"
import playerRows from "@/domain/static/players.json"
import type { NationDef } from "@/domain/core/types"
import { clubsFromRows, createWorld, type ClubRow, type PlayerRow } from "@/domain/world/create"
import { World } from "@/domain/world/world"
import type { WorldState } from "@/domain/world/types"
import { addDays } from "@/domain/calendar/dates"
import { windowAt } from "@/domain/calendar/windows"
import { ageOn } from "@/domain/players/ability"
import { makeRng } from "@/domain/core/rng"
import { YOUTH_DEFS, U20_WORLD_CUP, youthDef } from "@/domain/competition/youth/defs"
import { expectedGoals, simYouthMatch, youthWinner } from "@/domain/competition/youth/sim"
import { youthFormat, youthMatches } from "@/domain/competition/youth/runtime"
import type { YouthMatch } from "@/domain/competition/youth/types"
import { advanceYouth, youthTeams } from "@/domain/world/youth"
import { makePlayer } from "../helpers"

const statics = () => ({
  nations: nations as NationDef[],
  clubs: clubsFromRows(clubRows as ClubRow[]),
})

function newWorld(nationId = "BRA", seed = 11) {
  return createWorld(
    { seed, start: "2026-09-01", managerName: "Test", nationality: nationId, nationId },
    statics(),
    playerRows as unknown as Record<string, PlayerRow[]>
  )
}

/** Run only the youth tournaments, a day at a time, up to `last`. */
function runYouth(w: World, from: string, last: string) {
  w.state.date = from
  while (w.state.date <= last) {
    advanceYouth(w)
    w.state.date = addDays(w.state.date, 1)
  }
}

describe("youth tournaments", () => {
  it("are scheduled for 2027 outside the FIFA windows, with the real hosts", () => {
    const w = newWorld()
    const list = w.state.youth!.tournaments
    for (const def of YOUTH_DEFS) expect(list.some((t) => t.id === `${def.id}-2027`)).toBe(true)
    expect(list.every((t) => t.year % 2 === 1)).toBe(true)
    expect(list.find((t) => t.id === "u21-euro-2027")!.hosts).toEqual(["ALB", "SRB"])
    expect(list.find((t) => t.id === "u20-wc-2027")!.hosts).toEqual(["AZE", "UZB"])
    for (const t of list) {
      expect(windowAt(t.start)).toBeUndefined()
      expect(windowAt(t.end)).toBeUndefined()
      expect(t.hosts.length).toBeGreaterThan(0)
    }
    const euro = list.find((t) => t.id === "u21-euro-2027")!
    const wc = list.find((t) => t.id === "u20-wc-2027")!
    // The World Cup is drawn once Europe's tournament is over.
    expect(wc.drawDate > euro.end).toBe(true)
  })

  it("plays every edition to a winner, picks squads by age and qualifies for the World Cup", () => {
    const w = newWorld("BRA")
    runYouth(w, "2026-11-01", "2027-08-10")
    const list = w.state.youth!.tournaments.filter((t) => t.year === 2027)
    for (const t of list) {
      expect(t.status, t.id).toBe("done")
      expect(t.winner, t.id).toBeTruthy()
      expect(t.placings![0]).toBe(t.winner)
      expect(youthMatches(t).every((m) => m.r)).toBe(true)
      expect(t.stars!.some((s) => s.best)).toBe(true)
      // Only the user's squad stays in the save.
      expect(Object.keys(t.squads ?? {}).every((k) => k === "BRA")).toBe(true)
      expect(Object.keys(t.tally ?? {}).every((id) => t.squads?.BRA?.includes(id))).toBe(true)
      const def = youthDef(t.defId)!
      expect(youthTeams(t).length).toBeLessThanOrEqual(def.teams)
    }
    const sud = list.find((t) => t.defId === "u20-sudamericano")!
    expect(sud.squads?.BRA?.length).toBeGreaterThan(0)
    for (const id of sud.squads!.BRA) {
      const p = w.state.players[id]
      if (p) expect(ageOn(p.born, sud.start)).toBeLessThanOrEqual(20)
    }
    const wc = list.find((t) => t.defId === U20_WORLD_CUP)!
    const teams = youthTeams(wc)
    expect(teams).toHaveLength(24)
    expect(new Set(teams).size).toBe(24)
    // Each continental tournament's best go: at least its winner.
    for (const t of list)
      if (t.defId !== U20_WORLD_CUP && youthTeams(t).length >= 4)
        expect(teams, t.id).toContain(t.winner)
    expect(w.state.youth!.roll.length).toBe(list.length)
    // The user's youngsters made the news.
    expect(w.state.news.some((n) => n.mine && n.link?.startsWith("/youth/"))).toBe(true)
  })

  it("gives the players who took part youth minutes", () => {
    const w = newWorld("ESP")
    runYouth(w, "2027-04-01", "2027-07-10")
    const euro = w.state.youth!.tournaments.find((t) => t.id === "u21-euro-2027")!
    const ids = euro.squads?.ESP ?? []
    if (ids.length) {
      const minutes = ids.map((id) => w.state.players[id]?.u21Min ?? 0)
      expect(Math.max(...minutes)).toBeGreaterThan(0)
    }
    expect(euro.status).toBe("done")
  })

  it("schedules tournaments for a save from before they existed", () => {
    const w = newWorld()
    const state = JSON.parse(JSON.stringify(w.state)) as WorldState
    delete state.youth
    state.date = "2027-03-10"
    const loaded = new World(state, statics())
    const ids = loaded.state.youth!.tournaments.map((t) => t.id)
    // Those already under way or played are skipped; the rest of the year is set up.
    expect(ids).not.toContain("u20-sudamericano-2027")
    expect(ids).toContain("u21-euro-2027")
    expect(ids).toContain("u20-wc-2027")
    runYouth(loaded, "2027-03-10", "2027-08-10")
    const wc = loaded.state.youth!.tournaments.find((t) => t.id === "u20-wc-2027")!
    // Places with no continental tournament behind them go by youth strength.
    expect(youthTeams(wc)).toHaveLength(24)
    expect(wc.status).toBe("done")
  })
})

describe("the youth quick-sim", () => {
  const side = (prefix: string, ca: number, power: number, host = false) => ({
    squad: Array.from({ length: 16 }, (_, i) =>
      makePlayer(`${prefix}${i}`, i === 0 ? "GK" : i < 6 ? "CB" : i < 11 ? "CM" : "ST", ca)
    ),
    power,
    host,
    filler: ca - 10,
  })

  it("favours the stronger side and always settles a knockout match", () => {
    expect(expectedGoals(70, 60)).toBeGreaterThan(expectedGoals(60, 70))
    const rng = makeRng(5)
    let strong = 0
    for (let i = 0; i < 400; i++) {
      const m: YouthMatch = { d: "2027-06-20", h: "A", a: "B" }
      simYouthMatch(m, side("a", 70, 70), side("b", 58, 58), true, rng)
      const w = youthWinner(m)
      expect(w).toBeTruthy()
      if (w === "A") strong++
      expect(m.sh!.length).toBeLessThanOrEqual(m.r![0])
      expect(m.sa!.length).toBeLessThanOrEqual(m.r![1])
    }
    expect(strong).toBeGreaterThan(280)
  })

  it("is the same with the same seed", () => {
    const a: YouthMatch = { d: "2027-06-20", h: "A", a: "B" }
    const b: YouthMatch = { d: "2027-06-20", h: "A", a: "B" }
    simYouthMatch(a, side("a", 62, 62), side("b", 61, 61), false, makeRng(9))
    simYouthMatch(b, side("a", 62, 62), side("b", 61, 61), false, makeRng(9))
    expect(a).toEqual(b)
  })

  it("plays a smaller format when few can enter", () => {
    const def = youthDef("u20-ofc")!
    expect(youthFormat(def, 8)).toEqual({ groups: 2, knockout: 4 })
    expect(youthFormat(def, 5)).toEqual({ groups: 1, knockout: 2 })
  })
})
