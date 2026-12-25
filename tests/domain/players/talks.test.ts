import { describe, expect, it } from "vitest"
import nations from "@/domain/static/nations.json"
import clubRows from "@/domain/static/clubs.json"
import playerRows from "@/domain/static/players.json"
import type { NationDef } from "@/domain/core/types"
import { clubsFromRows, createWorld, type ClubRow, type PlayerRow } from "@/domain/world/create"
import { judgePromises, talkBlock, talkTo, TALK_TUNING } from "@/domain/players/talks"
import { pickSquad } from "@/domain/ai/squad"
import { addDays } from "@/domain/calendar/dates"

function newWorld(nationId = "TUR") {
  return createWorld(
    { seed: 7, start: "2026-09-01", managerName: "Test", nationality: nationId, nationId },
    { nations: nations as NationDef[], clubs: clubsFromRows(clubRows as ClubRow[]) },
    playerRows as unknown as Record<string, PlayerRow[]>
  )
}

/** A player of his who is not in the current squad. */
function outsider(w: ReturnType<typeof newWorld>) {
  const squad = new Set(w.state.nations.TUR.squad)
  return w.pool("TUR").find((p) => !squad.has(p.id) && !p.intlRetired)!
}

describe("talking to players", () => {
  it("lifts morale with a promise, and keeps him in the assistant's squad", () => {
    const w = newWorld()
    const p = outsider(w)
    p.morale = 50
    const out = talkTo(w, p.id, "promise")!
    expect(out.morale).toBe(TALK_TUNING.promiseLift)
    expect(p.morale).toBe(60)
    const squad = pickSquad(w.pool("TUR"), w.state.date, 26, [], () => true, [p.id])
    expect(squad).toContain(p.id)
  })

  it("punishes a broken promise and rewards a kept one", () => {
    const w = newWorld()
    const [a, b] = w.pool("TUR").filter((p) => !w.state.nations.TUR.squad.includes(p.id))
    a.injury = null
    b.injury = null
    w.state.career.talks = { last: {}, promises: [a.id, b.id] }
    a.morale = 60
    b.morale = 60
    const news = w.state.news.length
    judgePromises(w, [a.id])
    expect(a.morale).toBe(60 + TALK_TUNING.promiseKept)
    expect(b.morale).toBe(60 + TALK_TUNING.promiseBroken)
    expect(w.state.news.length).toBe(news + 1)
    expect(w.state.career.talks.promises).toEqual([])
  })

  it("lets one talk a month through", () => {
    const w = newWorld()
    const p = outsider(w)
    expect(talkTo(w, p.id, "encourage")).not.toBeNull()
    expect(talkBlock(w, p, "praise")).toBe("wait")
    expect(talkTo(w, p.id, "praise")).toBeNull()
    w.state.date = addDays(w.state.date, TALK_TUNING.cooldown + 1)
    expect(talkBlock(w, p, "praise")).toBeNull()
  })

  it("has a professional answer a warning, and a hot head take it badly", () => {
    const w = newWorld()
    const [pro, hot] = w.pool("TUR").slice(0, 2)
    w.state.nations.TUR.squad = [pro.id, hot.id]
    pro.pers = { ...pro.pers, professionalism: 20, temperament: 15 }
    hot.pers = { ...hot.pers, professionalism: 4, temperament: 2 }
    expect(talkTo(w, pro.id, "warn")!.mood).toBe("good")
    expect(talkTo(w, hot.id, "warn")!.mood).toBe("bad")
  })

  it("only asks a retired player to come back, and only once a year", () => {
    const w = newWorld()
    const p = outsider(w)
    expect(talkBlock(w, p, "comeback")).toBe("notRetired")
    p.intlRetired = true
    expect(talkBlock(w, p, "praise")).toBe("retired")
    const out = talkTo(w, p.id, "comeback")!
    expect(typeof out.back).toBe("boolean")
    expect(p.intlRetired).toBe(!out.back)
    if (!out.back) {
      w.state.date = addDays(w.state.date, TALK_TUNING.cooldown + 1)
      expect(talkBlock(w, p, "comeback")).toBe("wait")
    }
  })
})
