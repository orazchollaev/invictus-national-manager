/**
 * Job offers: which federations are looking, whom they would call, and the call itself.
 * Both the user's career (career.ts) and the coaches' market (coaches.ts) stand on it.
 */
import type { World } from "../world/world"
import { addDays } from "../calendar/dates"
import { deriveSeed, makeRng } from "../core/rng"
import { msg, nationText } from "../core/text"
import { atTournament } from "./progress"
import { CAREER_TUNING } from "./tuning"

const T = CAREER_TUNING

/** Nations whose head coach's job is open, best-ranked first. */
function vacancies(world: World): string[] {
  return world.ctx().ranked((t) => world.state.nations[t]?.coachId === null)
}

/** How far down the ranking the manager's name reaches: 0 is the very top. */
export function reachIndex(world: World): number {
  // Reputation 100 reaches the very top; 30 reaches about the 120th-ranked nation.
  return Math.round(world.ctx().ranked().length * (1 - world.state.career.reputation / 110))
}

/** A manager in work is open to an approach today (see `offerGapDays`). */
function approachable(world: World): boolean {
  const c = world.state.career
  const date = world.state.date
  if (atTournament(world) || c.offers.length) return false
  if (addDays(c.since, T.offerSettleDays) > date) return false
  return !c.lastOffer || addDays(c.lastOffer, T.offerGapDays) <= date
}

function offerJob(world: World, nationId: string) {
  const c = world.state.career
  if (c.offers.some((o) => o.nationId === nationId)) return
  const expires = addDays(world.state.date, 21)
  c.offers.push({ nationId, expires })
  c.lastOffer = world.state.date
  world.state.pendingOffer = nationId
  world.news(
    "job",
    msg("news.offer.title", { nation: nationText(nationId) }),
    msg("news.offer.body", { nation: nationText(nationId), date: expires }),
    true,
    "/career"
  )
}

/**
 * Offers come only from federations without a coach, whose standing matches the
 * manager's reputation. A manager out of work hears from the smaller ones; one in
 * work only from bigger nations than his own.
 */
export function makeOffers(world: World, unemployed = false) {
  const c = world.state.career
  if (c.nationId && !approachable(world)) return
  const rng = makeRng(deriveSeed(world.state.seed, "offers", world.state.date))
  const ranked = world.ctx().ranked()
  const current = c.nationId ? ranked.indexOf(c.nationId) : ranked.length
  const reach = reachIndex(world)
  // Not straight back to the job he has just left.
  const left = c.history[c.history.length - 1]
  const justLeft = !c.nationId && left?.to === world.state.date ? left.nationId : null
  const pool = vacancies(world).filter((t) => {
    const i = ranked.indexOf(t)
    return (
      t !== c.nationId &&
      t !== justLeft &&
      i >= Math.max(0, reach - 15) &&
      (unemployed || i <= current - T.offerStepUp)
    )
  })
  const count = unemployed ? 3 : rng() < (T.offerChance * c.reputation) / 100 ? 1 : 0
  for (let i = 0; i < count && pool.length; i++)
    offerJob(world, pool.splice(Math.floor(rng() * Math.min(pool.length, 12)), 1)[0])
}

/**
 * A job has just fallen vacant: the federation may call the user first. One out of
 * work is not called by every federation at once: a few offers at a time, and the
 * better his name, the likelier the call.
 */
export function pitchVacancy(world: World, nationId: string) {
  const c = world.state.career
  if (c.nationId && !approachable(world)) return
  const ranked = world.ctx().ranked()
  const i = ranked.indexOf(nationId)
  if (i < 0 || i < reachIndex(world) - 15) return
  const rng = makeRng(deriveSeed(world.state.seed, "pitch", nationId, world.state.date))
  if (c.nationId) {
    if (i > ranked.indexOf(c.nationId) - T.offerStepUp) return
    if (rng() >= (T.offerChance * c.reputation) / 100) return
  } else {
    if (c.offers.length >= T.maxOffers) return
    if (rng() >= 0.3 + (0.4 * c.reputation) / 100) return
  }
  offerJob(world, nationId)
}
