import { describe, expect, it } from "vitest"
import nations from "@/data/nations.json"
import clubRows from "@/data/clubs.json"
import playerRows from "@/data/players.json"
import type { NationDef } from "../types"
import type { Fixture } from "../competition/types"
import { clubsFromRows, createWorld, type ClubRow, type PlayerRow } from "../world/create"
import {
  challengeDef,
  challengeNation,
  checkChallenge,
  CHALLENGES,
  startChallenge,
} from "../career/challenges"
import { acceptOffer } from "../career/career"
import { addDays } from "../calendar/dates"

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
