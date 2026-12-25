import { describe, expect, it } from "vitest"
import nations from "@/domain/static/nations.json"
import clubRows from "@/domain/static/clubs.json"
import playerRows from "@/domain/static/players.json"
import type { NationDef } from "@/domain/core/types"
import { clubsFromRows, createWorld, type ClubRow, type PlayerRow } from "@/domain/world/create"
import { World } from "@/domain/world/world"

const statics = { nations: nations as NationDef[], clubs: clubsFromRows(clubRows as ClubRow[]) }
const start = (bansLifted?: string[]) =>
  createWorld(
    {
      seed: 17,
      start: "2026-09-01",
      managerName: "B",
      nationality: "RUS",
      nationId: "RUS",
      jobSecurity: true,
      bansLifted,
    },
    statics,
    playerRows as unknown as Record<string, PlayerRow[]>
  )

const inEuroQualifying = (w: World) => {
  while (w.state.date < "2027-01-15") w.nextDay()
  return w.state.competitions["euroq-2028"].stages.some((s) =>
    s.groups?.some((g) => g.teams.includes("RUS"))
  )
}

describe("lifting a suspension for a career", () => {
  it("keeps a suspended nation out of the draws by default", () => {
    expect(inEuroQualifying(start())).toBe(false)
  })

  it("puts the nation in the draws still to be made", () => {
    expect(inEuroQualifying(start(["RUS"]))).toBe(true)
  })

  it("survives a save and leaves the shared dataset alone", () => {
    const saved = JSON.parse(JSON.stringify(start(["RUS"]).state))
    expect(new World(saved, statics).def("RUS").banned).toBeFalsy()
    expect(statics.nations.find((n) => n.id === "RUS")?.banned).toBe(true)
  })
})
