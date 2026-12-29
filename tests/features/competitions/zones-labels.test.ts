import { describe, expect, it } from "vitest"
import type { CompetitionInstance } from "@/domain/competition/types"
import { CALENDAR } from "@/domain/calendar/revision"
import { awardedHosts } from "@/domain/static/start"
import type { CompContext } from "@/domain/competition/runtime"
import { zonesFor } from "@/features/competitions/utils/zones"

/** Asked of a career's calendar: the latest unless a test says otherwise. */
const base = { calendar: CALENDAR, awardedHosts: awardedHosts({ calendar: CALENDAR }) }
const ctx = {
  ...base,
  confedOf: () => "UEFA",
  instance: () => undefined,
} as unknown as CompContext
const firstCtx = { ...ctx, calendar: undefined } as CompContext
const inst = (defId: string, kind: CompetitionInstance["kind"]) =>
  ({ id: `${defId}-2030`, defId, kind, year: 2030, stages: [] }) as unknown as CompetitionInstance

describe("zone labels", () => {
  it("only marks the Asian Cup in Asia's qualifying", () => {
    for (const id of ["wcq-uefa", "wcq-caf", "wcq-concacaf", "euroq", "afconq"]) {
      expect(zonesFor(inst(id, "qualifier"), "A", 5, ctx)).not.toContain("acq")
    }
    expect(zonesFor(inst("wcq-afc", "qualifier"), "A", 4, ctx, "r2")).toEqual([
      "wc-ac",
      "wc-ac",
      "acq",
      "acq",
    ])
  })

  it("follows Asia's rounds: third round, then fourth", () => {
    expect(zonesFor(inst("wcq-afc", "qualifier"), "A", 6, ctx, "r3")).toEqual([
      "through",
      "through",
      "next",
      "next",
      null,
      null,
    ])
    expect(zonesFor(inst("wcq-afc", "qualifier"), "A", 3, ctx, "r4")).toEqual([
      "through",
      "next",
      null,
    ])
  })

  it("marks the 2026–27 Nations League's move to three leagues of 18", () => {
    const unl2026 = { ...inst("unl", "nations-league"), id: "unl-2026", year: 2026 }
    expect(zonesFor(unl2026, "A1", 4, ctx)).toEqual(["qf", "qf", "playoff-risk", "risk"])
    expect(zonesFor(unl2026, "B1", 4, ctx)).toEqual(["up", "playoff-up", null, "playoff-down"])
    // Nobody goes down from League C; all of League D goes up.
    expect(zonesFor(unl2026, "C1", 4, ctx)).toEqual(["up", "playoff-up", null, null])
    expect(zonesFor(unl2026, "D1", 3, ctx)).toEqual(["up", "up", "up"])
  })

  it("marks two play-off places each way in the groups of six from 2028–29", () => {
    const unl = inst("unl", "nations-league")
    expect(zonesFor(unl, "A1", 6, ctx)).toEqual([
      "qf",
      "qf",
      "qf-third",
      "playoff-down",
      "playoff-down",
      "down",
    ])
    expect(zonesFor(unl, "B2", 6, ctx)).toEqual([
      "up",
      "playoff-up",
      "playoff-up",
      "playoff-down",
      "playoff-down",
      "down",
    ])
    expect(zonesFor(unl, "C3", 6, ctx).slice(0, 4)).toEqual([
      "up",
      "playoff-up",
      "playoff-up",
      null,
    ])
  })

  it("marks the Gold Cup's top four in groups of eight, the top two in groups of four", () => {
    const cup = inst("gold-cup", "continental")
    expect(zonesFor(cup, "A", 8, ctx).filter(Boolean)).toHaveLength(4)
    expect(zonesFor(cup, "A", 4, firstCtx).filter(Boolean)).toHaveLength(2)
  })

  it("marks one play-off place each way on the first calendar", () => {
    expect(zonesFor(inst("unl", "nations-league"), "A1", 6, firstCtx)).toEqual([
      "qf",
      "qf",
      "qf-third",
      null,
      "playoff-down",
      "down",
    ])
    expect(zonesFor(inst("unl", "nations-league"), "B2", 6, firstCtx)).toEqual([
      "up",
      "playoff-up",
      null,
      null,
      "playoff-down",
      "down",
    ])
    expect(zonesFor(inst("unl", "nations-league"), "C3", 6, firstCtx)).toEqual([
      "up",
      "playoff-up",
      null,
      null,
      null,
      null,
    ])
  })

  it("marks champions, not qualifiers, for league-format cups", () => {
    expect(zonesFor(inst("e1", "regional"), "A", 4, ctx)).toEqual(["champion", null, null, null])
  })
})

describe("European qualifying with hosts in the group", () => {
  const confedOf = (t: string) => (["ESP", "POR"].includes(t) ? "UEFA" : "CAF")
  const ctx2 = { ...base, confedOf, instance: () => undefined } as unknown as CompContext

  it("passes a host's place down the table", () => {
    // 2030: Spain and Portugal are hosts, so 14 places and three direct per group.
    const rows = ["ESP", "SRB", "CRO", "TUR", "UKR", "GRE", "ALB"]
    expect(zonesFor(inst("wcq-uefa", "qualifier"), "1B", 7, ctx2, "l1", rows)).toEqual([
      "host",
      "through",
      "through",
      "through",
      "playoff",
      "playoff",
      "playoff",
    ])
  })

  it("is unchanged where no host plays", () => {
    const rows = ["FRA", "BEL", "NOR", "ITA", "ROU", "AUT", "SCO"]
    const plain = zonesFor(inst("wcq-uefa", "qualifier"), "1A", 7, ctx2, "l1")
    expect(zonesFor(inst("wcq-uefa", "qualifier"), "1A", 7, ctx2, "l1", rows)).toEqual(plain)
    expect(plain.slice(0, 3)).toEqual(["through", "through", "through"])
  })
})
