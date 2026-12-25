import { describe, expect, it } from "vitest"
import nations from "@/domain/static/nations.json"
import clubRows from "@/domain/static/clubs.json"
import playerRows from "@/domain/static/players.json"
import type { NationDef } from "@/domain/core/types"
import { clubsFromRows, createWorld, type ClubRow, type PlayerRow } from "@/domain/world/create"
import type { World } from "@/domain/world/world"
import type { Fixture } from "@/domain/competition/types"
import type { MatchReport, PlayerLine } from "@/domain/match/types"
import {
  answerPress,
  arrangeMatchPress,
  assistantPress,
  expirePress,
  finishPress,
  pressCorps,
  PRESS_TONES,
  PRESS_TUNING,
} from "@/domain/career/press"

const statics = () => ({
  nations: nations as NationDef[],
  clubs: clubsFromRows(clubRows as ClubRow[]),
})

function newWorld(nationId: string, seed = 21) {
  return createWorld(
    { seed, start: "2026-09-01", managerName: "Test", nationality: nationId, nationId },
    statics(),
    playerRows as unknown as Record<string, PlayerRow[]>
  )
}

/** A world where the March and September windows have had their conferences: only tournaments are left. */
function tournamentsOnly(nationId: string) {
  const w = newWorld(nationId)
  w.state.career.pressed = ["2026-09-21", "2027-03-22", "2027-09-20"]
  return w
}

/** Play on, naming the squads as the AI would, until the press is called (or the date passes). */
function untilPress(w: World, last = "2027-12-31") {
  for (let g = 0; g < 600 && w.state.date < last; g++) {
    w.state.career.confidence = 60
    const i = w.advance(1)
    if (i.kind === "press") return true
    if (w.settle(i)) continue
    if (i.kind === "callup")
      w.aiCallUp(i.nationId, i.squadFor, w.state.competitions[i.squadFor]?.id)
    else if (i.kind === "match") w.state.fixtures[i.fixtureId].result = { h: 1, a: 1 }
  }
  return false
}

describe("press conference", () => {
  it("is called when the squad for a tournament is named, once", () => {
    const w = tournamentsOnly("KOR")
    expect(untilPress(w)).toBe(true)
    const conf = w.state.pendingPress!
    expect(conf.nationId).toBe("KOR")
    expect(w.state.competitions[conf.compId]).toBeTruthy()
    expect(conf.questions).toHaveLength(PRESS_TUNING.questions)
    expect(conf.questions[0].topic).toBe("goal")
    expect(conf.questions.some((q) => q.topic === "federation")).toBe(true)
    expect(new Set(conf.questions.map((q) => q.topic)).size).toBe(conf.questions.length)
    for (const q of conf.questions) {
      if (q.playerId) expect(w.state.players[q.playerId]).toBeTruthy()
      expect(q.reporter.last).toBeTruthy()
    }
    expect(w.state.career.pressed).toContain(conf.compId)
    assistantPress(w)
    expect(w.state.pendingPress).toBeNull()
    // The same squad named again does not call the press again.
    w.aiCallUp("KOR", conf.compId, conf.compId)
    expect(w.state.pendingPress ?? null).toBeNull()
  })

  it("closes an unanswered conference when the tournament kicks off, at the price of silence", () => {
    const w = tournamentsOnly("KOR")
    expect(untilPress(w)).toBe(true)
    const conf = w.state.pendingPress!
    const before = w.state.career.confidence
    expirePress(w)
    expect(w.state.pendingPress).toBe(conf)
    const f = Object.values(w.state.fixtures).find(
      (x) => x.compId === conf.compId && (x.home === "KOR" || x.away === "KOR")
    )!
    expect(f).toBeTruthy()
    f.result = { h: 1, a: 1 }
    expirePress(w)
    expect(w.state.pendingPress).toBeNull()
    expect(w.state.career.confidence).toBeLessThan(before)
  })

  it("moves confidence, support and morale by the answer", () => {
    const w = tournamentsOnly("KOR")
    expect(untilPress(w)).toBe(true)
    const c = w.state.career
    const conf = w.state.pendingPress!
    const i = conf.questions.findIndex((q) => q.topic === "federation")
    const before = c.confidence
    const a = answerPress(w, i, "bold")!
    expect(a.tone).toBe("bold")
    expect(c.confidence).toBe(Math.round(before + a.board))
    expect(answerPress(w, i, "calm")).toBeNull()
    const j = conf.questions.findIndex((q) => q.playerId)
    if (j >= 0) {
      const p = w.state.players[conf.questions[j].playerId!]
      p.morale = 50
      const r = answerPress(w, j, "bold")!
      expect(p.morale).toBe(50 + r.morale!)
    }
  })

  it("charges for every question left unanswered", () => {
    const w = tournamentsOnly("KOR")
    expect(untilPress(w)).toBe(true)
    const c = w.state.career
    const support = c.support ?? 55
    const before = c.confidence
    finishPress(w)
    expect(w.state.pendingPress).toBeNull()
    expect(c.confidence).toBeLessThan(before)
    expect(c.support!).toBeLessThan(support)
    expect(w.state.news[0].title).toMatchObject({ k: "press.news.title" })
  })

  it("has the same press corps every time, with a face each", () => {
    const a = pressCorps(newWorld("KOR"), "KOR")
    const b = pressCorps(newWorld("KOR"), "KOR")
    expect(a).toEqual(b)
    expect(a).toHaveLength(PRESS_TUNING.corps)
    expect(new Set(a.map((r) => r.face)).size).toBe(a.length)
    expect(PRESS_TONES).toHaveLength(3)
  })

  it("is called for the September window, without a question about the aim", () => {
    const w = newWorld("KOR")
    expect(untilPress(w, "2026-12-31")).toBe(true)
    const conf = w.state.pendingPress!
    expect(conf.compId).toBe("2026-09-21")
    expect(conf.questions.some((q) => q.topic === "goal")).toBe(false)
    expect(conf.questions.some((q) => q.topic === "federation")).toBe(true)
  })

  it("is not called for the June or November windows", () => {
    const w = newWorld("KOR")
    w.state.career.pressed = ["2026-09-21"]
    for (let g = 0; g < 80 && w.state.date < "2026-12-31"; g++) {
      const i = w.advance(1)
      expect(i.kind).not.toBe("press")
      if (w.settle(i)) continue
      if (i.kind === "callup") w.aiCallUp(i.nationId, i.squadFor)
      else if (i.kind === "match") w.state.fixtures[i.fixtureId].result = { h: 1, a: 1 }
    }
  })
})

/** A finished match of the user against `opp`, with a report rating two of his players. */
function played(w: World, opp: string, h: number, a: number, importance: Fixture["importance"]) {
  const me = w.state.career.nationId!
  const squad = w.pool(me).slice(0, 2)
  const line = (id: string, rating: number): PlayerLine =>
    ({ playerId: id, side: "home", started: true, minutes: 90, rating }) as PlayerLine
  const f = {
    id: "test:after",
    compId: importance === "friendly" ? "friendly" : "wc-2030",
    date: w.state.date,
    home: me,
    away: opp,
    atHome: true,
    importance,
    result: { h, a },
  } as unknown as Fixture
  w.state.fixtures[f.id] = f
  w.state.reports[f.id] = { lines: [line(squad[0].id, 8.4), line(squad[1].id, 5.1)] } as MatchReport
  return { f, hero: squad[0], culprit: squad[1] }
}

describe("press conference after a match", () => {
  it("asks about the result, the hero and the culprit after a match that mattered", () => {
    const w = newWorld("KOR")
    const { f, hero, culprit } = played(w, "JPN", 2, 1, "world-cup")
    arrangeMatchPress(w, f)
    const conf = w.state.pendingPress!
    expect(conf.after).toEqual({ opp: "JPN", gf: 2, ga: 1 })
    expect(conf.questions.map((q) => q.topic)).toEqual(["result", "hero", "culprit"])
    expect(conf.questions[0].outcome).toBe("win")
    expect(conf.questions[1].playerId).toBe(hero.id)
    expect(conf.questions[2].playerId).toBe(culprit.id)
  })

  it("leaves an ordinary qualifier with the expected result alone", () => {
    const w = newWorld("KOR")
    const { f } = played(w, "SGP", 3, 0, "qualifier")
    arrangeMatchPress(w, f)
    expect(w.state.pendingPress ?? null).toBeNull()
  })

  it("never stops the calendar: it waits on the home screen", () => {
    const w = newWorld("KOR")
    const { f } = played(w, "JPN", 2, 1, "world-cup")
    arrangeMatchPress(w, f)
    expect(w.state.pendingPress?.after).toBeTruthy()
    expect(w.pendingInterrupt(false)?.kind).not.toBe("press")
  })

  it("leaves an ordinary friendly alone", () => {
    const w = newWorld("KOR")
    const { f } = played(w, "NZL", 0, 3, "friendly")
    arrangeMatchPress(w, f)
    expect(w.state.pendingPress ?? null).toBeNull()
  })

  it("moves the player's morale by the answer about him", () => {
    const w = newWorld("KOR")
    const { f, culprit } = played(w, "JPN", 0, 1, "world-cup")
    arrangeMatchPress(w, f)
    const i = w.state.pendingPress!.questions.findIndex((q) => q.topic === "culprit")
    const before = culprit.morale
    answerPress(w, i, "blunt")
    expect(culprit.morale).toBeLessThan(before)
  })

  it("ends with the fans' reaction in the news", () => {
    const w = newWorld("KOR")
    const { f } = played(w, "JPN", 1, 1, "world-cup")
    arrangeMatchPress(w, f)
    const before = w.state.news.length
    assistantPress(w)
    expect(w.state.pendingPress).toBeNull()
    expect(w.state.news.length).toBe(before + 1)
  })
})
