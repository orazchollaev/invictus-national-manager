/**
 * Youth tournaments in the world: the continental youth championships and the U-20
 * World Cup (competition/youth/). Every nation's youth side is picked by its own
 * coach from players of the age, the best first — but a player wanted by the senior
 * side, when it plays in the same weeks, stays with it. Matches are quick-simulated.
 *
 * What it gives the players: youth minutes (half a senior minute for development),
 * and for a good run a lift in morale and more minutes still; the player of the
 * tournament and its top scorer gain a little ability at once. The user hears of his
 * own nation's youngsters in the news and on the desk, and their standouts are shown
 * among his prospects.
 */
import type { ISODate, Player } from "../core/types"
import { pickSquad, pickXI } from "../ai/squad"
import { ageOn, fullName, matchAbility, surname } from "../players/ability"
import { nationTop } from "../players/quality"
import { deriveSeed, makeRng, streamFor } from "../core/rng"
import { compText, msg, nationText, stageText, type Msg } from "../core/text"
import { yearOf } from "../calendar/dates"
import { pickHosts } from "../competition/defs/helpers"
import {
  isYouthYear,
  U20_WORLD_CUP,
  YOUTH_DEFS,
  youthDef,
  type YouthDef,
} from "../competition/youth/defs"
import {
  advanceYouthKnockout,
  buildYouthKnockout,
  createYouthTournament,
  drawYouthGroups,
  groupsPlayed,
  youthDepth,
  youthPlacings,
} from "../competition/youth/runtime"
import { simYouthMatch, youthWinner, type YouthSide } from "../competition/youth/sim"
import type { YouthMatch, YouthStar, YouthState, YouthTournament } from "../competition/youth/types"
import type { World } from "./world"

export const YOUTH_TUNING = {
  squad: 21,
  /** How much a surprise in "qualifying" can move a nation, in strength points. */
  surprise: 8,
  /** Finished editions of each tournament kept in the save. */
  keep: 2,
  /** Minutes credited to a starter and to a substitute. */
  starterMin: 90,
  subMin: 25,
  /** Extra youth minutes per knockout round won: a deep run does a youngster good. */
  runMin: 90,
  /** Morale for a semi-final, and for winning it all. */
  moraleRun: 4,
  moraleWin: 8,
  /** Ability gained at once by the player of the tournament and its top scorer. */
  starBoost: 0.5,
  /** Standouts kept per edition, and the user's own on top. */
  stars: 8,
  ownStars: 3,
}

function eligible(p: Player, t: Pick<YouthTournament, "start" | "maxAge">): boolean {
  return !p.intlRetired && ageOn(p.born, t.start) <= t.maxAge
}

/** A nation's players of the age for an edition. */
function agePool(world: World, nation: string, t: Pick<YouthTournament, "start" | "maxAge">) {
  return world.pool(nation).filter((p) => eligible(p, t))
}

/**
 * The ability of the academy players the game does not follow, who make up a youth
 * side's numbers: a nation's pool holds only its best, so most youth sides have
 * fewer named youngsters than places.
 */
export function academyLevel(world: World, nation: string): number {
  const level = world.state.nations[nation]?.youthLevel ?? world.def(nation).youthLevel
  return Math.round(Math.max(15, (nationTop(level) - 22) * 0.85) * 10) / 10
}

/** The average of the best eleven, academy players filling the places nobody better takes. */
function elevenOf(abilities: number[], filler: number): number {
  const best = [...abilities, ...Array<number>(11).fill(filler)].sort((a, b) => b - a).slice(0, 11)
  return best.reduce((s, v) => s + v, 0) / 11
}

/** How good a nation's youngsters are for an edition. */
export function youthPower(
  world: World,
  nation: string,
  t: Pick<YouthTournament, "start" | "maxAge">
): number {
  const list = agePool(world, nation, t).map((p) => p.ca)
  return elevenOf(list, academyLevel(world, nation))
}

export function ensureYouth(world: World): YouthState {
  const s = world.state
  s.youth ??= { tournaments: [], roll: [] }
  scheduleYouth(world)
  return s.youth
}

/**
 * Create the editions of this year and next that have not started yet. Saves from
 * before youth tournaments get theirs on load; one already under way is skipped.
 */
export function scheduleYouth(world: World) {
  const s = world.state
  const y = (s.youth ??= { tournaments: [], roll: [] })
  const year = yearOf(s.date)
  const ctx = world.ctx()
  for (const def of YOUTH_DEFS)
    for (const ed of [year, year + 1]) {
      if (!isYouthYear(ed) || def.start(ed) <= s.date) continue
      const id = `${def.id}-${ed}`
      if (y.tournaments.some((t) => t.id === id)) continue
      const pool = ctx.ranked((n) =>
        def.confed === "FIFA" ? ctx.fifa(n) : ctx.confedMember(n) && ctx.confedOf(n) === def.confed
      )
      const hosts =
        def.awarded?.[ed]?.filter((h) => s.nations[h]) ?? pickHosts(ctx, `youth-${id}`, pool, 1)
      y.tournaments.push(createYouthTournament(def, ed, hosts))
    }
  y.tournaments.sort((a, b) => (a.start < b.start ? -1 : a.start > b.start ? 1 : 0))
}

/** The continental entry: hosts, then the strongest youth sides, with a surprise or two. */
function continentalEntrants(world: World, t: YouthTournament, def: YouthDef): string[] {
  const ctx = world.ctx()
  const rng = makeRng(deriveSeed(world.state.seed, "youth-entry", t.id))
  const scored = ctx
    .ranked((n) => ctx.confedMember(n) && ctx.confedOf(n) === def.confed)
    .map((n) => ({ n, power: youthPower(world, n, t) }))
    .filter((x) => x.power > 0)
    .map((x) => ({ ...x, draw: x.power + (rng() - 0.5) * YOUTH_TUNING.surprise }))
  const hosts = scored.filter((x) => t.hosts.includes(x.n))
  const rest = scored.filter((x) => !t.hosts.includes(x.n)).sort((a, b) => b.draw - a.draw)
  return [...hosts, ...rest]
    .slice(0, def.teams)
    .sort((a, b) => b.power - a.power)
    .map((x) => x.n)
}

/** The teams a continental edition sends to the U-20 World Cup, best first. */
export function worldCupQualifiers(t: YouthTournament, places: number, exclude: string[]) {
  return (t.placings ?? []).filter((n) => !exclude.includes(n)).slice(0, places)
}

/**
 * The U-20 World Cup: its hosts, and each confederation's places from its
 * continental tournament that year — or, where there was none (an old save, too
 * few teams), its best youth sides.
 */
function worldCupEntrants(world: World, t: YouthTournament, def: YouthDef): string[] {
  const ctx = world.ctx()
  const all = world.state.youth!.tournaments
  const power = new Map<string, number>()
  const powerOf = (n: string) => {
    if (!power.has(n)) power.set(n, ctx.fifa(n) ? youthPower(world, n, t) : 0)
    return power.get(n)!
  }
  const out = t.hosts.filter((h) => powerOf(h) > 0)
  for (const c of YOUTH_DEFS) {
    if (!c.worldCupPlaces || c.confed === "FIFA") continue
    const cont = all.find((x) => x.id === `${c.id}-${t.year}` && x.status === "done")
    const picked = cont
      ? worldCupQualifiers(cont, c.worldCupPlaces, out).filter((n) => powerOf(n) > 0)
      : []
    out.push(...picked)
    if (picked.length < c.worldCupPlaces) {
      const more = ctx
        .ranked((n) => ctx.confedOf(n) === c.confed && !out.includes(n) && powerOf(n) > 0)
        .sort((a, b) => powerOf(b) - powerOf(a))
        .slice(0, c.worldCupPlaces - picked.length)
      out.push(...more)
    }
  }
  if (out.length < def.teams)
    out.push(
      ...ctx
        .ranked((n) => !out.includes(n) && powerOf(n) > 0)
        .sort((a, b) => powerOf(b) - powerOf(a))
        .slice(0, def.teams - out.length)
    )
  return out.slice(0, def.teams).sort((a, b) => powerOf(b) - powerOf(a))
}

/** Every team in an edition's groups. */
export function youthTeams(t: YouthTournament): string[] {
  return t.groups.flatMap((g) => g.teams)
}

function link(t: YouthTournament) {
  return `/youth/${t.id}`
}

function comp(t: YouthTournament) {
  return compText(t.defId, t.year)
}

function scoreText(m: YouthMatch): Msg {
  const score = `${m.r![0]}–${m.r![1]}`
  return msg("news.youth.score", {
    home: nationText(m.h),
    away: nationText(m.a),
    score: m.p ? msg("news.youth.pens", { score, pens: `${m.p[0]}–${m.p[1]}` }) : score,
  })
}

/** The user's youngsters worth a look: goals, then appearances, then ability. */
function watchList(world: World, t: YouthTournament, nation: string, n = 3): string {
  const tally = t.tally ?? {}
  return (t.squads?.[nation] ?? [])
    .map((id) => world.state.players[id])
    .filter(Boolean)
    .sort(
      (a, b) =>
        (tally[b.id]?.[1] ?? 0) - (tally[a.id]?.[1] ?? 0) ||
        (tally[b.id]?.[0] ?? 0) - (tally[a.id]?.[0] ?? 0) ||
        b.ca - a.ca
    )
    .slice(0, n)
    .map((p) => fullName(p))
    .join(", ")
}

/** Name every side's squad on the eve of the tournament: senior duty first. */
function nameSquads(world: World, t: YouthTournament) {
  const s = world.state
  t.squads = {}
  t.power = {}
  t.tally = {}
  const date = t.start
  for (const team of youthTeams(t)) {
    // A senior side playing in these weeks keeps the players it has called up.
    const seniorBusy = world.fixturesOf(team, date, t.end).length > 0
    const senior = new Set(seniorBusy ? (s.nations[team]?.squad ?? []) : [])
    const pool = agePool(world, team, t).filter((p) => !senior.has(p.id))
    const ids = pickSquad(pool, date, YOUTH_TUNING.squad)
    const squad = ids.map((id) => s.players[id])
    const xi = pickXI(squad, "4-2-3-1", date).map((x) => x.playerId)
    t.squads[team] = [...xi, ...ids.filter((id) => !xi.includes(id))]
    const filler = academyLevel(world, team)
    t.power[team] =
      Math.round(
        elevenOf(
          xi.map((id) => matchAbility(s.players[id])),
          filler
        ) * 10
      ) / 10
  }
  t.status = "active"
  const me = s.career.nationId
  if (me && t.squads[me])
    world.news(
      "callup",
      msg("news.youth.squad", { comp: comp(t) }),
      msg("news.youth.watch", { list: watchList(world, t, me) }),
      true,
      link(t)
    )
}

function sideOf(world: World, t: YouthTournament, team: string): YouthSide {
  return {
    squad: (t.squads?.[team] ?? []).map((id) => world.state.players[id]).filter(Boolean),
    power: t.power?.[team] ?? 0,
    host: t.hosts.includes(team),
    filler: academyLevel(world, team),
  }
}

function play(world: World, t: YouthTournament, m: YouthMatch, knockout: boolean) {
  const rng = streamFor(world.state.seed, "youth", t.id, m.h, m.a, m.d)
  const played = simYouthMatch(m, sideOf(world, t, m.h), sideOf(world, t, m.a), knockout, rng)
  const tally = (t.tally ??= {})
  const goals = new Map<string, number>()
  for (const id of [...(m.sh ?? []), ...(m.sa ?? [])]) goals.set(id, (goals.get(id) ?? 0) + 1)
  for (const list of [played.home, played.away])
    list.forEach((p, i) => {
      const g = goals.get(p.id) ?? 0
      const row = (tally[p.id] ??= [0, 0])
      row[0]++
      row[1] += g
      p.u21Caps = (p.u21Caps ?? 0) + 1
      p.u21Goals = (p.u21Goals ?? 0) + g
      p.u21Min = (p.u21Min ?? 0) + (i < 11 ? YOUTH_TUNING.starterMin : YOUTH_TUNING.subMin)
    })
}

/** News of a knockout match of the user's youngsters. */
function knockoutNews(
  world: World,
  t: YouthTournament,
  m: YouthMatch,
  round: string,
  last: boolean
) {
  const me = world.state.career.nationId
  if (!me || (m.h !== me && m.a !== me)) return
  const won = youthWinner(m) === me
  const title = won
    ? last
      ? msg("news.youth.champions", { comp: comp(t), nation: nationText(me) })
      : msg("news.youth.through", {
          comp: comp(t),
          stage: stageText(round),
          nation: nationText(me),
        })
    : msg("news.youth.out", { comp: comp(t), stage: stageText(round), nation: nationText(me) })
  world.news("tournament", title, scoreText(m), true, link(t))
}

function groupNews(world: World, t: YouthTournament, through: string[]) {
  const me = world.state.career.nationId
  if (!me || !youthTeams(t).includes(me)) return
  const key = through.includes(me) ? "news.youth.through" : "news.youth.out"
  world.news(
    "tournament",
    msg(key, { comp: comp(t), stage: stageText("Group stage"), nation: nationText(me) }),
    msg("news.youth.watch", { list: watchList(world, t, me) }),
    true,
    link(t)
  )
}

/** The end: standouts, what the players take from it, the news; then forget the detail. */
function finish(world: World, t: YouthTournament) {
  const s = world.state
  const power = (n: string) => t.power?.[n] ?? 0
  const final = t.rounds[t.rounds.length - 1]?.matches[0]
  t.winner = final ? youthWinner(final) : undefined
  t.runnerUp = final && t.winner ? (final.h === t.winner ? final.a : final.h) : undefined
  t.placings = youthPlacings(t, power)
  t.status = "done"
  const depth = youthDepth(t)
  const rounds = t.rounds.length
  for (const [team, d] of depth) {
    const won = Math.max(0, d - 1)
    for (const id of t.squads?.[team] ?? []) {
      const p = s.players[id]
      if (!p) continue
      if (won) p.u21Min = (p.u21Min ?? 0) + won * YOUTH_TUNING.runMin
      // A semi-final or better.
      if (rounds >= 2 && d >= rounds - 1)
        p.morale = Math.min(
          100,
          p.morale + (team === t.winner ? YOUTH_TUNING.moraleWin : YOUTH_TUNING.moraleRun)
        )
    }
  }

  // Standouts: goals, games, how far the side went and the player's quality.
  const tally = t.tally ?? {}
  const rows = Object.entries(tally)
    .map(([id, [apps, goals]]) => ({ p: s.players[id], apps, goals }))
    .filter((r) => r.p)
    .map((r) => ({
      ...r,
      nation: r.p.nationId,
      score: r.goals * 3 + r.apps + (depth.get(r.p.nationId) ?? 0) * 2 + r.p.ca / 10,
    }))
    .sort((a, b) => b.score - a.score)
  const me = s.career.nationId
  const stars: YouthStar[] = rows.slice(0, YOUTH_TUNING.stars).map((r, i) => ({
    id: r.p.id,
    nation: r.nation,
    apps: r.apps,
    goals: r.goals,
    ...(i === 0 ? { best: true } : {}),
  }))
  if (me)
    for (const r of rows.filter((x) => x.nation === me).slice(0, YOUTH_TUNING.ownStars))
      if (!stars.some((x) => x.id === r.p.id))
        stars.push({ id: r.p.id, nation: r.nation, apps: r.apps, goals: r.goals })
  t.stars = stars
  const scorer = [...rows].sort((a, b) => b.goals - a.goals || b.score - a.score)[0]
  for (const p of new Set([rows[0]?.p, scorer?.p]))
    if (p) p.ca = Math.min(p.pa, Math.round((p.ca + YOUTH_TUNING.starBoost) * 10) / 10)

  if (t.winner) {
    s.youth!.roll.push([t.defId, t.year, t.winner])
    if (t.winner !== me && final?.r)
      world.news(
        "tournament",
        msg("news.youth.winner", { comp: comp(t), nation: nationText(t.winner) }),
        msg("news.youth.winnerBody", {
          score: scoreText(final),
          name: rows[0] ? fullName(rows[0].p) : "—",
        }),
        !!me && youthTeams(t).includes(me),
        link(t)
      )
  }

  // Only the user's squad and its figures are kept, for his screens.
  const mine = me ? t.squads?.[me] : undefined
  t.squads = mine ? { [me!]: mine } : undefined
  const own = Object.fromEntries(
    (mine ?? []).filter((id) => tally[id]).map((id) => [id, tally[id]])
  )
  if (Object.keys(own).length) t.tally = own
  else delete t.tally
  delete t.power
  pruneYouth(world)
}

/** Keep the editions to come and the last few of each tournament. */
export function pruneYouth(world: World) {
  const y = world.state.youth
  if (!y) return
  const done = new Map<string, YouthTournament[]>()
  for (const t of y.tournaments)
    if (t.status === "done") done.set(t.defId, [...(done.get(t.defId) ?? []), t])
  const drop = new Set<YouthTournament>()
  for (const list of done.values())
    for (const t of list.sort((a, b) => b.year - a.year).slice(YOUTH_TUNING.keep)) drop.add(t)
  if (drop.size) y.tournaments = y.tournaments.filter((t) => !drop.has(t))
}

/** Draws due, squads named on the eve, today's matches played, rounds moved on. */
export function advanceYouth(world: World) {
  const s = world.state
  const y = s.youth
  if (!y) return
  const date: ISODate = s.date
  for (const t of y.tournaments) {
    if (t.status === "done" || date < t.drawDate) continue
    const def = youthDef(t.defId)
    if (!def) continue
    if (!t.groups.length) {
      const entrants =
        def.id === U20_WORLD_CUP
          ? worldCupEntrants(world, t, def)
          : continentalEntrants(world, t, def)
      if (entrants.length < 2) {
        t.status = "done"
        continue
      }
      drawYouthGroups(t, def, entrants, makeRng(deriveSeed(s.seed, "youth-draw", t.id)))
      const me = s.career.nationId
      if (def.id === U20_WORLD_CUP && me && entrants.includes(me) && !t.hosts.includes(me))
        world.news(
          "tournament",
          msg("news.youth.qualified", { comp: comp(t), nation: nationText(me) }),
          msg("news.youth.qualifiedBody"),
          true,
          link(t)
        )
    }
    if (!t.squads && date >= t.start) nameSquads(world, t)
    if (t.status !== "active") continue
    for (const g of t.groups)
      for (const m of g.matches) if (!m.r && m.d <= date) play(world, t, m, false)
    if (!groupsPlayed(t)) continue
    if (t.rounds.length && !t.rounds[0].matches.length) {
      const through = buildYouthKnockout(t, (n) => t.power?.[n] ?? 0)
      groupNews(world, t, through)
    }
    for (let i = 0; i < t.rounds.length; i++)
      for (const m of t.rounds[i].matches)
        if (!m.r && m.d <= date) {
          play(world, t, m, true)
          knockoutNews(world, t, m, t.rounds[i].name, i === t.rounds.length - 1)
        }
    if (!t.rounds.length || advanceYouthKnockout(t)) finish(world, t)
  }
}

/** Surname of a player still in the world, for compact lists. */
export function youthName(world: World, id: string): string {
  const p = world.state.players[id]
  return p ? surname(p) : "—"
}
