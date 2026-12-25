import { describe, expect, it } from "vitest"
import nations from "@/domain/static/nations.json"
import clubRows from "@/domain/static/clubs.json"
import playerRows from "@/domain/static/players.json"
import { CHALLENGES, challengeOpen } from "@/domain/career/challenges"
import {
  LEGACY_POINTS,
  mergeRecords,
  recordOf,
  summarise,
  type LegacyRecord,
} from "@/domain/career/legacy"
import { compText } from "@/domain/core/text"
import type { NationDef } from "@/domain/core/types"
import { clubsFromRows, createWorld, type ClubRow, type PlayerRow } from "@/domain/world/create"

const record = (extra: Partial<LegacyRecord> = {}): LegacyRecord => ({
  id: "1",
  manager: "T",
  date: "2027-01-01",
  jobs: [{ nationId: "TUR", from: "2026-09-01", played: 5, won: 3, trophies: [] }],
  feats: ["first-win"],
  ...extra,
})
const cup = compText("wc", 2030)

describe("a manager's legacy", () => {
  it("remembers a career once it has played a match", () => {
    const w = createWorld(
      { seed: 9, start: "2026-09-01", managerName: "T", nationality: "TUR", nationId: "TUR" },
      { nations: nations as NationDef[], clubs: clubsFromRows(clubRows as ClubRow[]) },
      playerRows as unknown as Record<string, PlayerRow[]>
    )
    expect(recordOf(w)).toBeNull()
    w.state.career.history[0].played = 1
    w.state.career.history[0].trophies.push(cup)
    const r = recordOf(w)!
    expect(r).toMatchObject({ id: "9", manager: "T", jobs: [{ nationId: "TUR", trophies: [cup] }] })
    expect(r.unranked).toBeUndefined()
    w.state.career.edited = true
    expect(recordOf(w)!.unranked).toBe(true)
    expect(recordOf(w, true)!.unranked).toBe(true)
  })

  it("loses nothing when an older copy of the save is played again", () => {
    const late = record({
      date: "2031-01-01",
      jobs: [{ nationId: "TUR", from: "2026-09-01", played: 60, won: 40, trophies: [cup] }],
      feats: ["first-win", "rout"],
      challenge: { id: "minnow", nationId: "SMR", status: "won" },
    })
    const early = record({ challenge: { id: "minnow", nationId: "SMR", status: "open" } })
    const both = mergeRecords(late, early)
    expect(both.jobs).toEqual(late.jobs)
    expect(both.feats).toEqual(late.feats)
    expect(both.challenge?.status).toBe("won")
    expect(both.date).toBe("2031-01-01")
    // Seen twice, a trophy still counts once.
    expect(mergeRecords(late, late).jobs[0].trophies).toHaveLength(1)
  })

  it("adds careers up, counting each challenge and each nation once", () => {
    const won = { id: "minnow", nationId: "SMR", status: "won" } as const
    const jobs = [{ nationId: "TUR", from: "a", played: 60, won: 40, trophies: [cup] }]
    const s = summarise([record({ jobs, challenge: won }), record({ id: "2", challenge: won })])
    expect(s.stars).toBe(1)
    expect(s.trophies).toHaveLength(1)
    expect(s.nations.get("TUR")).toBe("gold")
    expect(s.points).toBe(
      LEGACY_POINTS["world-cup"] + LEGACY_POINTS.star + LEGACY_POINTS.feat + LEGACY_POINTS.nation
    )
    expect(s.next).toBeGreaterThan(s.points)
  })

  it("shows a career on a mod but gives it no points or stars", () => {
    const s = summarise([
      record({
        unranked: true,
        jobs: [{ nationId: "TUR", from: "a", played: 60, won: 40, trophies: [cup] }],
        challenge: { id: "minnow", nationId: "SMR", status: "won" },
      }),
    ])
    expect(s.trophies).toHaveLength(1)
    expect([s.points, s.stars, s.level]).toEqual([0, 0, 0])
  })

  it("can always reach the next challenges with the stars of those already open", () => {
    const steps = [...new Set(CHALLENGES.map((c) => c.needs ?? 0))].sort((a, b) => a - b)
    for (const need of steps.slice(1)) {
      const before = CHALLENGES.filter((c) => (c.needs ?? 0) < need)
      expect(before.reduce((a, c) => a + c.stars, 0)).toBeGreaterThanOrEqual(need)
    }
    expect(challengeOpen(CHALLENGES[0], 0)).toBe(true)
  })
})
