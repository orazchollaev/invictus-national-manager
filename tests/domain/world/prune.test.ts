import { beforeAll, describe, expect, it } from "vitest"
import nations from "@/domain/static/nations.json"
import clubRows from "@/domain/static/clubs.json"
import playerRows from "@/domain/static/players.json"
import type { NationDef } from "@/domain/core/types"
import { clubsFromRows, createWorld, type ClubRow, type PlayerRow } from "@/domain/world/create"
import { pruneOldFixtures, slimOldReports } from "@/domain/world/prune"
import { groupStandings } from "@/domain/competition/tables"
import { World } from "@/domain/world/world"

let world: World

beforeAll(() => {
  const statics = { nations: nations as NationDef[], clubs: clubsFromRows(clubRows as ClubRow[]) }
  world = createWorld(
    { seed: 5, start: "2026-09-01", managerName: "Test", nationality: "ESP", nationId: "ESP" },
    statics,
    playerRows as unknown as Record<string, PlayerRow[]>
  )
})

describe("old fixtures", () => {
  it("keeps the user's matches and recent ones, drops old finished ones", () => {
    const s = world.state
    const f = Object.values(s.fixtures)[0]
    const mine = {
      ...f,
      id: "mine",
      home: "ESP",
      away: "FRA",
      date: "2010-01-01",
      compId: "friendly",
      result: { h: 1, a: 0 },
    }
    const old = {
      ...f,
      id: "old",
      home: "BRA",
      away: "ARG",
      date: "2010-01-01",
      compId: "friendly",
      result: { h: 2, a: 2 },
    }
    const recent = { ...old, id: "recent", date: s.date }
    for (const x of [mine, old, recent]) s.fixtures[x.id] = x
    world.reindex()
    expect(pruneOldFixtures(world)).toBeGreaterThanOrEqual(1)
    expect(s.fixtures.old).toBeUndefined()
    expect(s.fixtures.mine).toBeDefined()
    expect(s.fixtures.recent).toBeDefined()
    expect(world.fixturesOf("BRA").some((x) => x.id === "old")).toBe(false)
    expect(world.fixturesOf("ESP").some((x) => x.id === "mine")).toBe(true)
  })

  it("finds a nation's fixtures in date order from the index", () => {
    const list = world.fixturesOf("ESP")
    expect(list.length).toBeGreaterThan(0)
    for (let i = 1; i < list.length; i++) expect(list[i - 1].date <= list[i].date).toBe(true)
  })

  it("keeps a group's final table once its matches are gone", () => {
    const s = world.state
    const base = Object.values(s.fixtures)[0]
    const games: [string, string, number, number][] = [
      ["EST", "LVA", 2, 0],
      ["LTU", "EST", 1, 1],
      ["LVA", "LTU", 0, 3],
    ]
    const ids = games.map(([home, away, h, a], i) => {
      const id = "baltic-2010:groups:" + i
      s.fixtures[id] = {
        ...base,
        id,
        compId: "baltic-2010",
        date: "2010-06-1" + i,
        home,
        away,
        result: { h, a },
      }
      return id
    })
    s.competitions["baltic-2010"] = {
      id: "baltic-2010",
      defId: "baltic",
      name: "Baltic Cup 2010",
      short: "Baltic Cup",
      year: 2010,
      confed: "UEFA",
      kind: "regional",
      hosts: [],
      offWindow: true,
      status: "done",
      start: "2010-06-10",
      end: "2010-06-12",
      stages: [
        {
          key: "groups",
          name: "Group Stage",
          kind: "groups",
          status: "done",
          groups: [{ name: "A", teams: ["EST", "LVA", "LTU"], fixtures: ids }],
        },
      ],
      outcome: { winner: "LTU" },
    }
    world.reindex()
    pruneOldFixtures(world)
    for (const id of ids) expect(s.fixtures[id]).toBeUndefined()
    const group = s.competitions["baltic-2010"].stages[0].groups![0]
    const rows = groupStandings(group, (id) => s.fixtures[id])
    expect(rows.map((r) => [r.team, r.pts, r.gd])).toEqual([
      ["LTU", 4, 3],
      ["EST", 4, 2],
      ["LVA", 0, -5],
    ])
  })
})

describe("old match reports", () => {
  it("slims the user's reports after two seasons, keeping lines, stats and key moments", () => {
    const s = world.state
    const f = { ...Object.values(s.fixtures)[0], id: "slim-me", date: "2015-01-01" }
    s.fixtures[f.id] = f
    s.reports[f.id] = {
      result: { home: 1, away: 0, ht: [0, 0] },
      stats: [{} as never, {} as never],
      lines: [{ playerId: "x" } as never],
      events: [
        { minute: 10, kind: "attack", side: "home", lane: "left" },
        { minute: 11, kind: "shot-wide", side: "home", lane: "left", xg: 0.1 },
        { minute: 30, kind: "goal", side: "home", playerId: "x", lane: "centre", xg: 0.4 },
        { minute: 50, kind: "yellow", side: "away", playerId: "y" },
      ],
    }
    const fresh = { ...f, id: "slim-recent", date: s.date }
    s.fixtures[fresh.id] = fresh
    s.reports[fresh.id] = { ...s.reports[f.id], events: [...s.reports[f.id].events] }
    expect(slimOldReports(world)).toBeGreaterThanOrEqual(1)
    const r = s.reports[f.id]
    expect(r.slim).toBe(true)
    expect(r.events.map((e) => e.kind)).toEqual(["goal", "yellow"])
    expect(r.events[0].xg).toBeUndefined()
    expect(r.lanes?.home.left).toBe(2)
    expect(r.lines).toHaveLength(1)
    expect(s.reports[fresh.id].slim).toBeUndefined()
    expect(s.reports[fresh.id].events).toHaveLength(4)
  })
})

describe("player history", () => {
  it("keeps every season for internationals and the user's own, a few for the rest", () => {
    const s = world.state
    const seasons = (n: number) =>
      Array.from({ length: n }, (_, i) => ({
        season: 2000 + i,
        ca: 50,
        clubId: "x",
        caps: 0,
        goals: 0,
      }))
    const players = Object.values(s.players)
    const [unknown, capped] = players.filter((p) => p.nationId !== "ESP")
    const mine = players.find((p) => p.nationId === "ESP")!
    unknown.caps = 0
    capped.caps = 3
    mine.caps = 0
    for (const p of [unknown, capped, mine]) p.history = seasons(25)
    const again = new World(s, {
      nations: nations as NationDef[],
      clubs: clubsFromRows(clubRows as ClubRow[]),
    })
    expect(again.state.players[unknown.id].history.map((h) => h.season)).toEqual([
      2021, 2022, 2023, 2024,
    ])
    expect(again.state.players[capped.id].history).toHaveLength(25)
    expect(again.state.players[mine.id].history).toHaveLength(25)
  })
})
