/**
 * Where a match is played and what that costs the side not used to it: thin air high up,
 * Gulf summer heat or tropical humidity, and a long-haul flight before a home-and-away
 * match. The home side is at home in all of them, and so is a visitor from a ground as
 * high or a climate as hot. Each strain is a few tenths of an ability point and a few per
 * cent more tiredness, so La Paz is hard but not hopeless.
 */
import { ALTITUDE, GULF, TROPICAL } from "@/domain/static/climate"
import { msg, nationText, type Msg } from "../core/text"
import type { Side, Strain } from "../match/types"

export interface Condition {
  side: Side
  text: Msg
}

export interface Conditions {
  home?: Strain
  away?: Strain
  /** What the staff tell the manager about it, for the scouting report. */
  notes: Condition[]
}

export interface VenueInfo {
  /** The nation whose ground it is, or null when it is unknown. */
  venue: string | null
  /** Each nation's usual home city. */
  cityOf: (nation: string) => string
  /** Each nation's rough centre, for the distance flown. */
  centreOf: (nation: string) => [number, number] | undefined
  /** A home-and-away match, so the visitor flies in for it (not a tournament he is already at). */
  travelled: boolean
  /** Month of the match, 1–12. */
  month: number
}

/** Altitude below this makes no difference; above it each 1,000 m counts. */
const THIN_AIR = 1500
const ALTITUDE_POINTS = 0.5
const ALTITUDE_DRAIN = 0.07
/** Most the air can take, at around 4,000 m against a side from sea level. */
const MAX_ALTITUDE_STEPS = 3
const HEAT = {
  gulf: { points: 0.4, drain: 1.1 },
  humid: { points: 0.2, drain: 1.05 },
}
/** Long-haul flights: from this far, jet lag; from the second, a long one. */
const LONG_HAUL_KM = 5000
const VERY_LONG_HAUL_KM = 9000
const TRAVEL = { long: { points: 0.4, drain: 1.02 }, veryLong: { points: 0.8, drain: 1.04 } }

const altitudeOf = (city: string) => ALTITUDE[city] ?? 0
const hotNation = (id: string) => GULF.has(id) || TROPICAL.has(id)

/** Great-circle distance in km. */
export function distanceKm(a: [number, number], b: [number, number]): number {
  const rad = Math.PI / 180
  const dLat = (b[0] - a[0]) * rad
  const dLon = (b[1] - a[1]) * rad
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin(dLon / 2) ** 2
  return 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(h)))
}

/** The strain on each side of a match between `home` and `away` at `info.venue`. */
export function venueConditions(home: string, away: string, info: VenueInfo): Conditions {
  const out: Conditions = { notes: [] }
  const venue = info.venue
  if (!venue) return out
  const city = info.cityOf(venue)
  const high = altitudeOf(city)
  const summer = info.month >= 5 && info.month <= 9
  const heat = GULF.has(venue) && summer ? "gulf" : TROPICAL.has(venue) ? "humid" : null

  for (const [side, team] of [
    ["home", home],
    ["away", away],
  ] as const) {
    if (team === venue) continue
    let points = 0
    let drain = 1
    const own = altitudeOf(info.cityOf(team))
    const steps = Math.min(MAX_ALTITUDE_STEPS, (high - Math.max(own, THIN_AIR)) / 1000)
    if (high >= THIN_AIR && steps > 0) {
      points += ALTITUDE_POINTS * steps
      drain *= 1 + ALTITUDE_DRAIN * steps
      out.notes.push({
        side,
        text: msg("scout.conditions.altitude", { city, m: high, team: nationText(team) }),
      })
    }
    if (heat && !hotNation(team)) {
      points += HEAT[heat].points
      drain *= HEAT[heat].drain
      out.notes.push({
        side,
        text: msg(`scout.conditions.${heat === "gulf" ? "heat" : "humid"}`, {
          city,
          team: nationText(team),
        }),
      })
    }
    const a = info.centreOf(team)
    const b = info.centreOf(venue)
    const km = info.travelled && a && b ? distanceKm(a, b) : 0
    if (km >= LONG_HAUL_KM) {
      const t = km >= VERY_LONG_HAUL_KM ? TRAVEL.veryLong : TRAVEL.long
      points += t.points
      drain *= t.drain
      out.notes.push({
        side,
        text: msg("scout.conditions.travel", {
          km: Math.round(km / 100) * 100,
          team: nationText(team),
        }),
      })
    }
    if (points) out[side] = { points: Math.round(points * 100) / 100, drain }
  }
  return out
}
