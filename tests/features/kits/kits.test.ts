import { describe, expect, it } from "vitest"
import { contrast, distance } from "@/shared/lib/colors"
import { NATION_DEFS, setActiveNations } from "@/shared/lib/statics"
import { actVars, duelKits, kitOf } from "@/features/kits/utils/kits"
import { KIT_TABLE } from "@/features/kits/utils/kitTable"
import { fitSize } from "@/features/kits/utils/lettering"
import { squadNumbers } from "@/features/kits/utils/numbers"
import { tidyKit } from "@/domain/core/kit"
import type { Position } from "@/domain/core/types"

const ids = NATION_DEFS.map((n) => n.id)

describe("kits", () => {
  it("only lists nations that exist", () => {
    expect(Object.keys(KIT_TABLE).filter((id) => !ids.includes(id))).toEqual([])
  })

  it("gives every nation a number that can be read on its shirt", () => {
    const bad = ids.filter((id) => contrast(kitOf(id).base, kitOf(id).ink) < 2.5)
    expect(bad).toEqual([])
  })

  it("keeps buttons and links readable in both themes", () => {
    for (const [theme, page] of [
      ["light", "#ffffff"],
      ["dark", "#18242f"],
    ] as const) {
      for (const id of ids) {
        const v = actVars(kitOf(id), theme)
        expect(contrast(v["--act"], v["--act-ink"]), `${id} ${theme} button`).toBeGreaterThan(3.9)
        expect(contrast(v["--act"], page), `${id} ${theme} fill`).toBeGreaterThanOrEqual(1.5)
        expect(contrast(v["--accent"], page), `${id} ${theme} link`).toBeGreaterThanOrEqual(4.5)
      }
    }
  })

  it("never sends two teams out in the same colours", () => {
    const clashes = ids.flatMap((h) =>
      ids
        .filter((a) => {
          if (a === h) return false
          const [x, y] = duelKits(h, a)
          return distance(x.base, y.base) < 100
        })
        .map((a) => `${h}-${a}`)
    )
    expect(clashes).toEqual([])
  })

  it("follows a colour changed by a mod", () => {
    setActiveNations(NATION_DEFS.map((n) => (n.id === "TUR" ? { ...n, color: "#123456" } : n)))
    expect(kitOf("TUR").base).toBe("#123456")
    setActiveNations(null)
    expect(kitOf("TUR").base).toBe("#E30A17")
  })

  it("wears a shirt designed in the editor, with a number that can be read", () => {
    const kit = { pat: "check", trim: "#ffffff", extra: "#ffffff" } as const
    setActiveNations(NATION_DEFS.map((n) => (n.id === "TUR" ? { ...n, color: "#ffffff", kit } : n)))
    const got = kitOf("TUR")
    setActiveNations(null)
    expect(got).toMatchObject({ base: "#ffffff", ...kit })
    expect(contrast(got.base, got.ink)).toBeGreaterThanOrEqual(3)
  })

  it("only takes a whole shirt", () => {
    const kit = { pat: "sash", trim: "#111111", extra: "#222222" }
    expect(tidyKit({ ...kit, more: 1 })).toEqual(kit)
    expect(tidyKit({ ...kit, pat: "zigzag" })).toBeUndefined()
    expect(tidyKit({ ...kit, trim: "red;}" })).toBeUndefined()
    expect(tidyKit(undefined)).toBeUndefined()
  })
})

describe("fitSize", () => {
  it("keeps Korean letters, each as wide as it is high, inside the shirt", () => {
    expect(fitSize("대한민국", 92, 128)).toBe("min(128px, 23.0cqw)")
  })
})

describe("squad numbers", () => {
  const player = (id: string, pos: Position, pa: number) => ({ id, pos, pa })

  it("hands out the position's numbers first, then the lowest free", () => {
    const n = squadNumbers([
      player("a", "ST", 90),
      player("b", "ST", 80),
      player("c", "ST", 70),
      player("d", "ST", 60),
      player("e", "GK", 50),
    ])
    expect([...n]).toEqual([
      ["a", 9],
      ["b", 24],
      ["c", 25],
      ["e", 1],
      ["d", 2],
    ])
  })

  it("gives 26 players 26 different numbers", () => {
    const squad = Array.from({ length: 26 }, (_, i) => player(`p${i}`, "CB", i))
    expect(new Set(squadNumbers(squad).values()).size).toBe(26)
  })
})
