import { describe, expect, it } from "vitest"
import type { World } from "@/domain/world/world"
import { createWorld, type PlayerRow } from "@/domain/world/create"
import { answerCamp, holdCamp } from "@/domain/career/camp"
import { statics } from "@/shared/lib/statics"
import playerRows from "@/domain/static/players.json"
import { campSnapshot } from "@/features/camp/utils/camp"

function campWorld(): World {
  const w = createWorld(
    { seed: 3, start: "2026-09-01", managerName: "T", nationality: "TUR", nationId: "TUR" },
    statics(),
    playerRows as unknown as Record<string, PlayerRow[]>
  )
  while (!w.state.pendingCallup) w.nextDay()
  const due = w.state.pendingCallup
  if (due.kind === "callup") w.aiCallUp("TUR", due.squadFor)
  return w
}

describe("the camp the screen is shown", () => {
  it("is a new story once answered, so the choices give way to the outcome", () => {
    const w = campWorld()
    holdCamp(w, "defence")
    w.state.camp!.story = { kind: "fans", players: [] }
    const before = campSnapshot(w)!
    expect(answerCamp(w, 0)).not.toBeNull()
    const after = campSnapshot(w)!
    expect(after.story).not.toBe(before.story)
    expect(before.story?.chosen).toBeUndefined()
    expect(after.story?.chosen).toBe(0)
  })
})
