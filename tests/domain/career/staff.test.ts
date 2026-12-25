import { describe, expect, it } from "vitest"
import nations from "@/domain/static/nations.json"
import clubRows from "@/domain/static/clubs.json"
import playerRows from "@/domain/static/players.json"
import type { NationDef, Player } from "@/domain/core/types"
import { clubsFromRows, createWorld, type ClubRow, type PlayerRow } from "@/domain/world/create"
import {
  assistantOnCallup,
  fitnessOnInjury,
  gkGrowthBoost,
  hireBlock,
  hireStaff,
  staffBudget,
  staffCandidates,
  staffSpent,
  STAFF_TUNING,
  type StaffMember,
} from "@/domain/career/staff"
import { acceptOffer } from "@/domain/career/career"
import { addDays, daysBetween } from "@/domain/calendar/dates"

function newWorld(nationId = "GER") {
  return createWorld(
    { seed: 11, start: "2026-09-01", managerName: "Test", nationality: nationId, nationId },
    { nations: nations as NationDef[], clubs: clubsFromRows(clubRows as ClubRow[]) },
    playerRows as unknown as Record<string, PlayerRow[]>
  )
}

const member = (role: StaffMember["role"], quality: number): StaffMember => ({
  id: `${role}-${quality}`,
  role,
  first: "A",
  last: "B",
  nationId: "GER",
  face: "f",
  quality,
})

describe("backroom staff", () => {
  it("offers three candidates a role, the same all year", () => {
    const w = newWorld()
    const a = staffCandidates(w, "scout")
    expect(a).toHaveLength(STAFF_TUNING.candidates)
    w.state.date = addDays(w.state.date, 30)
    expect(staffCandidates(w, "scout").map((c) => c.id)).toEqual(a.map((c) => c.id))
  })

  it("keeps the stars within the federation's budget", () => {
    const w = newWorld()
    const budget = staffBudget(w)
    expect(budget).toBeGreaterThanOrEqual(4)
    expect(hireStaff(w, member("assistant", Math.min(5, budget)))).toBe(true)
    const rest = budget - staffSpent(w)
    expect(hireBlock(w, member("gk", rest + 1))).toBe("budget")
    if (rest > 0) expect(hireStaff(w, member("gk", Math.min(5, rest)))).toBe(true)
    expect(staffSpent(w)).toBeLessThanOrEqual(budget)
  })

  it("lifts the morale of the players called up", () => {
    const w = newWorld()
    hireStaff(w, member("assistant", 3))
    const p = w.pool("GER")[0]
    p.morale = 50
    assistantOnCallup(w, [p.id])
    expect(p.morale).toBe(53)
  })

  it("speeds the goalkeepers and shortens injuries", () => {
    const w = newWorld()
    hireStaff(w, member("gk", 3))
    hireStaff(w, member("fitness", 2))
    const gk = w.pool("GER").find((p) => p.pos === "GK")!
    const outfield = w.pool("GER").find((p) => p.pos !== "GK")!
    expect(gkGrowthBoost(w, gk)).toBeCloseTo(3 * STAFF_TUNING.gkGrowth)
    expect(gkGrowthBoost(w, outfield)).toBe(0)
    outfield.injury = {
      until: addDays(w.state.date, 50),
      label: "x",
    } as unknown as Player["injury"]
    fitnessOnInjury(w, outfield)
    expect(daysBetween(w.state.date, outfield.injury!.until)).toBe(50 - Math.floor(50 * 2 * 0.06))
  })

  it("stays with the federation when he moves on", () => {
    const w = newWorld()
    hireStaff(w, member("scout", 2))
    acceptOffer(w, "FRA")
    expect(staffSpent(w)).toBe(0)
  })
})
