import { describe, expect, it } from "vitest"
import nations from "@/domain/static/nations.json"
import clubRows from "@/domain/static/clubs.json"
import playerRows from "@/domain/static/players.json"
import type { NationDef } from "@/domain/core/types"
import { clubsFromRows, createWorld, type ClubRow, type PlayerRow } from "@/domain/world/create"

describe("Pacific Games", () => {
  it("gives Kiribati and Tuvalu a tournament to play", { timeout: 300000 }, () => {
    const w = createWorld(
      { seed: 9, start: "2026-09-01", managerName: "T", nationality: "KIR", nationId: "KIR" },
      { nations: nations as NationDef[], clubs: clubsFromRows(clubRows as ClubRow[]) },
      playerRows as unknown as Record<string, PlayerRow[]>
    )
    w.state.career.nationId = null
    while (w.state.date < "2028-01-01") w.nextDay()
    const games = w.state.competitions["pacific-games-2027"]
    expect(games?.status).toBe("done")
    expect(games.outcome.winner).toBeTruthy()
    const teams = games.stages[0].groups!.flatMap((g) => g.teams)
    expect(teams).toEqual(expect.arrayContaining(["KIR", "TUV"]))
    expect(teams).not.toContain("NZL")
    const played = (id: string) =>
      Object.values(w.state.fixtures).some((f) => f.result && (f.home === id || f.away === id))
    expect(played("KIR") && played("TUV")).toBe(true)
  })
})
