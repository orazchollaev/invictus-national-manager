import { describe, expect, it } from "vitest"
import nations from "@/domain/static/nations.json"
import clubRows from "@/domain/static/clubs.json"
import playerRows from "@/domain/static/players.json"
import type { NationDef } from "@/domain/core/types"
import { clubsFromRows, createWorld, type ClubRow, type PlayerRow } from "@/domain/world/create"
import type { World } from "@/domain/world/world"
import { playMatch } from "@/domain/match/engine"

const statics = () => ({
  nations: nations as NationDef[],
  clubs: clubsFromRows(clubRows as ClubRow[]),
})

/**
 * Plays the user's first two matches, the rest of each match day either inside
 * `applyReport` or a fixture at a time afterwards, as the app does after the whistle.
 */
function career(stepwise: boolean): World {
  const w = createWorld(
    { seed: 5, start: "2026-09-01", managerName: "Test", nationality: "MEX", nationId: "MEX" },
    statics(),
    playerRows as unknown as Record<string, PlayerRow[]>
  )
  let played = 0
  while (played < 2) {
    const i = w.advance(1)
    if (w.settle(i)) continue
    if (i.kind === "callup") w.aiCallUp(i.nationId, i.squadFor)
    if (i.kind !== "match") continue
    const f = w.state.fixtures[i.fixtureId]
    w.playElsewhere(f)
    const report = playMatch(w.matchSetup(f, w.aiSheet(f.home, f), w.aiSheet(f.away, f)))
    if (stepwise) {
      w.applyReport(f, report, true, false)
      const today = w.fixturesOn(w.state.date)
      expect(today.some((g) => !g.result && g.id !== f.id)).toBe(true)
      for (const g of today) w.playIfDue(g)
    } else w.applyReport(f, report, true)
    played++
  }
  return w
}

describe("the rest of the user's match day", () => {
  it(
    "played a fixture at a time leaves the world exactly as played at once",
    { timeout: 120000 },
    () => {
      const once = career(false)
      const stepwise = career(true)
      expect(JSON.stringify(stepwise.state)).toBe(JSON.stringify(once.state))
    }
  )
})

describe("a busy day played ahead in slices", () => {
  it("leaves the world exactly as the day played at once", { timeout: 120000 }, () => {
    const make = () =>
      createWorld(
        { seed: 9, start: "2026-09-01", managerName: "Test", nationality: "MEX", nationId: null },
        statics(),
        playerRows as unknown as Record<string, PlayerRow[]>
      )
    const once = make()
    const ahead = make()
    let sliced = 0
    while (once.state.date < "2026-10-20") {
      once.nextDay()
      // As the world store does: today's matches one at a time, then the day itself.
      if (!ahead.state.date.endsWith("-01")) {
        const queue = ahead.fixturesOn(ahead.state.date).filter((f) => !f.result)
        if (queue.length > 8) sliced++
        for (const f of queue) ahead.playIfDue(f)
      }
      ahead.nextDay()
    }
    expect(sliced).toBeGreaterThan(0)
    expect(JSON.stringify(ahead.state)).toBe(JSON.stringify(once.state))
  })
})
