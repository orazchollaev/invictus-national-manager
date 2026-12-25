import { describe, expect, it } from "vitest"
import nations from "@/domain/static/nations.json"
import clubRows from "@/domain/static/clubs.json"
import playerRows from "@/domain/static/players.json"
import type { NationDef } from "@/domain/core/types"
import { clubsFromRows, createWorld, type ClubRow, type PlayerRow } from "@/domain/world/create"
import { STAFF_ROLES, staffCandidates, hireStaff } from "@/domain/career/staff"
import { talkTo } from "@/domain/players/talks"
import { addDays } from "@/domain/calendar/dates"
import { advanceYouth } from "@/domain/world/youth"
import { deskItems } from "@/pages/home/utils/desk"

const newWorld = () =>
  createWorld(
    { seed: 5, start: "2026-09-01", managerName: "T", nationality: "TUR", nationId: "TUR" },
    { nations: nations as NationDef[], clubs: clubsFromRows(clubRows as ClubRow[]) },
    playerRows as unknown as Record<string, PlayerRow[]>
  )

describe("desk", () => {
  it("follows the user's youngsters through a youth tournament, then shows its standouts", () => {
    const w = newWorld()
    const step = (to: string) => {
      while (w.state.date < to) {
        advanceYouth(w)
        w.state.date = addDays(w.state.date, 1)
      }
    }
    const euro = w.state.youth!.tournaments.find((t) => t.id === "u21-euro-2027")!
    w.state.date = "2027-04-01"
    step(addDays(euro.drawDate, 1))
    const during = deskItems(w).find((i) => i.kind === "youth")
    expect(during?.to).toBe("/youth/u21-euro-2027")
    step(addDays(euro.end, 2))
    const after = deskItems(w).find((i) => i.kind === "youthDone")
    expect(after?.to).toBe("/youth/u21-euro-2027")
    step(addDays(euro.end, 30))
    expect(deskItems(w).some((i) => i.key === "youth-u21-euro-2027")).toBe(false)
  })

  it("asks for the backroom while posts are empty, and stops once they are filled", () => {
    const w = newWorld()
    expect(deskItems(w).find((i) => i.kind === "staff")?.params.n).toBe(4)
    for (const role of STAFF_ROLES) hireStaff(w, staffCandidates(w, role)[0])
    expect(deskItems(w).some((i) => i.kind === "staff")).toBe(false)
  })

  it("points at a called-up player whose head is down, until he has been spoken to", () => {
    const w = newWorld()
    const p = w.pool("TUR").sort((a, b) => b.ca - a.ca)[0]
    p.morale = 20
    p.lastCall = w.state.date
    const item = deskItems(w).find((i) => i.kind === "talk")
    expect(item?.to).toBe(`/player/${p.id}`)
    talkTo(w, p.id, "praise")
    expect(deskItems(w).some((i) => i.key === `talk-${p.id}`)).toBe(false)
  })

  it("suggests asking a good retired international back", () => {
    const w = newWorld()
    const p = w.pool("TUR").sort((a, b) => b.ca - a.ca)[0]
    p.intlRetired = true
    p.born = "2000-01-01"
    expect(deskItems(w).find((i) => i.kind === "comeback")?.to).toBe(`/player/${p.id}`)
  })

  it("is empty without a job", () => {
    const w = newWorld()
    w.state.career.nationId = null
    expect(deskItems(w)).toEqual([])
  })
})
