import { describe, expect, it } from "vitest"
import nations from "@/domain/static/nations.json"
import clubRows from "@/domain/static/clubs.json"
import playerRows from "@/domain/static/players.json"
import type { NationDef } from "@/domain/core/types"
import type { Fixture } from "@/domain/competition/types"
import { clubsFromRows, createWorld, type ClubRow, type PlayerRow } from "@/domain/world/create"
import {
  challengeDef,
  challengeNation,
  checkChallenge,
  CHALLENGES,
  startChallenge,
} from "@/domain/career/challenges"
import { acceptOffer } from "@/domain/career/career"
import { addDays } from "@/domain/calendar/dates"

const defs = nations as NationDef[]

function challenge(id: string) {
  const nationId = challengeNation(challengeDef(id)!, defs)!
  const w = createWorld(
    { seed: 3, start: "2026-09-01", managerName: "Test", nationality: nationId, nationId },
    { nations: defs, clubs: clubsFromRows(clubRows as ClubRow[]) },
    playerRows as unknown as Record<string, PlayerRow[]>
  )
  startChallenge(w, id)
  return w
}

function result(home: string, away: string, h: number, a: number, friendly = false): Fixture {
  return {
    id: "x",
    compId: friendly ? "friendly" : "q",
    date: "2027-03-01",
    home,
    away,
    importance: friendly ? "friendly" : "qualifier",
    result: { h, a },
  } as unknown as Fixture
}

describe("challenges", () => {
  it("every challenge has a nation in the bundled data", () => {
    for (const def of CHALLENGES) expect(challengeNation(def, defs)).toBeTruthy()
  })

  it("plays the lowest-ranked FIFA member for the climb from the bottom", () => {
    const id = challengeNation(challengeDef("rise")!, defs)!
    const fifa = defs.filter((n) => !n.nonFifa && !n.banned)
    expect(Math.min(...fifa.map((n) => n.points))).toBe(defs.find((n) => n.id === id)!.points)
  })

  it("is won by a competitive win, not a friendly one", () => {
    const w = challenge("minnow")
    checkChallenge(w, result("SMR", "GIB", 3, 0, true))
    expect(w.state.career.challenge!.status).toBe("open")
    checkChallenge(w, result("LIE", "SMR", 0, 1))
    expect(w.state.career.challenge!.status).toBe("won")
  })

  it("names only competitions the game holds", () => {
    const w = challenge("minnow")
    for (const { id, comp } of CHALLENGES)
      if (comp) expect(w.state.competitions[`${comp.defId}-${comp.year}`], id).toBeTruthy()
  })

  it("about one competition is settled the day it ends", () => {
    for (const [winner, status] of [
      ["SEN", "won"],
      ["MAR", "lost"],
    ]) {
      const w = challenge("teranga")
      const cup = w.state.competitions["afcon-2027"]
      cup.status = "done"
      cup.outcome.winner = winner
      checkChallenge(w)
      expect(w.state.career.challenge!.status).toBe(status)
    }
  })

  it("counts an unbeaten run, trophies and the scalp of a top side", () => {
    const u = challenge("fortress")
    u.state.career.unbeaten = 11
    checkChallenge(u)
    expect(u.state.career.challenge!.status).toBe("open")
    u.state.career.unbeaten = 12
    checkChallenge(u)
    expect(u.state.career.challenge!.status).toBe("won")

    const d = challenge("dynasty")
    d.state.career.history[0].trophies.push("a", "b", "c")
    checkChallenge(d)
    expect(d.state.career.challenge!.status).toBe("won")

    const g = challenge("giantKiller")
    checkChallenge(g, result("LUX", "SMR", 2, 0))
    expect(g.state.career.challenge!.status).toBe("open")
    checkChallenge(g, result("LUX", "ESP", 1, 0))
    expect(g.state.career.challenge!.status).toBe("won")
  })

  it("is lost by leaving the nation", () => {
    const w = challenge("pressure")
    acceptOffer(w, "FRA")
    checkChallenge(w)
    expect(w.state.career.challenge!.status).toBe("lost")
  })

  it("is lost once the deadline passes, and survived when the job lasts", () => {
    const w = challenge("kiwi")
    w.state.date = addDays(w.state.career.challenge!.until, 1)
    checkChallenge(w)
    expect(w.state.career.challenge!.status).toBe("lost")

    const s = challenge("pressure")
    s.state.date = s.state.career.challenge!.until
    checkChallenge(s)
    expect(s.state.career.challenge!.status).toBe("won")
  })
})
