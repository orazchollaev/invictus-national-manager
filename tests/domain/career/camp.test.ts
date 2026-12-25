import { describe, expect, it } from "vitest"
import nations from "@/domain/static/nations.json"
import clubRows from "@/domain/static/clubs.json"
import playerRows from "@/domain/static/players.json"
import {
  answerCamp,
  assistantCamp,
  CAMP_FOCUSES,
  CAMP_TUNING,
  campAdvice,
  campBoost,
  campMatches,
  campOf,
  holdCamp,
  type CampStoryKind,
} from "@/domain/career/camp"
import { acceptOffer } from "@/domain/career/career"
import { createMatch, playMatch, teamUnits } from "@/domain/match/engine"
import type { NationDef } from "@/domain/core/types"
import { clubsFromRows, createWorld, type ClubRow, type PlayerRow } from "@/domain/world/create"
import type { World } from "@/domain/world/world"

function newWorld(seed = 3, me = "TUR") {
  return createWorld(
    { seed, start: "2026-09-01", managerName: "T", nationality: me, nationId: me },
    { nations: nations as NationDef[], clubs: clubsFromRows(clubRows as ClubRow[]) },
    playerRows as unknown as Record<string, PlayerRow[]>
  )
}

/** On to the day the squad is due, and name it. */
function withCamp(seed = 3, me = "TUR"): World {
  const w = newWorld(seed, me)
  while (!w.state.pendingCallup) w.nextDay()
  const due = w.state.pendingCallup
  if (due.kind === "callup") w.aiCallUp(me, due.squadFor)
  return w
}

const setupOf = (w: World, i = 0) => {
  const f = campMatches(w, w.state.camp!)[i]
  return { f, setup: w.matchSetup(f, w.aiSheet(f.home, f), w.aiSheet(f.away, f)) }
}

describe("the training camp", () => {
  it("opens when the squad is named and never stops the calendar", () => {
    const w = newWorld()
    expect(campOf(w)).toBeNull()
    const ready = withCamp()
    expect(campOf(ready)?.focus).toBeUndefined()
    ready.state.pendingPress = null
    for (const o of ready.state.career.objectives) o.agreed = undefined
    expect(ready.pendingInterrupt(true)).toBeNull()
  })

  it("is held once, on something that is on offer", () => {
    const w = withCamp()
    expect(holdCamp(w, "attack")).toBe(true)
    expect(holdCamp(w, "defence")).toBe(false)
    expect(w.state.camp?.focus).toBe("attack")
    expect(w.state.players[w.state.camp!.star!]).toBeTruthy()
  })

  it("strengthens only the manager's side, where it was asked to", () => {
    const w = withCamp()
    const before = createMatch(setupOf(w).setup)
    holdCamp(w, "attack")
    delete w.state.camp!.story
    const { f, setup } = setupOf(w)
    const side = f.home === "TUR" ? "home" : "away"
    const other = side === "home" ? "away" : "home"
    expect(setup.camp).toMatchObject({ side, att: CAMP_TUNING.attack, def: 0, drain: 1 })
    const bare = teamUnits(createMatch({ ...setup, camp: undefined }), side)
    const drilled = teamUnits(createMatch(setup), side)
    expect(drilled.att - bare.att).toBeCloseTo(CAMP_TUNING.attack, 5)
    expect(drilled.def).toBeCloseTo(bare.def, 5)
    expect(before.setup.camp).toBeUndefined()
    expect(teamUnits(createMatch(setup), other).att).toBeCloseTo(
      teamUnits(createMatch({ ...setup, camp: undefined }), other).att,
      5
    )
  })

  it("wears off after its matches and is remembered in the reports", () => {
    const w = withCamp()
    holdCamp(w, "fitness")
    const ahead = campMatches(w, w.state.camp!)
    const { f, setup } = setupOf(w)
    w.applyReport(f, playMatch(setup), true, false)
    expect(w.state.reports[f.id].camp).toBe("fitness")
    expect(w.state.camp!.left).toBe(CAMP_TUNING.matches - 1)
    w.state.camp!.left = 0
    expect(campOf(w)).toBeNull()
    if (ahead[1]) expect(campBoost(w, ahead[1])).toBeUndefined()
  })

  it("is run by the assistant, more lightly and without a story, when ignored", () => {
    const w = withCamp()
    const first = campMatches(w, w.state.camp!)[0]
    assistantCamp(w)
    expect(w.state.camp!.focus).toBeUndefined()
    w.state.date = first.date
    const advice = campAdvice(w, w.state.camp!)
    assistantCamp(w)
    expect(w.state.camp).toMatchObject({
      focus: advice,
      by: "assistant",
      power: CAMP_TUNING.assistant,
    })
    expect(w.state.camp!.story).toBeUndefined()
  })

  it("closes with the job", () => {
    const w = withCamp()
    acceptOffer(w, "FRA")
    expect(campOf(w)).toBeNull()
  })

  it("settles every story once, either way, with something to show for it", () => {
    const kinds: CampStoryKind[] = ["feud", "club", "youngster", "curfew", "fans"]
    const w = withCamp()
    holdCamp(w, "defence")
    const [a, b] = w.state.nations.TUR.squad
    const clubId = w.state.players[a].clubId
    for (const kind of kinds)
      for (const option of [0, 1] as const) {
        w.state.camp!.story = { kind, players: kind === "fans" ? [] : [a, b], clubId }
        const out = answerCamp(w, option)
        expect(out?.chosen).toBe(option)
        expect(out?.effects?.length, `${kind} ${option}`).toBeGreaterThan(0)
        expect(answerCamp(w, option)).toBeNull()
        const camp = w.state.camp!
        expect(camp.power).toBeGreaterThanOrEqual(0.25)
        expect(camp.power).toBeLessThanOrEqual(1.5)
      }
  })

  it("tells a story now and then, not every time", () => {
    let stories = 0
    const n = 24
    const w = withCamp()
    for (let i = 0; i < n; i++) {
      w.state.seed = 100 + i
      w.state.camp = { nationId: "TUR", key: w.state.nations.TUR.squadFor!, left: 3 }
      holdCamp(w, CAMP_FOCUSES[i % CAMP_FOCUSES.length])
      if (w.state.camp.story) stories++
    }
    expect(stories).toBeGreaterThan(n * 0.15)
    expect(stories).toBeLessThan(n * 0.8)
  })
})
