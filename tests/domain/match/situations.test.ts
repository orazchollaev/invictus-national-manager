import { describe, expect, it } from "vitest"
import { DEFAULT_COMMENTARY, commentaryLine, type CommentaryText } from "@/domain/match/commentary"
import type { MatchEvent, MatchReport } from "@/domain/match/types"
import { playLevel } from "../helpers"

const names = {
  player: (id: string | undefined) => (id ? `P${id}` : "someone"),
  team: (side: "home" | "away") => (side === "home" ? "Home" : "Away"),
}

const GOALS = new Set(["goal", "pen-goal", "own-goal"])
const goalsOf = (r: MatchReport) => r.events.filter((e) => GOALS.has(e.kind))

describe("situations", () => {
  const reports = [
    ...playLevel(78, 62, 60),
    ...playLevel(70, 70, 60, { knockout: { extraTime: true }, stakes: "final" }),
  ]

  it("tags hat-tricks on the third goal and braces on the second", () => {
    let hatTricks = 0
    for (const r of reports) {
      const count = new Map<string, number>()
      for (const e of goalsOf(r)) {
        if (e.kind === "own-goal") continue
        const n = (count.get(e.playerId!) ?? 0) + 1
        count.set(e.playerId!, n)
        if (e.ctx === "hat-trick") {
          expect(n).toBe(3)
          hatTricks++
        }
        if (e.ctx === "brace") expect(n).toBe(2)
      }
    }
    expect(hatTricks).toBeGreaterThan(0)
  })

  it("calls a late winner only when the goal puts a side ahead late on", () => {
    for (const r of reports)
      for (const e of goalsOf(r))
        if (e.ctx === "late-winner") {
          expect(e.minute >= 85).toBe(true)
          const [h, a] = e.score!
          expect(e.side === "home" ? h - a : a - h).toBe(1)
        }
  })

  it("marks the stakes at kick-off and the kick that settles a shootout", () => {
    const finals = reports.slice(60)
    for (const r of finals) expect(r.events[0].ctx).toBe("final")
    const shootouts = finals.filter((r) => r.result.pens)
    for (const r of shootouts) {
      const end = r.events.findIndex((e) => e.kind === "shootout-end")
      expect(["winning-kick", "losing-kick"]).toContain(r.events[end - 1].ctx)
    }
  })

  it("has every situation in every language, names filled in", () => {
    const files = import.meta.glob<{ default: CommentaryText }>(
      "@/shared/i18n/locales/*/commentary.ts",
      {
        eager: true,
      }
    )
    const languages: [string, CommentaryText][] = [
      ["en", DEFAULT_COMMENTARY],
      ...Object.entries(files).map(([path, m]): [string, CommentaryText] => [path, m.default]),
    ]
    expect(languages.length).toBeGreaterThan(15)
    const keys = Object.keys(DEFAULT_COMMENTARY.situations!).sort()
    const ev: MatchEvent = { minute: 88, kind: "goal", side: "home", playerId: "1" }
    for (const [code, text] of languages) {
      expect(Object.keys(text.situations ?? {}).sort(), code).toEqual(keys)
      const plain = commentaryLine(ev, 0, names, text)
      for (const k of keys) {
        const line = commentaryLine({ ...ev, ctx: k as MatchEvent["ctx"] }, 0, names, text)
        expect(line, code + " " + k).not.toMatch(/{[a-z:]+}/)
        expect(line.length).toBeGreaterThan(plain.length + 2)
      }
    }
  })
})
