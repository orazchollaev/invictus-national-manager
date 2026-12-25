import { describe, expect, it } from "vitest"
import { distanceKm, venueConditions, type VenueInfo } from "@/domain/world/conditions"
import { CENTRES } from "@/domain/static/geo"
import { playMatch } from "@/domain/match/engine"
import { levelSetup } from "../helpers"

const CITY: Record<string, string> = {
  BOL: "La Paz",
  ECU: "Quito",
  BRA: "Rio de Janeiro",
  QAT: "Doha",
  ENG: "London",
  KSA: "Riyadh",
  JPN: "Tokyo",
  FRA: "Paris",
}

const info = (venue: string, extra: Partial<VenueInfo> = {}): VenueInfo => ({
  venue,
  cityOf: (id) => CITY[id] ?? "",
  centreOf: (id) => CENTRES[id],
  travelled: false,
  month: 10,
  ...extra,
})

describe("venue conditions", () => {
  it("thin air hurts the visitor from low ground, not the home side", () => {
    const c = venueConditions("BOL", "BRA", info("BOL"))
    expect(c.home).toBeUndefined()
    expect(c.away!.points).toBeGreaterThan(0.5)
    expect(c.away!.points).toBeLessThanOrEqual(1.5)
    expect(c.away!.drain).toBeGreaterThan(1)
    expect(c.notes).toHaveLength(1)
    // A side from Quito is used to most of it.
    const ecu = venueConditions("BOL", "ECU", info("BOL"))
    expect(ecu.away!.points).toBeLessThan(c.away!.points)
  })

  it("Gulf heat counts in summer only, and not for a side from a hot country", () => {
    expect(venueConditions("QAT", "ENG", info("QAT", { month: 7 })).away).toBeDefined()
    expect(venueConditions("QAT", "ENG", info("QAT", { month: 12 })).away).toBeUndefined()
    expect(venueConditions("QAT", "KSA", info("QAT", { month: 7 })).away).toBeUndefined()
  })

  it("a long-haul flight tells only when the visitor has flown in for the match", () => {
    expect(distanceKm(CENTRES.ENG, CENTRES.FRA)).toBeLessThan(1000)
    expect(venueConditions("JPN", "FRA", info("JPN")).away).toBeUndefined()
    const flown = venueConditions("JPN", "FRA", info("JPN", { travelled: true }))
    expect(flown.away!.points).toBeGreaterThan(0)
    expect(venueConditions("FRA", "ENG", info("FRA", { travelled: true })).away).toBeUndefined()
  })

  it("stays within a few ability points however much piles up", () => {
    const c = venueConditions("BOL", "JPN", info("BOL", { travelled: true }))
    expect(c.away!.points).toBeLessThanOrEqual(3)
    expect(c.away!.drain).toBeLessThan(1.35)
  })

  it("does nothing without a known ground", () => {
    expect(venueConditions("BOL", "BRA", { ...info("BOL"), venue: null })).toEqual({ notes: [] })
  })
})

describe("conditions in the match engine", () => {
  const strain = { conditions: { away: { points: 1.5, drain: 1.2 } } }
  const goals = (extra = {}) => {
    let home = 0
    let away = 0
    for (let seed = 1; seed <= 150; seed++) {
      const r = playMatch(levelSetup(70, 70, seed, extra))
      home += r.result.home
      away += r.result.away
    }
    return home - away
  }

  it("tilts the match towards the acclimatised side", () => {
    expect(goals(strain)).toBeGreaterThan(goals())
  })

  it("plays the same match twice", () => {
    expect(playMatch(levelSetup(70, 70, 4, strain))).toEqual(
      playMatch(levelSetup(70, 70, 4, strain))
    )
  })
})
