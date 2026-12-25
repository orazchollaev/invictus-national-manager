/**
 * Dual nationals. A nation's diaspora — the share of its players whose roots lie
 * in another football culture (Germany's Turkish heritage, France's West African,
 * the Netherlands' Caribbean) — gives some of its players a second nation they
 * could still choose to represent.
 *
 * As in FIFA's rules, a senior competitive match ties him for good; friendlies do
 * not. Until then:
 *   - the manager can approach a player eligible for his nation and try to win
 *     him over (approachChance weighs the two nations and the player's chances
 *     at home), and
 *   - his own untied dual nationals can be won over the other way: each January
 *     a young one he has not called up all year may choose the other nation.
 */
import { addDays } from "../calendar/dates"
import { standing } from "../career/coaches"
import { clamp, streamFor, type Rng } from "../core/rng"
import { msg, nationText } from "../core/text"
import { ageOn, fullName } from "./ability"
import type { NationDef, Player } from "../core/types"
import type { World } from "../world/world"

export const HERITAGE_TUNING = {
  /** Share of a nation's diaspora weight that becomes eligible elsewhere. */
  share: 0.45,
  /** Days before an approach to the same player can be made again. */
  approachCooldown: 180,
  /** Rivals court the untied only up to this age. */
  poachMaxAge: 23,
  poachChance: 0.3,
  /** Players this deep in his current nation's pool count as in contention there. */
  contention: 26,
  /**
   * On the start date the best this many of a nation's players aged `seniorAge` or more
   * count as established internationals: tied, as their real caps would have them.
   */
  seniorDepth: 35,
  seniorAge: 21,
} as const

const T = HERITAGE_TUNING

/** Culture → the nations whose own players mostly come from it. */
export function primaryCultures(defs: Iterable<NationDef>): Map<string, string[]> {
  const out = new Map<string, string[]>()
  for (const d of defs) {
    if (d.banned || !d.cultures.length) continue
    const [culture] = [...d.cultures].sort((a, b) => b[1] - a[1])[0]
    const list = out.get(culture)
    if (list) list.push(d.id)
    else out.set(culture, [d.id])
  }
  return out
}

/** Give a player his second nation, if his roots give him one. */
export function assignHeritage(
  p: Player,
  def: NationDef,
  primary: Map<string, string[]>,
  rng: Rng
) {
  p.eligible = []
  const own = [...def.cultures].sort((a, b) => b[1] - a[1])[0]?.[0]
  const abroad = def.cultures.filter(
    ([c]) => c !== own && primary.get(c)?.some((n) => n !== def.id)
  )
  const weight = abroad.reduce((s, [, w]) => s + w, 0)
  if (!weight || rng() >= (weight / 100) * T.share) return
  let pick = rng() * weight
  const [culture] = abroad.find(([, w]) => (pick -= w) < 0) ?? abroad[0]
  const nations = primary.get(culture)!.filter((n) => n !== def.id)
  p.eligible = [nations[Math.floor(rng() * nations.length)]]
}

/**
 * Saves from before dual nationals: every player gets his heritage once, and is
 * taken as tied if he already has caps (the save never kept which were friendlies).
 * New worlds, and saves from before version 2, also tie the established internationals:
 * the starting players carry no caps, but the best senior ones have long played
 * competitive matches for their nation — a banned nation's too.
 */
export function ensureHeritage(world: World) {
  const s = world.state
  if ((s.heritage ?? 0) >= 2) return
  if (!s.heritage) {
    const primary = primaryCultures(world.defs.values())
    for (const p of Object.values(s.players)) {
      const def = world.defs.get(p.nationId)
      if (def && p.eligible === undefined)
        assignHeritage(p, def, primary, streamFor(s.seed, "heritage", p.id))
      p.tied ??= p.caps > 0
    }
  }
  tieSeniorInternationals(world)
  s.heritage = 2
}

/** Every nation's best senior players are taken as capped in competitive matches. */
function tieSeniorInternationals(world: World) {
  const date = world.state.date
  for (const id of Object.keys(world.state.nations)) {
    const seniors = world
      .pool(id)
      .filter((p) => !p.intlRetired && ageOn(p.born, date) >= T.seniorAge)
      .sort((a, b) => b.ca - a.ca)
      .slice(0, T.seniorDepth)
    for (const p of seniors) p.tied = true
  }
}

/** Whether he can still choose `nationId`. */
export function canSwitchTo(p: Player, nationId: string): boolean {
  return !p.tied && !p.intlRetired && p.nationId !== nationId && !!p.eligible?.includes(nationId)
}

/** Players who could still choose this nation, best first. */
export function eligibleFor(world: World, nationId: string): Player[] {
  return world
    .playerList()
    .filter((p) => canSwitchTo(p, nationId))
    .sort((a, b) => b.ca - a.ca)
}

/** Whether he is among the players his current nation would call. */
function inContention(world: World, p: Player): boolean {
  const pool = world.pool(p.nationId).filter((x) => !x.intlRetired)
  const better = pool.filter((x) => x.ca > p.ca).length
  return better < T.contention
}

/**
 * How likely he is to say yes: a stronger nation than the one he has pulls him,
 * and so does the chance of playing — a player his own nation overlooks listens.
 */
export function approachChance(world: World, p: Player, to: string): number {
  const pull = (standing(world, p.nationId) - standing(world, to)) * 0.8
  const prospects = inContention(world, p) ? -0.25 : 0.15
  const mood = (p.morale - 60) / 200
  return clamp(0.35 + pull + prospects + mood, 0.05, 0.85)
}

/** When he can be approached again, or null if he can be now. */
export function nextApproach(world: World, p: Player): string | null {
  const last = world.state.career.approaches?.[p.id]
  if (!last) return null
  const due = addDays(last, T.approachCooldown)
  return due > world.state.date ? due : null
}

/** He changes allegiance: from now on he is in the other nation's pool. */
function switchNation(world: World, p: Player, to: string) {
  world.movePlayer(p, to)
  p.eligible = []
  p.morale = 70
}

/** The manager makes his case. Null when the approach is not open. */
export function approach(world: World, playerId: string): { yes: boolean } | null {
  const me = world.state.career.nationId
  const p = world.state.players[playerId]
  if (!me || !p || !canSwitchTo(p, me) || nextApproach(world, p)) return null
  const rng = streamFor(world.state.seed, "approach", p.id, world.state.date)
  const yes = rng() < approachChance(world, p, me)
  ;(world.state.career.approaches ??= {})[p.id] = world.state.date
  if (yes) {
    const from = p.nationId
    switchNation(world, p, me)
    world.news(
      "callup",
      msg("heritage.news.joinedTitle", { name: fullName(p) }),
      msg("heritage.news.joinedBody", { name: fullName(p), from: nationText(from) }),
      true,
      `/player/${p.id}`
    )
  }
  return { yes }
}

/** A senior competitive match ties him to the nation he played it for. */
export function tieAfterMatch(p: Player, competitive: boolean) {
  if (competitive) p.tied = true
}

/**
 * 1 January: the other nation courts his untied young dual nationals. One he has
 * not called up in a year, and who would make the other squad, may choose it.
 */
export function rivalsCourt(world: World) {
  const me = world.state.career.nationId
  if (!me) return
  const date = world.state.date
  const rng = streamFor(world.state.seed, "court", me, date)
  for (const p of world.pool(me)) {
    const to = p.eligible?.[0]
    if (!to || !canSwitchTo(p, to) || ageOn(p.born, date) > T.poachMaxAge) continue
    if (p.lastCall && p.lastCall >= addDays(date, -365)) continue
    const better = world.pool(to).filter((x) => !x.intlRetired && x.ca > p.ca).length
    if (better >= T.contention || rng() >= T.poachChance) continue
    switchNation(world, p, to)
    world.news(
      "callup",
      msg("heritage.news.lostTitle", { name: fullName(p) }),
      msg("heritage.news.lostBody", { name: fullName(p), to: nationText(to) }),
      true,
      `/player/${p.id}`
    )
  }
}
