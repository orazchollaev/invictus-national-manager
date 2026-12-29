import { describe, expect, it } from "vitest"
import playerRows from "@/domain/static/players.json"
import { CALENDAR } from "@/domain/calendar/revision"
import { refreshObjectives } from "@/domain/career/career"
import { competitionDef, competitionDefs, COMPETITION_DEFS } from "@/domain/competition/defs"
import { createInstance } from "@/domain/competition/runtime"
import { createWorld, type PlayerRow } from "@/domain/world/create"
import { World } from "@/domain/world/world"
import { statics } from "@/shared/lib/statics"

/**
 * A career keeps the tournament calendar it began with: what was announced later (dates,
 * hosts, formats) is only for careers begun since.
 */
const fresh = createWorld(
  { seed: 4, start: "2026-09-01", managerName: "C", nationality: "TUR", nationId: "TUR" },
  statics(),
  playerRows as unknown as Record<string, PlayerRow[]>
)
/** The same day as saved before there was more than one calendar. */
const saved = structuredClone(fresh.state)
delete saved.calendar
saved.competitions = {}
saved.fixtures = {}
const before = new World(saved, statics())
before.ensureCompetitions()

const editions = (id: string, of: { calendar?: number }) =>
  competitionDef(id, of).editions(2026, 2036)
const dates = (w: World, id: string, year: number) => {
  const inst = createInstance(competitionDef(id, w.state), year, w.ctx())
  return [inst.start, inst.end]
}

describe("the tournament calendar", () => {
  it("is the latest for a new career and none for an older save", () => {
    expect(fresh.state.calendar).toBe(CALENDAR)
    expect(before.state.calendar).toBeUndefined()
    expect(competitionDefs({}).map((d) => d.id)).toEqual(COMPETITION_DEFS.map((d) => d.id))
  })

  // [competition, edition, dates in an older save, dates in a new career]
  it.each([
    ["asian-cup", 2027, "2027-01-07", "2027-12-23", "2028-01-21"],
    ["wc", 2030, "2030-06-11", "2030-06-08", "2030-07-21"],
    ["gold-cup", 2027, "2027-06-17", "2027-06-17", "2027-07-11"],
    ["copa", 2028, "2028-06-20", "2028-06-09", "2028-07-09"],
    ["euro", 2028, "2028-06-09", "2028-06-09", "2028-07-09"],
    ["ofc-cup", 2028, "2028-06-14", "2028-07-03", "2028-07-16"],
    ["gulf-cup", 2026, "2026-12-12", "2026-09-23", "2026-10-06"],
    ["gulf-cup", 2028, "2028-12-12", "2028-12-09", "2028-12-22"],
    ["pacific-games", 2027, "2027-11-24", "2027-07-24", "2027-08-06"],
  ])("moves %s %i for new careers only", (id, year, was, start, end) => {
    expect(dates(before, id, year)[0]).toBe(was)
    expect(dates(fresh, id, year)).toEqual([start, end])
  })

  it("moves whole editions for new careers only", () => {
    const now = fresh.state
    expect(editions("asian-cup", {})).toEqual([2027, 2031, 2035])
    expect(editions("asian-cup", now)).toEqual([2027, 2032, 2036])
    expect(editions("asian-cupq", {})).toEqual([2031, 2035])
    expect(editions("asian-cupq", now)).toEqual([2032, 2036])
    expect(editions("e1", {})[0]).toBe(2027)
    expect(editions("e1", now)[0]).toBe(2028)
    expect(editions("saff", {})[0]).toBe(2027)
    expect(editions("saff", now).slice(0, 2)).toEqual([2026, 2027])
    expect(editions("waff", {})).toEqual([2027, 2031, 2035])
    expect(editions("waff", now)).toEqual([])
  })

  it("starts Asia's World Cup qualifying in March 2027, or in October", () => {
    expect(dates(fresh, "wcq-afc", 2030)[0].slice(0, 7)).toBe("2027-03")
    expect(dates(before, "wcq-afc", 2030)[0] >= "2027-09-28").toBe(true)
  })

  it("plays the Gulf Cup inside the FIFA window in 2026 only", () => {
    const off = (year: number) =>
      createInstance(competitionDef("gulf-cup", fresh.state), year, fresh.ctx()).offWindow
    expect([off(2026), off(2028)]).toEqual([false, true])
  })

  it("awards the hosts announced since to new careers only", () => {
    const hosts = (w: World, id: string) => w.state.competitions[id]?.hosts
    expect(hosts(fresh, "copa-2028")).toEqual(["USA"])
    expect(hosts(fresh, "gulf-cup-2028")).toEqual(["IRQ"])
    expect(hosts(fresh, "cafa-2027")).toEqual(["TKM", "UZB"])
    expect(before.def(hosts(before, "copa-2028")![0]).confed).toBe("CONMEBOL")
    expect(before.ctx().awardedHosts["copa-2028"]).toBeUndefined()
  })

  it("asks an Asian nation to reach the Asian Cup its qualifying leads to", () => {
    for (const [calendar, year] of [
      [CALENDAR, 2032],
      [undefined, 2031],
    ] as const) {
      const state = structuredClone(calendar ? fresh.state : before.state)
      state.career.nationId = "JPN"
      state.career.objectives = []
      const w = new World(state, statics())
      refreshObjectives(w)
      const asked = w.state.career.objectives.find((o) => o.target === "asian-cup")
      expect(asked?.targetYear).toBe(year)
    }
  })

  it("does not drop an older save's editions the latest calendar no longer has", () => {
    expect(before.state.competitions["asian-cup-2031"]).toBeDefined()
    const again = new World(structuredClone(before.state), statics())
    for (const id of ["asian-cup-2031", "e1-2027", "waff-2027"])
      expect(again.state.competitions[id], id).toBeDefined()
    expect(fresh.state.competitions["asian-cup-2032"]).toBeDefined()
  })
})
