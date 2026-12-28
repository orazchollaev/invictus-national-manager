import { readFileSync } from "node:fs"
import { brotliDecompressSync } from "node:zlib"
import { describe, expect, it } from "vitest"
import { formatProblems } from "@/domain/competition/invariants"
import { playMatch } from "@/domain/match/engine"
import type { WorldState } from "@/domain/world/types"
import { World } from "@/domain/world/world"
import { statics } from "@/shared/lib/statics"

/**
 * Careers saved by released versions: each file was written by that release's own code,
 * playing Turkey from September 2026 to 23 October 2027. To keep them small, players nobody
 * refers to beyond the best 26 or so of each nation were left out. Never regenerate them
 * with newer code; add one for a release that changes what a save holds.
 */
const open = (release: string) =>
  JSON.parse(
    brotliDecompressSync(
      readFileSync(new URL(`./releases/${release}.json.br`, import.meta.url))
    ).toString()
  ) as WorldState

describe.each(["v0.1.0", "v0.2.0", "v0.3.2", "v0.4.0", "v0.5.1"])("a save from %s", (release) => {
  it("opens as it was left and plays on through the next season", () => {
    const saved = open(release)
    const { career, date } = structuredClone(saved)
    const w = new World(saved, statics())
    expect(w.state.date).toBe(date)
    expect(w.state.career.nationId).toBe("TUR")
    expect(w.state.career.managerName).toBe(career.managerName)
    expect(w.state.career.history).toEqual(career.history)

    let matches = 0
    for (let turns = 0; w.state.date < "2028-07-10" && turns < 500; turns++) {
      const i = w.advance(5)
      if (w.settle(i)) continue
      if (i.kind === "callup") w.aiCallUp(i.nationId, i.squadFor)
      else if (i.kind === "match") {
        const f = w.state.fixtures[i.fixtureId]
        const sheets = [w.aiSheet(f.home, f), w.aiSheet(f.away, f)] as const
        w.applyReport(f, playMatch(w.matchSetup(f, ...sheets)), true)
        matches++
      }
    }
    expect(w.state.date >= "2028-07-10").toBe(true)
    expect(matches).toBeGreaterThan(3)
    expect(formatProblems(w)).toEqual([])
  })
})
