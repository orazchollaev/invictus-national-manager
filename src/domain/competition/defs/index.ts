import { revised, type OnCalendar } from "@/domain/calendar/revision"
import type { CompetitionDef } from "../runtime"
import { FIFA_DEFS, FIRST_FIFA_DEFS } from "./fifa"
import { EUROPE_DEFS, FIRST_EUROPE_DEFS } from "./europe"
import { CONTINENT_DEFS, FIRST_CONTINENT_DEFS } from "./continents"
import { CONCACAF_DEFS, FIRST_CONCACAF_DEFS } from "./concacaf"
import { FIRST_REGIONAL_DEFS, REGIONAL_DEFS } from "./regional"
import { INVITATIONAL_DEFS } from "./invitational"

/**
 * Every competition, as a career begun today plays it. Both calendars have the same ids,
 * so this list will do for names and kinds; anything about editions, dates, hosts or
 * formats must ask for the career's own (`competitionDefs`, `competitionDef`).
 */
export const COMPETITION_DEFS: CompetitionDef[] = [
  ...FIFA_DEFS,
  ...EUROPE_DEFS,
  ...CONTINENT_DEFS,
  ...CONCACAF_DEFS,
  ...REGIONAL_DEFS,
  ...INVITATIONAL_DEFS,
]

const index = (defs: CompetitionDef[]) => new Map(defs.map((d) => [d.id, d]))
const latest = index(COMPETITION_DEFS)
/** The first calendar: its own definitions where a later one changed them. */
const first = index([
  ...COMPETITION_DEFS,
  ...FIRST_FIFA_DEFS,
  ...FIRST_EUROPE_DEFS,
  ...FIRST_CONTINENT_DEFS,
  ...FIRST_CONCACAF_DEFS,
  ...FIRST_REGIONAL_DEFS,
])
const on = (of: OnCalendar) => (revised(of) ? latest : first)

/** The competitions of a career's calendar. */
export const competitionDefs = (of: OnCalendar): CompetitionDef[] => [...on(of).values()]

export function competitionDef(id: string, of: OnCalendar): CompetitionDef {
  const def = on(of).get(id)
  if (!def) throw new Error(`Unknown competition ${id}`)
  return def
}
