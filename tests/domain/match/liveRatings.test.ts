import { describe, expect, it } from "vitest"
import { buildReport, createMatch, liveRatings, playMatch, step } from "@/domain/match/engine"
import type { Player } from "@/domain/core/types"
import { makeTeam } from "../helpers"

function setup(seed: number) {
  const home = makeTeam("h", 72)
  const away = makeTeam("a", 68)
  const byId = new Map<string, Player>([...home.players, ...away.players].map((p) => [p.id, p]))
  return {
    id: `m${seed}`,
    date: "2026-09-24",
    home: home.sheet,
    away: away.sheet,
    player: (id: string) => byId.get(id)!,
    homeAdvantage: false,
    seed,
  }
}

describe("live ratings", () => {
  it("reading them every minute changes nothing in the match", () => {
    for (const seed of [3, 11, 29]) {
      const state = createMatch({ ...setup(seed), managed: null })
      let guard = 0
      while (state.phase !== "done" && guard++ < 400) {
        step(state)
        liveRatings(state)
      }
      expect(buildReport(state)).toEqual(playMatch(setup(seed)))
    }
  })

  it("end within the final swing of the report's ratings", () => {
    for (let seed = 1; seed <= 20; seed++) {
      const state = createMatch({ ...setup(seed), managed: null })
      let guard = 0
      while (state.phase !== "done" && guard++ < 400) step(state)
      const live = liveRatings(state)
      for (const line of buildReport(state).lines) {
        // A clean sheet's bonus aside, only the erratic swing (±0.4) and rounding remain.
        expect(Math.abs(live[line.playerId] - line.rating)).toBeLessThanOrEqual(0.51)
      }
    }
  })

  it("start every player at the middle and move with what he does", () => {
    const state = createMatch({ ...setup(5), managed: null })
    const first = liveRatings(state)
    for (const r of Object.values(first)) expect(r).toBeCloseTo(6.3, 1)
    let guard = 0
    while (state.phase !== "done" && guard++ < 400) step(state)
    const scorers = buildReport(state).lines.filter((l) => l.goals > 0 && l.minutes >= 60)
    const live = liveRatings(state)
    for (const l of scorers) expect(live[l.playerId]).toBeGreaterThan(6.6)
  })
})
