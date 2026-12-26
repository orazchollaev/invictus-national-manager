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

describe("days played a step at a time", () => {
  it("leave the world exactly as days played at once", { timeout: 120000 }, () => {
    const make = () =>
      createWorld(
        { seed: 9, start: "2026-09-01", managerName: "Test", nationality: "MEX", nationId: null },
        statics(),
        playerRows as unknown as Record<string, PlayerRow[]>
      )
    const once = make()
    const stepped = make()
    let most = 0
    // Past New Year, when veterans retire and the youngsters come through.
    while (once.state.date < "2027-01-05") {
      const interrupt = once.advance(1)
      const steps = stepped.advanceSteps(1)
      let count = 1
      let step = steps.next()
      while (!step.done) {
        // The screen may look at the world between two steps, as the app's does.
        if (count % 50 === 0) stepped.fifaRank("MEX")
        step = steps.next()
        count++
      }
      most = Math.max(most, count)
      expect(step.value).toEqual(interrupt)
      once.settle(interrupt)
      stepped.settle(step.value)
    }
    expect(most).toBeGreaterThan(100)
    expect(JSON.stringify(stepped.state)).toBe(JSON.stringify(once.state))
  })
})
