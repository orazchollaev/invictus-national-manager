import { describe, expect, it } from "vitest"
import nations from "@/data/nations.json"
import clubRows from "@/data/clubs.json"
import playerRows from "@/data/players.json"
import type { NationDef } from "@/engine/types"
import { clubsFromRows, createWorld, type ClubRow, type PlayerRow } from "@/engine/world/create"
import { STAFF_ROLES, staffCandidates, hireStaff } from "@/engine/career/staff"
import { talkTo } from "@/engine/players/talks"
import { deskItems } from "../desk"

const newWorld = () =>
  createWorld(
    { seed: 5, start: "2026-09-01", managerName: "T", nationality: "TUR", nationId: "TUR" },
    { nations: nations as NationDef[], clubs: clubsFromRows(clubRows as ClubRow[]) },
    playerRows as unknown as Record<string, PlayerRow[]>
  )

describe("desk", () => {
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
