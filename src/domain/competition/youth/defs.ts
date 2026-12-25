/**
 * Youth tournaments, every two years in odd years, all outside the FIFA windows:
 *  - South American U-20 Championship (CONMEBOL): late January, ten teams.
 *  - AFC U20 Asian Cup: February, sixteen teams.
 *  - OFC U-20 Championship and CONCACAF U-20 Championship: April.
 *  - U-20 Africa Cup of Nations: late April to May, twelve teams.
 *  - UEFA European Under-21 Championship: the second half of June, after the window.
 *  - FIFA U-20 World Cup: July, 24 teams — the host, and the best of each continental
 *    tournament that year (Europe's from the Under-21 Championship), as FIFA shares the places.
 *
 * Entry to the continental ones stands for their qualifying: the hosts and the
 * confederation's strongest youth sides, give or take a surprise.
 */
import { addDays, iso } from "@/domain/calendar/dates"
import type { Confed, ISODate } from "@/domain/core/types"

export interface YouthDef {
  id: string
  confed: Confed | "FIFA"
  /** Oldest age on the opening day. */
  maxAge: number
  teams: number
  groups: number
  /** Teams in the knockout: the top two of each group, then the best thirds. */
  knockout: 2 | 4 | 8 | 16
  /** Opening day of an edition. */
  start(year: number): ISODate
  /** Places this tournament earns at the U-20 World Cup. */
  worldCupPlaces?: number
  /** Days before the opening the draw is made; it waits for the tournaments that feed it. */
  drawLead?: number
  /** Hosts already chosen in real life. */
  awarded?: Record<number, string[]>
}

export const U20_WORLD_CUP = "u20-wc"

export const YOUTH_DEFS: YouthDef[] = [
  {
    id: "u20-sudamericano",
    confed: "CONMEBOL",
    maxAge: 20,
    teams: 10,
    groups: 2,
    knockout: 4,
    start: (y) => iso(y, 1, 20),
    worldCupPlaces: 4,
  },
  {
    id: "u20-asian-cup",
    confed: "AFC",
    maxAge: 20,
    teams: 16,
    groups: 4,
    knockout: 8,
    start: (y) => iso(y, 2, 12),
    worldCupPlaces: 4,
  },
  {
    id: "u20-ofc",
    confed: "OFC",
    maxAge: 20,
    teams: 8,
    groups: 2,
    knockout: 4,
    start: (y) => iso(y, 4, 4),
    worldCupPlaces: 2,
  },
  {
    id: "u20-concacaf",
    confed: "CONCACAF",
    maxAge: 20,
    teams: 12,
    groups: 3,
    knockout: 8,
    start: (y) => iso(y, 4, 11),
    worldCupPlaces: 4,
  },
  {
    id: "u20-afcon",
    confed: "CAF",
    maxAge: 20,
    teams: 12,
    groups: 3,
    knockout: 8,
    start: (y) => iso(y, 4, 27),
    worldCupPlaces: 4,
  },
  {
    id: "u21-euro",
    confed: "UEFA",
    maxAge: 21,
    teams: 16,
    groups: 4,
    knockout: 8,
    start: (y) => iso(y, 6, 17),
    worldCupPlaces: 5,
    awarded: { 2027: ["ALB", "SRB"] },
  },
  {
    id: U20_WORLD_CUP,
    confed: "FIFA",
    maxAge: 20,
    teams: 24,
    groups: 6,
    knockout: 16,
    start: (y) => iso(y, 7, 14),
    drawLead: 8,
    awarded: { 2027: ["AZE", "UZB"] },
  },
]

const byId = new Map(YOUTH_DEFS.map((d) => [d.id, d]))

export function youthDef(id: string): YouthDef | undefined {
  return byId.get(id)
}

/** Every youth tournament is played in odd years. */
export function isYouthYear(year: number): boolean {
  return year % 2 === 1
}

/** The draw comes this long before the opening day. */
export const YOUTH_DRAW_LEAD = 45

export function youthDrawDate(def: YouthDef, year: number): ISODate {
  return addDays(def.start(year), -(def.drawLead ?? YOUTH_DRAW_LEAD))
}
