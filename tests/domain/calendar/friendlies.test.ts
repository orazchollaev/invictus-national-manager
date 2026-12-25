import { describe, expect, it } from "vitest"
import nations from "@/domain/static/nations.json"
import clubRows from "@/domain/static/clubs.json"
import playerRows from "@/domain/static/players.json"
import type { NationDef } from "@/domain/core/types"
import { clubsFromRows, createWorld, type ClubRow, type PlayerRow } from "@/domain/world/create"
import { World } from "@/domain/world/world"
import type { WorldState } from "@/domain/world/types"
import { playMatch } from "@/domain/match/engine"
import { windowsForYear } from "@/domain/calendar/windows"
import { addDays } from "@/domain/calendar/dates"
import { tournamentTeams } from "@/domain/competition/runtime"

const statics = () => ({
  nations: nations as NationDef[],
  clubs: clubsFromRows(clubRows as ClubRow[]),
})

function newWorld(nationId = "TUR", seed = 21) {
  return createWorld(
    { seed, start: "2026-09-01", managerName: "Test", nationality: nationId, nationId },
    statics(),
    playerRows as unknown as Record<string, PlayerRow[]>
  )
}

function opponents(w: World, id: string) {
  return Object.values(w.state.fixtures)
    .filter((f) => f.compId === "friendly" && (f.home === id || f.away === id))
    .map((f) => (f.home === id ? f.away : f.home))
}

describe("friendly opponents", () => {
  it("vary from window to window", { timeout: 300000 }, () => {
    const w = newWorld("TUR")
    w.state.career.nationId = null
    for (let i = 0; i < 4 * 365; i++) w.nextDay()
    const ratios: number[] = []
    for (const id of ["TUR", "JPN", "BRA", "MAR", "USA", "NZL", "SCO", "EGY"]) {
      const opps = opponents(w, id)
      if (opps.length < 4) continue
      ratios.push(new Set(opps).size / opps.length)
    }
    const mean = ratios.reduce((a, b) => a + b, 0) / ratios.length
    expect(ratios.length).toBeGreaterThan(4)
    expect(mean).toBeGreaterThanOrEqual(0.7)
  })

  it("are arranged for the user without asking him", { timeout: 300000 }, () => {
    const w = newWorld("TUR")
    const kinds = new Set<string>()
    for (let g = 0; g < 400 && w.state.date < "2028-09-01"; g++) {
      w.state.career.confidence = 80
      const i = w.advance(30)
      kinds.add(i.kind)
      if (w.settle(i)) continue
      if (i.kind === "callup") w.aiCallUp(i.nationId, i.squadFor)
      else if (i.kind === "match") {
        const f = w.state.fixtures[i.fixtureId]
        w.applyReport(
          f,
          playMatch(w.matchSetup(f, w.aiSheet(f.home, f), w.aiSheet(f.away, f))),
          true
        )
      }
    }
    expect(kinds.has("friendly")).toBe(false)
    expect(w.state.pendingFriendly).toBeUndefined()
    const opps = opponents(w, "TUR")
    expect(opps.length).toBeGreaterThanOrEqual(3)
    expect(new Set(opps).size / opps.length).toBeGreaterThanOrEqual(0.7)
  })

  it("left waiting for a pick in an old save are booked on load", () => {
    const w = newWorld("TUR")
    const state = JSON.parse(JSON.stringify(w.state)) as WorldState
    const slot = "2027-03-25"
    state.pendingFriendly = [
      {
        slot,
        options: ["AUT", "BRA", "BHR", "URU"].map((id, i) => ({
          nationId: id,
          tag: "Evenly matched",
          home: i === 0,
        })),
      },
    ]
    const loaded = new World(state, statics())
    expect(loaded.state.pendingFriendly).toBeUndefined()
    const mine = loaded.fixturesOn(slot).find((f) => f.home === "TUR" || f.away === "TUR")
    expect(mine && [mine.home, mine.away].sort()).toEqual(["AUT", "TUR"])
    // Two of those passed over still play each other.
    const others = ["BRA", "BHR", "URU"].filter((id) =>
      loaded.fixturesOn(slot).some((f) => f.home === id || f.away === id)
    )
    expect(others).toHaveLength(2)
  })

  it("are never booked for teams still in a tournament under way", () => {
    const w = newWorld("TUR")
    const win = windowsForYear(2026).find((x) => x.start === "2026-11-09")!
    // Strong teams with nothing else on in that window.
    const playing = new Set(
      Object.values(w.state.fixtures)
        .filter((f) => f.date >= win.start && f.date <= win.end)
        .flatMap((f) => [f.home, f.away])
    )
    const teams = Object.keys(w.state.nations)
      .filter((id) => !playing.has(id) && id !== "TUR")
      .sort((a, b) => w.state.nations[b].points - w.state.nations[a].points)
      .slice(0, 8)
    w.state.competitions["test-cup"] = {
      id: "test-cup",
      defId: "arab-cup",
      name: "Test Cup",
      short: "Test",
      year: 2026,
      confed: "FIFA",
      kind: "continental",
      hosts: [],
      offWindow: false,
      status: "active",
      start: win.slots[0],
      end: addDays(win.end, 10),
      stages: [
        {
          key: "groups",
          name: "Group Stage",
          kind: "groups",
          status: "active",
          groups: [{ name: "A", teams, fixtures: [] }],
        },
      ],
      outcome: {},
    }
    const cup = w.state.competitions["test-cup"]
    // Its last days count too: a final can still be put back a day or two.
    expect(tournamentTeams({ ...cup, end: addDays(win.end, -2) }, win.end)).toEqual(teams)
    w.arrangeFriendlies(win)
    const booked = Object.values(w.state.fixtures).filter(
      (f) => f.compId === "friendly" && win.slots.includes(f.date)
    )
    expect(booked.length).toBeGreaterThan(10)
    for (const f of booked) {
      expect(teams).not.toContain(f.home)
      expect(teams).not.toContain(f.away)
    }
  })
})
