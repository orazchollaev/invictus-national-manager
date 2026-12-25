import { describe, expect, it } from "vitest"
import type { MatchEvent, MatchReport } from "@/domain/match/types"
import { campPaidOff } from "@/pages/report/utils/camp"

const report = (
  camp: MatchReport["camp"],
  [home, away]: [number, number],
  events: Partial<MatchEvent>[] = []
) =>
  ({
    camp,
    result: { home, away, ht: [0, 1] },
    events,
    stats: [],
    lines: [],
  }) as unknown as MatchReport

describe("what a camp shows for itself", () => {
  it("is a set-piece goal, a clean sheet, a late goal or a win, for the right side", () => {
    const corner = [{ kind: "goal", side: "home", minute: 20, move: "set-piece" }] as const
    expect(campPaidOff(report("setPieces", [1, 1], [...corner]), "home")).toBe("setPieces")
    expect(campPaidOff(report("setPieces", [1, 1], [...corner]), "away")).toBeNull()
    expect(campPaidOff(report("defence", [0, 2]), "away")).toBe("defence")
    expect(campPaidOff(report("defence", [0, 2]), "home")).toBeNull()
    const late = [{ kind: "goal", side: "home", minute: 88 }] as const
    expect(campPaidOff(report("fitness", [1, 2], [...late]), "home")).toBe("fitness")
    expect(campPaidOff(report("spirit", [1, 1]), "home")).toBe("spirit")
    expect(campPaidOff(report(undefined, [5, 0]), "home")).toBeNull()
  })
})
