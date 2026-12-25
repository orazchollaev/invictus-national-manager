import { describe, expect, it } from "vitest"
import { createMatch, playMatch, step, teamUnits } from "@/domain/match/engine"
import type { PlayerOrder, TeamSheet } from "@/domain/match/types"
import { levelSetup } from "../helpers"

type Setup = ReturnType<typeof levelSetup>

/** A level match with the home sheet changed by `edit`. */
function setup(seed: number, edit: (home: TeamSheet, away: TeamSheet) => void): Setup {
  const s = levelSetup(70, 70, seed)
  s.home = { ...s.home, xi: [...s.home.xi] }
  s.away = { ...s.away, xi: [...s.away.xi] }
  edit(s.home, s.away)
  return s
}

const units = (s: Setup, side: "home" | "away" = "home") => teamUnits(createMatch(s), side)

/** The id of the home side's first player in a slot. */
const inSlot = (sheet: TeamSheet, pos: string) => sheet.xi.find((x) => x.pos === pos)!.playerId

const ordered = (pos: string, order: PlayerOrder) =>
  setup(1, (h) => (h.orders = { [inSlot(h, pos)]: order }))

describe("individual instructions", () => {
  const base = units(setup(1, () => {}))

  it("get forward adds to the attack what it takes from the defence, a little", () => {
    const u = units(ordered("RB", "forward"))
    expect(u.att).toBeGreaterThan(base.att)
    expect(u.def).toBeLessThan(base.def)
    expect(u.att / base.att).toBeLessThan(1.03)
    expect(base.def / u.def).toBeLessThan(1.03)
  })

  it("stay back does the opposite", () => {
    const u = units(ordered("AM", "back"))
    expect(u.def).toBeGreaterThan(base.def)
    expect(u.att).toBeLessThan(base.att)
    expect(base.att / u.att).toBeLessThan(1.03)
  })

  it("shoot on sight gives the player more of the shots", () => {
    const shots = (s: (seed: number) => Setup, id: string) => {
      let mine = 0
      let all = 0
      for (let seed = 1; seed <= 40; seed++) {
        const r = playMatch(s(seed))
        for (const l of r.lines) {
          if (l.side !== "home") continue
          all += l.shots
          if (l.playerId === id) mine += l.shots
        }
      }
      return mine / all
    }
    const probe = setup(1, () => {})
    const cm = probe.home.xi.find((x) => x.pos === "CM" || x.pos === "DM")!.playerId
    const plain = shots((seed) => setup(seed, () => {}), cm)
    const told = shots((seed) => setup(seed, (h) => (h.orders = { [cm]: "shoot" })), cm)
    expect(told).toBeGreaterThan(plain * 1.2)
  })

  it("hold position saves his legs", () => {
    const run = (s: Setup, id: string) => {
      const m = createMatch(s)
      for (let i = 0; i < 40; i++) step(m)
      return m.home.appeared.find((p) => p.id === id)!.stamina
    }
    const id = inSlot(setup(1, () => {}).home, "DM")
    const held = run(
      setup(3, (h) => (h.orders = { [id]: "hold" })),
      id
    )
    const free = run(
      setup(3, () => {}),
      id
    )
    expect(held).toBeGreaterThan(free)
  })
})

describe("opposition instruction", () => {
  it("man-marking quietens the target at a small cost in midfield", () => {
    const plain = setup(1, () => {})
    const target = inSlot(plain.away, "ST")
    const marked = setup(1, (h) => (h.opposition = { playerId: target, kind: "mark" }))
    const them = [units(plain, "away"), units(marked, "away")]
    const us = [units(plain), units(marked)]
    expect(them[1].att).toBeLessThan(them[0].att)
    expect(them[0].att / them[1].att).toBeLessThan(1.03)
    expect(us[1].mid).toBeLessThan(us[0].mid)
    expect(us[0].mid / us[1].mid).toBeLessThan(1.02)
  })

  it("closing a man down costs the side's legs", () => {
    const plain = setup(5, () => {})
    const target = inSlot(plain.away, "AM")
    const pressed = setup(5, (h) => (h.opposition = { playerId: target, kind: "press" }))
    const legs = (s: Setup) => {
      const m = createMatch(s)
      for (let i = 0; i < 40; i++) step(m)
      return m.home.pitch.reduce((a, p) => a + p.stamina, 0)
    }
    expect(legs(pressed)).toBeLessThan(legs(plain))
  })

  it("does nothing when the target is not playing", () => {
    const plain = units(
      setup(1, () => {}),
      "away"
    )
    const absent = units(
      setup(1, (h) => (h.opposition = { playerId: "nobody", kind: "mark" })),
      "away"
    )
    expect(absent).toEqual(plain)
  })
})

describe("determinism", () => {
  it("plays the same match twice with the same orders", () => {
    const make = () =>
      setup(9, (h, a) => {
        h.orders = { [inSlot(h, "ST")]: "shoot", [inSlot(h, "RB")]: "forward" }
        h.opposition = { playerId: inSlot(a, "AM"), kind: "press" }
      })
    expect(playMatch(make())).toEqual(playMatch(make()))
  })
})
