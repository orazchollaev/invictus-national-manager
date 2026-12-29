/**
 * The world: every nation, player, competition and fixture, moved forward one day at
 * a time. Pure engine code — the app's store owns an instance and persists `state`.
 *
 * `advance()` runs days until something needs the user (his call-up is due, his team
 * plays, a job event) and returns that interrupt.
 */
import {
  compText,
  groupText,
  joinText,
  lower,
  msg,
  nationText,
  numText,
  stageText,
  type Msg,
  type Text,
} from "../core/text"
import { CENTRES } from "@/domain/static/geo"
import { CAPITALS } from "@/domain/static/stadiums"
import { awardedHosts } from "@/domain/static/start"
import { venueConditions, type Conditions } from "./conditions"
import type { Club, Confed, ISODate, NationDef, Player, PlayerSeason } from "../core/types"
import type { CompContext } from "../competition/runtime"
import { advanceCompetition, createInstance, isOver, tournamentTeams } from "../competition/runtime"
import { advancedFrom, stagesAfter } from "../competition/advance"
import { competitionDef, competitionDefs } from "../competition/defs"
import type {
  CompactResult,
  CompetitionInstance,
  Fixture,
  FixtureEvent,
  Importance,
} from "../competition/types"
import { addDays, daysBetween, yearOf } from "../calendar/dates"
import { windowAt, windowNear, windowsForYear, type MatchWindow } from "../calendar/windows"
import { clubsAfterMatch, ensureClubTies } from "../clubs/dealings"
import { profileOf, type ClubProfile } from "../clubs/profile"
import { NEUTRAL, relOf, settle, withholds } from "../clubs/ties"
import { deriveSeed, makeRng, pick, shuffle, streamFor } from "../core/rng"
import { playMatch, type MatchSetup } from "../match/engine"
import type { MatchReport, SheetSlot, Side, Strain, Tactics, TeamSheet } from "../match/types"
import { advise, scoutReport, type ScoutReport } from "../match/scouting"
import { expectedResult, rankingUpdate, rebalance } from "../core/ranking"
import {
  aiMentality,
  aiTeamSheet,
  available,
  pickBench,
  pickSquad,
  pickTakers,
  squadStrength,
} from "../ai/squad"
import { FORMATIONS } from "../match/formations"
import { matchAbility, positionFit } from "../players/ability"
import { ageOn, fullName } from "../players/ability"
import { indexClubs, showcased, summerMove, type ClubIndex } from "../players/clubs"
import { nationTop } from "../players/quality"
import {
  isPlaceholder,
  makePlaceholder,
  parsePlaceholder,
  placeholderConfed,
  placeholderBase,
  placeholderLabel,
} from "../competition/placeholders"
import {
  baselineReputation,
  ensureFederation,
  homeBoost,
  initialStadium,
  reputationAfter,
  yearlyFederation,
} from "./federation"
import { driftTrend, generationBoost, rollGeneration, wonderChance } from "./eras"
import {
  completeProjects,
  ensureStadiums,
  hostCheck,
  hostLevelOf,
  hostRequirement,
  initialStadiums,
  prepareToHost,
  stadiumLevel,
  venueOf,
  withProjects,
  yearlyInvestment,
  type HostLevel,
} from "./stadiums"
import {
  clubWeek,
  developSeason,
  intakeSize,
  intlRetirementChance,
  matchInjury,
  newgen,
  retirementChance,
  VETERAN_AGE,
} from "../players/lifecycle"
import { ensureAttrs } from "../players/attributes"
import type {
  FriendlyChoice,
  Interrupt,
  Generation,
  NationState,
  NewsItem,
  NewsKind,
  Stadium,
  UserTeam,
  WorldState,
} from "./types"
import {
  afterCompetition,
  afterUserResult,
  checkContract,
  checkObjectives,
  ensureCareer,
  expireOffers,
  monthlyDrift,
  playerMoments,
  refreshObjectives,
  setAmbition,
  youthObjective,
  rankingObjective,
} from "../career/career"
import { checkMilestones } from "../career/milestones"
import { finishLeaders } from "../career/awards"
import { recordStats } from "../competition/stats"
import { lateRound, YELLOW_LIMIT } from "../competition/bookings"
import { judgePromises } from "../players/talks"
import { checkChallenge } from "../career/challenges"
import { assistantOnCallup, fitnessOnInjury, gkGrowthBoost } from "../career/staff"
import { assistantCamp, campAfterMatch, campBoost, campStrain, openCamp } from "../career/camp"
import {
  assignHeritage,
  ensureHeritage,
  primaryCultures,
  rivalsCourt,
  tieAfterMatch,
} from "../players/heritage"
import {
  arrangeMatchPress,
  arrangePress,
  assistantPress,
  dropStalePress,
  expirePress,
} from "../career/press"
import {
  coachesMonthly,
  coachesSeason,
  coachResult,
  ensureCoaches,
  fillVacancies,
  maybeFormerPlayer,
} from "../career/coaches"
import { crowdBoost, supportOf } from "../career/support"
import { rivalry } from "./rivals"
import { recordCleanSheets, recordMatch, recordRanks } from "./records"
import { expireInvite, maybeInvite, seenInvite } from "./invitational"
import { pruneOldFixtures, slimOldReports } from "./prune"
import { developmentMinutes, ensureU21, planU21, playU21 } from "./u21"
import { advanceYouth, ensureYouth, scheduleYouth } from "./youth"

export interface WorldStatics {
  nations: NationDef[]
  clubs: Club[]
}

const DECISIVE_IMPORTANCE: Importance[] = [
  "continental-ko",
  "world-cup-ko",
  "nations-league-finals",
]
/** What rides on a fixture, for the commentary at kick-off: a final, a derby, a knockout tie. */
function stakesOf(f: Fixture): MatchSetup["stakes"] {
  if (f.knockout && JSON.stringify(f.label).includes(JSON.stringify(stageText("Final"))))
    return "final"
  if (rivalry(f.home, f.away)) return "derby"
  return f.knockout ? "knockout" : undefined
}

/** A one-match ban, served in `compId` ("friendly": in friendlies only). */
function suspend(p: Player, compId: string) {
  p.banned = p.banned && p.banComp === compId ? p.banned + 1 : Math.max(1, p.banned ?? 0)
  p.banComp = compId
}

/**
 * Work on the world in steps: it may be left between any two of them and taken up again
 * later, as long as nothing else changes the world meanwhile.
 */
export type Steps<T = void> = Generator<void, T, void>

/** Every step at once. */
function finish<T>(steps: Steps<T>): T {
  for (;;) {
    const step = steps.next()
    if (step.done) return step.value
  }
}

/** Players whose club week makes up one step. */
const WEEK_STEP = 400

const SQUAD_KEY_TOURNAMENT = new Set(["world-cup", "continental", "regional", "super-cup"])

/**
 * The user's nation plays and grows a little above its means, so good management
 * shows: a small lift in ability points in every match, and faster development.
 */
export const USER_EDGE = { match: 0.8, growth: 0.15 } as const

/**
 * A season entry without its attributes. A new object rather than `delete`, which
 * would leave tens of thousands of entries as slow, larger dictionary-mode objects.
 */
function withoutAttrs(h: PlayerSeason): PlayerSeason {
  return { season: h.season, ca: h.ca, clubId: h.clubId, caps: h.caps, goals: h.goals }
}

/** Seasons of history kept for an international, or anyone of the user's nation. */
export const FULL_HISTORY = 25
/**
 * Seasons kept for everyone else: enough for the ability chart's recent shape and the
 * season's gain. Some 18,000 players with 25 seasons each were a large part of a
 * long save, and nearly all of them never play an international.
 */
export const SHORT_HISTORY = 4

/** Drop the oldest seasons beyond what this player keeps. */
function trimHistory(p: Player, userNation: string | null) {
  const keep = p.caps > 0 || p.nationId === userNation ? FULL_HISTORY : SHORT_HISTORY
  if (p.history.length > keep) p.history.splice(0, p.history.length - keep)
}

export class World {
  state: WorldState
  readonly defs = new Map<string, NationDef>()
  readonly clubs = new Map<string, Club>()
  readonly clubIndex: ClubIndex
  private byDate = new Map<ISODate, string[]>()
  /** Every fixture of each nation, in the order they were made. */
  private byNation = new Map<string, Set<string>>()
  private busyIndex = new Set<string>()
  private poolIndex = new Map<string, string[]>()
  private strengthCache = new Map<string, number>()
  /**
   * `Object.values(state.players)`, kept between calls: with ~18k players that walk costs
   * tens of ms. Built from `Object.values` so the order (and every draw that follows it)
   * is the same; dropped whenever a player is added or removed.
   */
  private playerCache: Player[] | null = null
  /** Window → the tournament squad of each nation in it, cleared whenever fixtures are added. */
  private periodCache = new Map<string, Map<string, string>>()
  /** nation|window key → whether its matches in that window are all friendlies. */
  private friendlyWindows = new Map<string, boolean>()
  private profiles = new Map<string, ClubProfile>()
  /** The nations by ranking points, and the points that order was made from. */
  private ranking: { nations: NationState[]; points: number[]; order: NationState[] } | null = null

  constructor(state: WorldState, statics: WorldStatics) {
    this.state = state
    for (const n of statics.nations)
      this.defs.set(n.id, state.bansLifted?.includes(n.id) ? { ...n, banned: undefined } : n)
    for (const c of statics.clubs) this.clubs.set(c.id, c)
    this.clubIndex = indexClubs(statics.clubs)
    for (const n of Object.values(state.nations)) {
      ensureFederation(n)
      ensureStadiums(n, this.defs.get(n.id), state.date)
    }
    for (const p of Object.values(state.players)) {
      ensureAttrs(p)
      // Saves from before only the newest season kept its attributes.
      for (let i = 0; i < p.history.length - 1; i++)
        if (p.history[i].attrs) p.history[i] = withoutAttrs(p.history[i])
      // Saves from before uncapped players kept only their last few seasons.
      trimHistory(p, state.career.nationId)
    }
    this.dropRetiredEditions()
    this.reindex()
    // A long-running save is trimmed on load, not only as time passes.
    pruneOldFixtures(this)
    slimOldReports(this)
    ensureCoaches(this)
    ensureCareer(this)
    ensureU21(this)
    ensureYouth(this)
    ensureClubTies(this)
    ensureHeritage(this)
    this.settleHeldFriendlies()
  }

  // ── Indexes ───────────────────────────────────────────────────────────────

  /** Rebuild what is derived from clubs and players after the save editor changed them. */
  refreshAfterEdit() {
    this.clubIndex.clear()
    for (const [nationId, tiers] of indexClubs(this.clubs.values()))
      this.clubIndex.set(nationId, tiers)
    this.strengthCache.clear()
    this.profiles.clear()
    this.reindex()
  }

  /** Where a club is, how big it is and what it can do; worked out once. */
  clubProfile(clubId: string): ClubProfile {
    let profile = this.profiles.get(clubId)
    if (!profile) {
      const club = this.clubs.get(clubId)!
      profile = profileOf(club, this.defs.get(club.nationId))
      this.profiles.set(clubId, profile)
    }
    return profile
  }

  /** The club's goodwill towards the manager, 0–100. */
  clubRel(clubId: string): number {
    return relOf(this.state.clubTies, clubId)
  }

  /** Every player in the world, in `Object.values(state.players)` order. */
  playerList(): Player[] {
    return (this.playerCache ??= Object.values(this.state.players))
  }

  reindex() {
    this.playerCache = null
    this.byDate.clear()
    this.byNation.clear()
    this.busyIndex.clear()
    for (const f of Object.values(this.state.fixtures)) this.indexFixture(f)
    this.poolIndex.clear()
    for (const p of this.playerList()) this.addToPool(p)
  }

  private indexFixture(f: Fixture) {
    this.periodCache.clear()
    this.friendlyWindows.clear()
    const list = this.byDate.get(f.date)
    if (list) list.push(f.id)
    else this.byDate.set(f.date, [f.id])
    this.busyIndex.add(`${f.home}|${f.date}`)
    this.busyIndex.add(`${f.away}|${f.date}`)
    for (const team of [f.home, f.away]) {
      const set = this.byNation.get(team)
      if (set) set.add(f.id)
      else this.byNation.set(team, new Set([f.id]))
    }
  }

  private addToPool(p: Player) {
    const list = this.poolIndex.get(p.nationId)
    if (list) list.push(p.id)
    else this.poolIndex.set(p.nationId, [p.id])
  }

  private primaryCache: Map<string, string[]> | null = null
  /** Culture → the nations it is the main culture of (for dual nationals). */
  cultures(): Map<string, string[]> {
    return (this.primaryCache ??= primaryCultures(this.defs.values()))
  }

  /** A dual national changes allegiance: out of one pool, into the other. */
  movePlayer(p: Player, to: string) {
    const list = this.poolIndex.get(p.nationId)
    if (list) {
      const i = list.indexOf(p.id)
      if (i >= 0) list.splice(i, 1)
    }
    this.strengthCache.delete(p.nationId)
    p.nationId = to
    this.addToPool(p)
    this.strengthCache.delete(to)
  }

  pool(nationId: string): Player[] {
    return (this.poolIndex.get(nationId) ?? []).map((id) => this.state.players[id]).filter(Boolean)
  }

  player(id: string): Player {
    return this.state.players[id]
  }

  nation(id: string): NationState {
    return this.state.nations[id] ?? placeholderNation(id)
  }

  /** A nation's static facts; a placeholder gets a stand-in with its label as name. */
  def(id: string): NationDef {
    return this.defs.get(id) ?? placeholderDef(id)
  }

  /** FIFA ranking position, or 0 for a team outside FIFA. */
  fifaRank(id: string): number {
    if (this.def(id).nonFifa) return 0
    return (
      this.ctx()
        .ranked((t) => !this.def(t).nonFifa)
        .indexOf(id) + 1
    )
  }

  fixturesOn(date: ISODate): Fixture[] {
    return (this.byDate.get(date) ?? []).map((id) => this.state.fixtures[id]).filter(Boolean)
  }

  fixturesOf(nationId: string, from?: ISODate, to?: ISODate): Fixture[] {
    return [...(this.byNation.get(nationId) ?? [])]
      .map((id) => this.state.fixtures[id])
      .filter(
        (f) =>
          f &&
          (f.home === nationId || f.away === nationId) &&
          (!from || f.date >= from) &&
          (!to || f.date <= to)
      )
      .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0))
  }

  get userNation(): string | null {
    return this.state.career.nationId
  }

  // ── Competition context ───────────────────────────────────────────────────

  /**
   * The confederations a place still to be decided can turn out to be. An
   * inter-confederation play-off winner is one of the teams on its side of
   * the bracket, so a draw keeps only those confederations out of its group.
   */
  private placeholderConfeds(id: string): Confed[] {
    const { compId, defId, slot } = parsePlaceholder(id)
    if (defId !== "wcq-ic") return [placeholderConfed(id) as Confed]
    const ties =
      this.state.competitions[compId]?.stages[0]?.rounds?.[0]?.ties.slice(slot * 2, slot * 2 + 2) ??
      []
    const teams = ties.flatMap((t) => [t.home, t.away]).filter((t): t is string => !!t)
    const confeds = [...new Set(teams.map((t) => this.def(t)?.confed).filter(Boolean))] as Confed[]
    return confeds.length ? confeds : ["PLAYOFF" as Confed]
  }

  /**
   * Every nation, most ranking points first. Asked for many times a day and by most
   * screens, but the points only move with a result: the last order stands until they do.
   */
  private byPoints(): NationState[] {
    const nations = Object.values(this.state.nations)
    const last = this.ranking
    if (
      last?.nations.length === nations.length &&
      nations.every((n, i) => n === last.nations[i] && n.points === last.points[i])
    )
      return last.order
    const order = [...nations].sort((a, b) => b.points - a.points)
    this.ranking = { nations, points: nations.map((n) => n.points), order }
    return order
  }

  ctx(): CompContext {
    const s = this.state
    return {
      date: s.date,
      seed: s.seed,
      calendar: s.calendar,
      awardedHosts: awardedHosts(s),
      confedOf: (t) =>
        isPlaceholder(t) ? (placeholderConfed(t) as Confed) : (this.def(t)?.confed ?? "UEFA"),
      confedsOf: (t) =>
        isPlaceholder(t) ? this.placeholderConfeds(t) : [this.def(t)?.confed ?? "UEFA"],
      subFeds: (t) => this.def(t)?.subFeds ?? [],
      centre: (t) => this.def(t)?.centre ?? CENTRES[t],
      points: (t) => s.nations[t]?.points ?? 0,
      ranked: (filter) =>
        this.byPoints()
          .filter((n) => !this.def(n.id).banned && (!filter || filter(n.id)))
          .map((n) => n.id),
      fifa: (t) => !this.def(t).nonFifa,
      confedMember: (t) => this.def(t).nonFifa !== "regional",
      instance: (id) => s.competitions[id],
      fixture: (id) => s.fixtures[id],
      addFixture: (f) => {
        s.fixtures[f.id] = f
        this.indexFixture(f)
      },
      busy: (team, date) =>
        this.busyIndex.has(`${team}|${date}`) ||
        this.busyIndex.has(`${team}|${addDays(date, -1)}`) ||
        this.busyIndex.has(`${team}|${addDays(date, 1)}`),
      stature: (t) => (s.nations[t]?.reputation ?? 5) * (s.nations[t]?.stadium ?? 3),
      readiness: (teams, level) => this.hostReadiness(teams, level),
      bid: (t, level) => t === s.career.nationId && !!s.career.bids?.includes(level),
      hosted: (t) =>
        Object.values(s.competitions)
          .filter((c) => c.kind !== "qualifier" && c.hosts.includes(t))
          .map((c) => ({ defId: c.defId, year: c.year })),
      busyBetween: (team, from, to) => {
        for (let d = from; d <= to; d = addDays(d, 1))
          if (this.busyIndex.has(`${team}|${d}`)) return true
        return false
      },
    }
  }

  /**
   * How far these nations' grounds together — counting what they are building —
   * meet a tournament level's requirements (the first nation's confederation's).
   */
  hostReadiness(teams: string[], level: HostLevel): number {
    const first = teams.find((t) => this.state.nations[t])
    if (!first) return 0
    const req = hostRequirement(level, this.def(first).confed)
    const grounds = teams.flatMap((t) =>
      this.state.nations[t] ? withProjects(this.state.nations[t]) : []
    )
    return hostCheck(grounds, req).score
  }

  /**
   * A save made by an older version may hold a competition the game no longer plays: one
   * whose definition is gone (it would stop the calendar), or an edition the calendar
   * has since dropped (the AFCON of 2032) that has not kicked off. Both are removed with
   * their fixtures; editions already played stay in the honours.
   */
  private dropRetiredEditions() {
    const s = this.state
    const defs = new Map(competitionDefs(s).map((d) => [d.id, d]))
    const played = new Set<string>()
    for (const f of Object.values(s.fixtures)) if (f.result) played.add(f.compId)
    for (const inst of Object.values(s.competitions)) {
      const def = defs.get(inst.defId)
      const retired =
        inst.status !== "done" &&
        inst.kind !== "invitational" &&
        !played.has(inst.id) &&
        !def?.editions(inst.year, inst.year).includes(inst.year)
      if (def && !retired) continue
      delete s.competitions[inst.id]
      for (const f of Object.values(s.fixtures)) if (f.compId === inst.id) delete s.fixtures[f.id]
      if (s.pendingDraw?.compId === inst.id) s.pendingDraw = null
    }
  }

  /** Create the editions that are due (and not already over). */
  ensureCompetitions() {
    const ctx = this.ctx()
    const year = yearOf(this.state.date)
    for (const def of competitionDefs(this.state)) {
      for (const y of def.editions(year - 4, year + 7)) {
        const id = `${def.id}-${y}`
        if (this.state.competitions[id]) continue
        const inst = createInstance(def, y, ctx)
        const firstDraw = def.plan(inst, ctx)[0]?.drawDate ?? inst.start
        if (inst.end < this.state.date) continue
        // Hosts are chosen years ahead, so finals exist (and are announced) early;
        // qualifying competitions appear about a year before their first draw.
        const early =
          inst.kind === "qualifier"
            ? daysBetween(this.state.date, firstDraw) > 420
            : daysBetween(this.state.date, inst.start) > 6 * 365
        if (early) continue
        this.state.competitions[id] = inst
        this.announceHosts(inst)
      }
    }
  }

  /** Run draws and progress that are due without moving the date. */
  nextDayCompetitionsOnly() {
    this.advanceCompetitions()
  }

  private advanceCompetitions(onlyId?: string) {
    const ctx = this.ctx()
    for (const inst of Object.values(this.state.competitions)) {
      if (isOver(inst)) continue
      if (onlyId && inst.id !== onlyId) continue
      const def = competitionDef(inst.defId, ctx)
      const wasDone = inst.status === "done"
      const wasDrawn = inst.stages.map((s) => s.status)
      const progress = this.progressMark(inst)
      advanceCompetition(inst, def, ctx)
      this.announceProgress(inst, progress, ctx)
      inst.stages.forEach((s, i) => {
        if (wasDrawn[i] === "waiting" && s.status !== "waiting") this.onDraw(inst.id, s.key)
      })
      if (!wasDone && inst.status === "done") this.onCompetitionDone(inst.id)
      // Places drawn before a stage was played (the Nations League quarter-finals).
      else if (inst.stages.some((s) => s.status === "done" && !progress.stages.has(s.key)))
        this.resolvePlaceholders(inst.id)
    }
  }

  /** Which stages are over and which ties decided, to tell what changed afterwards. */
  private progressMark(inst: CompetitionInstance) {
    const stages = new Set(inst.stages.filter((s) => s.status === "done").map((s) => s.key))
    const ties = new Set<string>()
    for (const s of inst.stages)
      for (const t of [
        ...(s.rounds ?? []).flatMap((r) => r.ties),
        ...(s.thirdPlace ? [s.thirdPlace] : []),
      ])
        if (t.winner) ties.add(t.id)
    return { stages, ties }
  }

  /**
   * Tells the manager how his team's competition just went: through a group stage or
   * a tie, out of it, or — when qualifying ends — in or out of the finals.
   */
  private announceProgress(
    inst: CompetitionInstance,
    before: { stages: Set<string>; ties: Set<string> },
    ctx: CompContext
  ) {
    const me = this.userNation
    if (!me) return
    const link = `/competitions/${inst.id}`
    const comp = compText(inst.defId, inst.year)
    for (const stage of inst.stages) {
      // A group stage that has just ended.
      if (stage.kind === "groups" && stage.status === "done" && !before.stages.has(stage.key)) {
        const group = stage.groups?.find((g) => g.teams.includes(me))
        if (!group || inst.status === "done") continue
        const went = advancedFrom(inst, stage, ctx)
        if (!went) continue
        const next = stagesAfter(inst, stage, ctx).find((s) => s.status !== "waiting")
        const name = next?.rounds?.[0]?.name ?? next?.name
        if (went.has(me))
          this.news(
            "tournament",
            msg("news.tourney.through", { comp }),
            name
              ? msg("news.tourney.throughTo", { round: stageText(name) })
              : msg("news.tourney.throughBare"),
            true,
            link
          )
        else
          this.news(
            "tournament",
            msg("news.tourney.out", { comp }),
            msg("news.tourney.groupOut", { group: groupText(group.name) }),
            true,
            link
          )
      }
      // Ties that have just been decided.
      for (const [r, round] of (stage.rounds ?? []).entries()) {
        for (const tie of round.ties) {
          if (!tie.winner || before.ties.has(tie.id) || !tie.home || !tie.away) continue
          if (tie.home !== me && tie.away !== me) continue
          if (tie.winner === me) {
            const nextRound = stage.rounds?.[r + 1]?.name
            if (nextRound)
              this.news(
                "tournament",
                msg("news.tourney.through", { comp }),
                msg("news.tourney.throughTo", { round: stageText(nextRound) }),
                true,
                link
              )
          } else if (round.name === "Final") {
            this.news(
              "tournament",
              msg("news.tourney.runnersUp", { comp }),
              msg("news.tourney.lostFinal"),
              true,
              link
            )
          } else {
            this.news(
              "tournament",
              msg("news.tourney.out", { comp }),
              msg("news.tourney.knockedOut", { round: lower(stageText(round.name)) }),
              true,
              link
            )
          }
        }
      }
    }
    // Qualifying over: the finals, the play-off, or not this time.
    if (inst.status === "done" && inst.kind === "qualifier") {
      const took = inst.stages.some(
        (s) =>
          s.groups?.some((g) => g.teams.includes(me)) ||
          s.rounds?.[0]?.ties.some((t) => t.home === me || t.away === me)
      )
      if (!took) return
      const def = competitionDef(inst.defId, ctx)
      const finals = def.finals?.(inst.year)
      const finalsName: Msg = finals
        ? compText(finals.slice(0, finals.lastIndexOf("-")), inst.year)
        : msg("news.finalsGeneric")
      if (inst.outcome.qualified?.includes(me))
        this.news(
          "tournament",
          msg("news.qualified.title", { finals: finalsName }),
          msg("news.qualified.body", { finals: finalsName }),
          true,
          link
        )
      else if (inst.outcome.interconf?.includes(me)) {
        // Known, drawn and played by now when the play-off did not wait for the rest.
        if (def.interconf) return
        this.news(
          "tournament",
          msg("news.playoff.title"),
          msg("news.playoff.body", { finals: finalsName }),
          true,
          link
        )
      } else
        this.news(
          "tournament",
          msg("news.missedOut.title"),
          msg("news.missedOut.body", { finals: finalsName }),
          true,
          link
        )
    }
  }

  // ── The day ───────────────────────────────────────────────────────────────

  /**
   * Run days until the user is needed or `maxDays` pass. The user's own fixtures
   * and call-ups stop the loop; everything else plays itself.
   */
  advance(maxDays = 60, quiet = false): Interrupt {
    return finish(this.advanceSteps(maxDays, quiet))
  }

  /**
   * `advance` in steps of a few milliseconds, so the app can leave the screen free in
   * between: a day with a hundred matches, squads or a new season to work through would
   * otherwise freeze it. The world ends exactly as if it had been played at once.
   */
  *advanceSteps(maxDays = 60, quiet = false): Steps<Interrupt> {
    const waiting = this.pendingInterrupt(quiet)
    if (waiting) return waiting
    // Out of work, the clock stops for an offer that arrives, not for the ones already
    // on the table (he has seen those, and may be waiting for a better one).
    const seen = new Set(this.state.career.offers.map((o) => o.nationId))
    for (let i = 0; i < maxDays; i++) {
      const due = this.userMatchDue()
      if (due) return { kind: "match", fixtureId: due.id }
      yield* this.daySteps()
      const next = this.pendingInterrupt(quiet)
      if (next) return next
      const match = this.userMatchDue()
      if (match) return { kind: "match", fixtureId: match.id }
      if (
        this.state.career.nationId === null &&
        this.state.career.offers.some((o) => !seen.has(o.nationId))
      )
        return { kind: "offer" }
    }
    return { kind: "none" }
  }

  /**
   * What the user must see or decide before the calendar moves on, most pressing
   * first: his squad, his draw, the end of a competition or of his job, a warning,
   * then news and choices. `quiet` leaves the news and the choices that can wait
   * (an offer while in work, hosting, the press, the board, the youngsters, an
   * invitation) where they are, for the user to open when he likes.
   */
  pendingInterrupt(quiet = false): Interrupt | null {
    const s = this.state
    // A call-up for a nation he no longer manages can never be answered; saves
    // made before acceptOffer cleared it would otherwise stay stuck on it.
    if (s.pendingCallup?.kind === "callup" && s.pendingCallup.nationId !== this.userNation) {
      s.pendingCallup = null
    }
    if (s.pendingCallup) return s.pendingCallup
    if (s.pendingDraw) return { kind: "draw", ...s.pendingDraw }
    if (s.pendingReview) return { kind: "review", id: s.pendingReview }
    if (s.pendingSacked) return { kind: "sacked" }
    if (s.pendingUltimatum) return { kind: "ultimatum" }
    if (s.pendingOffer && !(quiet && s.career.nationId))
      return { kind: "offer", nationId: s.pendingOffer }
    dropStalePress(this)
    if (quiet) return null
    if (s.pendingHosting) return { kind: "hosting", compId: s.pendingHosting }
    // The press after a match waits on the home screen: it never stops the calendar.
    if (s.pendingPress && !s.pendingPress.after) return { kind: "press" }
    const board = s.career.objectives.find((o) => o.agreed === false)
    if (board) return { kind: "board", objectiveId: board.id }
    if (s.pendingIntake) return { kind: "intake" }
    if (s.invite && !s.invite.seen) return { kind: "invite" }
    return null
  }

  /**
   * Answer an interrupt the way the assistant would: agree objectives as asked
   * and close anything that is only news. The
   * user's squad and matches are not settled here. Returns whether it was.
   */
  settle(i: Interrupt): boolean {
    switch (i.kind) {
      case "draw":
        this.clearDraw()
        return true
      case "offer":
        this.clearOffer()
        return true
      case "hosting":
        this.clearHosting()
        return true
      case "review":
        this.clearReview()
        return true
      case "sacked":
        this.clearSacked()
        return true
      case "ultimatum":
        this.clearUltimatum()
        return true
      case "board":
        setAmbition(this, i.objectiveId, 0)
        return true
      case "intake":
        this.clearIntake()
        return true
      case "press":
        assistantPress(this)
        return true
      case "invite":
        seenInvite(this)
        return true
      default:
        return false
    }
  }

  /** The user's unplayed match today, if any. */
  userMatchDue(): Fixture | null {
    const me = this.userNation
    if (!me) return null
    return (
      this.fixturesOn(this.state.date).find((f) => !f.result && (f.home === me || f.away === me)) ??
      null
    )
  }

  /** Play everything left today, move to tomorrow and run tomorrow's events. */
  nextDay() {
    finish(this.daySteps())
  }

  private *daySteps(): Steps {
    const s = this.state
    this.catchUp()
    for (const f of this.fixturesOn(s.date)) {
      this.playIfDue(f)
      yield
    }
    playU21(this)
    yield
    advanceYouth(this)
    this.advanceCompetitions()
    yield

    s.date = addDays(s.date, 1)
    const date = s.date
    const [, m, d] = date.split("-").map(Number)

    if (d === 1 && (m === 1 || m === 7)) {
      this.ensureCompetitions()
      yield
      scheduleYouth(this)
    }
    this.advanceCompetitions()
    yield
    if (d === 1) {
      this.monthEnd()
      this.openStadiums()
      monthlyDrift(this)
      coachesMonthly(this)
      // Objectives with a deadline (debuts by the year's end) are judged by date.
      checkObjectives(this)
      refreshObjectives(this)
      rankingObjective(this)
      checkChallenge(this)
      checkMilestones(this, true)
      yield
    }
    expireOffers(this)
    expireInvite(this)
    checkContract(this)
    fillVacancies(this)
    yield
    if (m === 1 && d === 1) {
      yield* this.yearTurn()
      yield
      rivalsCourt(this)
      pruneOldFixtures(this)
      slimOldReports(this)
      yield
    }
    if (m === 7 && d === 1) yield* this.seasonRollover()
    if (new Date(date + "T00:00:00Z").getUTCDay() === 1) yield* this.clubWeek()
    yield* this.planFriendlies()
    maybeInvite(this)
    yield* this.callUps()
    assistantCamp(this)
  }

  /**
   * Safety net: a fixture left behind in the past (never expected, but a stuck
   * competition would stall the world for good) is moved to today.
   */
  private catchUp() {
    if (this.state.date.endsWith("-01") === false) return
    for (const f of Object.values(this.state.fixtures)) {
      if (f.result || f.date >= this.state.date) continue
      f.date = this.state.date
      this.indexFixture(f)
    }
  }

  /** Play today's AI fixtures that are still unplayed; the user's own is left alone. */
  private playRestOfDay() {
    for (const f of this.fixturesOn(this.state.date)) this.playIfDue(f)
  }

  /**
   * One step of the rest of the day: play this fixture (one of `fixturesOn(today)`, taken
   * before the first step) unless it is played, the user's, or still waiting on a team.
   * Stepping through the list does what `playRestOfDay` does, a match at a time.
   */
  playIfDue(f: Fixture) {
    if (f.result || this.isUserFixture(f) || isPlaceholder(f.home) || isPlaceholder(f.away)) return
    this.playAi(f)
  }

  /**
   * The other matches of the user's competition today, played now so the live screen can
   * follow them minute by minute. They are the same matches the day would play anyway.
   */
  playElsewhere(f: Fixture): Fixture[] {
    if (f.compId === "friendly") return []
    const out: Fixture[] = []
    for (const g of this.fixturesOn(f.date)) {
      if (g.id === f.id || g.compId !== f.compId || this.isUserFixture(g)) continue
      if (isPlaceholder(g.home) || isPlaceholder(g.away)) continue
      if (!g.result) this.playAi(g)
      out.push(g)
    }
    return out
  }

  private isUserFixture(f: Fixture) {
    const me = this.userNation
    return !!me && (f.home === me || f.away === me)
  }

  // ── Friendlies ────────────────────────────────────────────────────────────

  private *planFriendlies(): Steps {
    const date = this.state.date
    // Three and a half weeks before each window, fill everyone's free dates.
    for (const w of [...windowsForYear(yearOf(date)), ...windowsForYear(yearOf(date) + 1)]) {
      if (addDays(w.start, -24) !== date) continue
      yield* this.friendlySteps(w)
      planU21(this, w)
      yield
    }
  }

  /**
   * How much two nations have seen of each other lately, as a score penalty: each
   * meeting in the last two years, and much more for a friendly in the last
   * fourteen months.
   */
  private recentPenalty(a: string, b: string): number {
    const date = this.state.date
    let penalty = 0
    for (const r of this.state.nations[a]?.results ?? []) {
      if (r.opp !== b) continue
      const days = daysBetween(r.date, date)
      if (days <= 730) penalty += 260
      if (r.comp === "Friendly" && days <= 420) penalty += 900
    }
    return penalty
  }

  arrangeFriendlies(w: MatchWindow) {
    finish(this.friendlySteps(w))
  }

  private *friendlySteps(w: MatchWindow): Steps {
    const ctx = this.ctx()
    const rng = streamFor(this.state.seed, "friendlies", w.id)
    const nations = ctx.ranked()
    const live = Object.values(this.state.competitions).filter((c) => c.status !== "done")
    const me = this.userNation
    // Pairs already booked in this window: none of them plays the other twice.
    const booked = new Set<string>()
    const pairKey = (a: string, b: string) => (a < b ? `${a}|${b}` : `${b}|${a}`)
    for (const slot of w.slots) {
      const reserved = new Set(
        live.flatMap((c) => [
          ...(competitionDef(c.defId, ctx).reserved?.(c, ctx, slot) ?? []),
          ...tournamentTeams(c, slot),
        ])
      )
      const free = shuffle(
        rng,
        nations.filter(
          (n) =>
            !ctx.busy(n, slot) &&
            !reserved.has(n) &&
            (n === me || rng() < (this.state.nations[n].points > 1150 ? 0.9 : 0.65))
        )
      )
      const taken = new Set<string>()
      for (const a of free) {
        if (taken.has(a)) continue
        const confed = this.def(a).confed
        const pa = this.state.nations[a].points
        const options = free
          .filter((b) => b !== a && !taken.has(b) && !booked.has(pairKey(a, b)))
          .map((b) => ({
            b,
            score:
              Math.abs(this.state.nations[b].points - pa) +
              (this.def(b).confed === confed ? 0 : 110) +
              this.recentPenalty(a, b) +
              rng() * 220,
          }))
          .sort((x, y) => x.score - y.score)
        if (!options.length) continue
        const b = pick(rng, options.slice(0, 5)).b
        taken.add(a)
        taken.add(b)
        booked.add(pairKey(a, b))
        const home =
          rng() < 0.5 + (this.state.nations[a].points - this.state.nations[b].points) / 2000
        this.addFriendly(slot, home ? a : b, home ? b : a)
      }
      yield
    }
  }

  private addFriendly(slot: ISODate, home: string, away: string) {
    this.ctx().addFixture({
      id: `friendly:${slot}:${home}`,
      compId: "friendly",
      stage: "friendly",
      label: msg("fx.friendly"),
      date: slot,
      home,
      away,
      atHome: true,
      importance: "friendly",
    })
  }

  /**
   * Saves from when the user picked friendly opponents may still hold dates
   * waiting for a pick: the federation takes the first on each list, and the
   * teams passed over are paired up among themselves.
   */
  private settleHeldFriendlies() {
    const held = this.state.pendingFriendly ?? []
    delete this.state.pendingFriendly
    for (const choice of held) this.settleHeldFriendly(choice)
  }

  private settleHeldFriendly(choice: FriendlyChoice) {
    const { slot } = choice
    const me = this.userNation
    const ctx = this.ctx()
    const taken = choice.options[0]
    const rest = choice.options.slice(1).map((o) => o.nationId)
    if (me && taken && !ctx.busy(me, slot) && !ctx.busy(taken.nationId, slot))
      this.addFriendly(slot, taken.home ? me : taken.nationId, taken.home ? taken.nationId : me)
    // The two closest of the rest still get a match.
    const free = rest.filter((n) => !ctx.busy(n, slot))
    const pts = (n: string) => this.state.nations[n].points
    let pair: [string, string] | null = null
    for (let i = 0; i < free.length; i++)
      for (let j = i + 1; j < free.length; j++)
        if (!pair || Math.abs(pts(free[i]) - pts(free[j])) < Math.abs(pts(pair[0]) - pts(pair[1])))
          pair = [free[i], free[j]]
    if (pair) {
      const [a, b] = pts(pair[0]) >= pts(pair[1]) ? pair : [pair[1], pair[0]]
      this.addFriendly(slot, a, b)
    }
  }

  // ── Call-ups ──────────────────────────────────────────────────────────────

  /**
   * The key a squad is named under for a fixture: its tournament, or its window —
   * unless the nation plays a tournament starting within a few weeks of that
   * window, in which case the warm-up friendlies use the tournament squad too. One
   * squad per period, named once.
   */
  squadKey(f: Fixture, nationId: string): string {
    const inst = this.state.competitions[f.compId]
    if (inst && SQUAD_KEY_TOURNAMENT.has(inst.kind)) return inst.id
    const w = windowNear(f.date)
    if (!w) return f.compId
    return this.tournamentSquads(w).get(nationId) ?? w.id
  }

  /**
   * The first tournament each nation plays from this window on: found in one pass over
   * its days, as two hundred nations ask for the same window on the day squads are named.
   */
  private tournamentSquads(w: MatchWindow): Map<string, string> {
    let keys = this.periodCache.get(w.id)
    if (keys) return keys
    keys = new Map()
    const last = addDays(w.end, 25)
    for (let d = w.start; d <= last; d = addDays(d, 1)) {
      for (const g of this.fixturesOn(d)) {
        const t = this.state.competitions[g.compId]
        if (!t || !SQUAD_KEY_TOURNAMENT.has(t.kind)) continue
        if (!keys.has(g.home)) keys.set(g.home, t.id)
        if (!keys.has(g.away)) keys.set(g.away, t.id)
      }
    }
    this.periodCache.set(w.id, keys)
    return keys
  }

  private *callUps(): Steps {
    const date = this.state.date
    const horizon = addDays(date, 10)
    const due = new Map<string, { key: string; label: Text; first: ISODate; comp?: string }>()
    for (let d = date; d <= horizon; d = addDays(d, 1)) {
      for (const f of this.fixturesOn(d)) {
        if (f.result) continue
        for (const n of [f.home, f.away]) {
          if (isPlaceholder(n) || due.has(n)) continue
          const key = this.squadKey(f, n)
          if (this.state.nations[n].squadFor === key) continue
          const inst = this.state.competitions[key]
          due.set(n, {
            key,
            label: inst ? compText(inst.defId, inst.year) : msg("fx.window"),
            first: f.date,
            comp: inst?.id,
          })
        }
      }
    }
    for (const [n, info] of due) {
      if (n === this.userNation) {
        this.state.pendingCallup = {
          kind: "callup",
          nationId: n,
          squadFor: info.key,
          label: info.label,
          deadline: info.first,
          size: 26,
        }
        continue
      }
      this.aiCallUp(n, info.key, info.comp)
      yield
    }
  }

  /**
   * Why a club will not let a player go, if it will not. Outside FIFA dates the bigger
   * clubs keep their players unless they play at home. In a window of friendlies only,
   * a club may keep a star back; the official matches of a window are never refused.
   * `key` is the squad's key (see squadKey).
   */
  releaseBlock(p: Player, compId?: string, key?: string): "off-window" | "friendly" | null {
    const club = this.clubs.get(p.clubId)
    if (!club) return null
    const inst = compId ? this.state.competitions[compId] : undefined
    const home = club.nationId === p.nationId
    if (inst?.offWindow && club.tier < 3 && !home) return "off-window"
    if (key && !this.state.competitions[key] && this.friendliesOnly(p.nationId, key)) {
      // Only the manager's own dealings are remembered; every other coach starts neutral.
      const rel = p.nationId === this.userNation ? this.clubRel(club.id) : NEUTRAL
      const reputation = this.clubProfile(club.id).reputation
      if (withholds(this.state.seed, p, key, reputation, rel, home)) return "friendly"
    }
    return null
  }

  released(p: Player, compId?: string, key?: string): boolean {
    return this.releaseBlock(p, compId, key) === null
  }

  /** Whether a nation's matches in the window named by `key` are friendlies and nothing else. */
  private friendliesOnly(nationId: string, key: string): boolean {
    const cacheKey = `${nationId}|${key}`
    let only = this.friendlyWindows.get(cacheKey)
    if (only === undefined) {
      const w = windowAt(key)
      const fixtures = w ? this.fixturesOf(nationId, w.start, addDays(w.end, 6)) : []
      only = fixtures.length > 0 && fixtures.every((f) => !this.state.competitions[f.compId])
      this.friendlyWindows.set(cacheKey, only)
    }
    return only
  }

  aiCallUp(nationId: string, key: string, compId?: string) {
    const n = this.state.nations[nationId]
    const squad = pickSquad(this.pool(nationId), this.state.date, 26, n.squad, (p) =>
      this.released(p, compId, key)
    )
    this.setSquad(nationId, key, squad)
  }

  /** Name a squad (AI or user). Records the call for each player. */
  setSquad(nationId: string, key: string, ids: string[]) {
    const n = this.state.nations[nationId]
    const dropped = n.squad.filter((id) => !ids.includes(id))
    n.squad = ids
    n.squadFor = key
    for (const id of ids) {
      const p = this.state.players[id]
      if (!p) continue
      p.lastCall = this.state.date
      p.morale = Math.min(100, p.morale + 4)
    }
    for (const id of dropped) {
      const p = this.state.players[id]
      if (p) p.morale = Math.max(0, p.morale - 6)
    }
    this.strengthCache.delete(nationId)
    if (nationId === this.userNation) {
      this.state.pendingCallup = null
      judgePromises(this, ids)
      assistantOnCallup(this, ids)
      arrangePress(this, key)
      openCamp(this, nationId, key)
    }
  }

  private squadFor(nationId: string, f: Fixture): Player[] {
    const n = this.state.nations[nationId]
    const key = this.squadKey(f, nationId)
    if (n.squadFor !== key) this.aiCallUp(nationId, key, f.compId)
    return n.squad.map((id) => this.state.players[id]).filter(Boolean)
  }

  strengthOf(nationId: string): number {
    let v = this.strengthCache.get(nationId)
    if (v === undefined) {
      const n = this.state.nations[nationId]
      const squad = n.squad.length
        ? n.squad.map((id) => this.state.players[id]).filter(Boolean)
        : this.pool(nationId)
      v = squadStrength(squad, this.state.date)
      this.strengthCache.set(nationId, v)
    }
    return v
  }

  // ── Matches ───────────────────────────────────────────────────────────────

  /** Team sheet an AI coach sends out for this fixture. */
  aiSheet(nationId: string, f: Fixture): TeamSheet {
    return this.sheetFrom(nationId, f, this.squadFor(nationId, f))
  }

  private sheetFrom(nationId: string, f: Fixture, squad: Player[]): TeamSheet {
    const opp = nationId === f.home ? f.away : f.home
    const mentality = aiMentality(this.strengthOf(nationId), this.strengthOf(opp))
    return aiTeamSheet(
      nationId,
      squad.filter((p) => !this.suspendedFor(p, f)),
      f.date,
      { mentality },
      this.state.nations[nationId].formation
    )
  }

  /**
   * The sheet an opponent is expected to send out. Squads are named ten days before a
   * match, so earlier than that the staff can only say who would be picked today; nothing
   * is named or changed by looking.
   */
  expectedSheet(nationId: string, f: Fixture): TeamSheet {
    const n = this.state.nations[nationId]
    if (n.squadFor === this.squadKey(f, nationId)) return this.aiSheet(nationId, f)
    const key = this.squadKey(f, nationId)
    const ids = pickSquad(this.pool(nationId), f.date, 26, n.squad, (p) =>
      this.released(p, f.compId, key)
    )
    return this.sheetFrom(
      nationId,
      f,
      ids.map((id) => this.state.players[id])
    )
  }

  /** The staff's report on the user's opponent, against the tactics he would play. */
  scout(f: Fixture, mine?: Tactics): ScoutReport | null {
    const me = this.userNation
    if (!me || (f.home !== me && f.away !== me)) return null
    const opp = f.home === me ? f.away : f.home
    const sheet = this.expectedSheet(opp, f)
    const tactics = mine ?? this.state.userTeam?.tactics ?? this.expectedSheet(me, f).tactics
    const report = scoutReport(sheet, tactics, (id) => this.state.players[id])
    const side = f.home === me ? "home" : "away"
    report.conditions = this.conditionsFor(f).notes.map((n) => ({
      who: n.side === side ? ("you" as const) : ("them" as const),
      text: n.text,
    }))
    return report
  }

  /** Altitude, heat and travel at this match's ground, for the side not used to them. */
  conditionsFor(f: Fixture): Conditions {
    const hosts = this.state.competitions[f.compId]?.hosts ?? []
    const venue = f.atHome ? f.home : (f.venue ?? hosts[0] ?? null)
    return venueConditions(f.home, f.away, {
      venue,
      cityOf: (id) => this.state.nations[id]?.stadiums?.[0]?.city ?? CAPITALS[id] ?? "",
      centreOf: (id) => this.def(id)?.centre ?? CENTRES[id],
      travelled: f.atHome && !hosts.includes(f.home),
      month: Number(f.date.slice(5, 7)),
    })
  }

  /**
   * Bookings of a competitive match: a second one (in different matches) brings a
   * one-match ban in that competition. From the semi-finals on they no longer add up,
   * and the slate is wiped (domain/competition/bookings.ts).
   */
  private countBookings(
    inst: CompetitionInstance,
    f: Fixture,
    report: MatchReport,
    fresh: Set<string>
  ) {
    const stats = inst.stats
    if (!stats) return
    if (lateRound(inst, f)) {
      for (const nationId of [f.home, f.away])
        for (const p of this.pool(nationId)) if (stats[p.id]?.y) delete stats[p.id].y
      return
    }
    for (const line of report.lines) {
      const t = stats[line.playerId]
      if (!t || !line.yellow || line.red) continue
      t.y = (t.y ?? 0) + 1
      if (t.y < YELLOW_LIMIT) continue
      delete t.y
      const p = this.state.players[line.playerId]
      if (!p) continue
      suspend(p, f.compId)
      fresh.add(p.id)
    }
  }

  /** The FIFA table pulled back toward where it started (domain/core/ranking.ts). */
  private rebalanceRanking() {
    const ids = Object.keys(this.state.nations).filter((id) => {
      const d = this.defs.get(id)
      return d && !d.nonFifa
    })
    const now = rebalance(
      ids.map((id) => this.state.nations[id].points),
      ids.map((id) => this.def(id).points)
    )
    ids.forEach((id, i) => (this.state.nations[id].points = now[i]))
  }

  /** Whether `p`'s suspension keeps him out of `f`. */
  suspendedFor(p: Player, f: Pick<Fixture, "compId">): boolean {
    if (!p.banned) return false
    const c = p.banComp
    if (f.compId === "friendly") return c === "friendly"
    if (c === "friendly") return false
    if (!c || c === f.compId) return true
    // Banned in a competition that is over for his nation: the next competitive match.
    return !this.stillIn(p.nationId, c)
  }

  /** Whether a nation may still play in a competition: matches to come, or stages undrawn. */
  private stillIn(nationId: string, compId: string): boolean {
    const inst = this.state.competitions[compId]
    if (!inst || inst.status === "done") return false
    if (inst.stages.some((st) => st.status === "waiting")) return true
    return this.fixturesOf(nationId, this.state.date).some((x) => x.compId === compId && !x.result)
  }

  /** A nation's next match still to be played. */
  nextFixture(nationId: string): Fixture | null {
    return this.fixturesOf(nationId, this.state.date).find((x) => !x.result) ?? null
  }

  /** Whether a player is suspended for his nation's next match. */
  suspendedNext(p: Player): boolean {
    if (!p.banned) return false
    const f = this.nextFixture(p.nationId)
    return f ? this.suspendedFor(p, f) : p.banComp !== "friendly"
  }

  /** One more booking in his nation's next competitive match and he misses the one after. */
  oneFromBan(p: Player): boolean {
    const f = this.fixturesOf(p.nationId, this.state.date).find(
      (x) => !x.result && x.compId !== "friendly"
    )
    const inst = f && this.state.competitions[f.compId]
    if (!f || !inst || lateRound(inst, f) || this.suspendedFor(p, f)) return false
    return (inst.stats?.[p.id]?.y ?? 0) === YELLOW_LIMIT - 1
  }

  /** The nation whose ground a match is played in, or null when nobody's is known. */
  hostOf(f: Fixture): string | null {
    if (f.atHome) return f.home
    return f.venue ?? this.state.competitions[f.compId]?.hosts[0] ?? null
  }

  /** The stadium a match is played in: a ground of the nation it is played in. */
  groundOf(f: Fixture): Stadium | null {
    const host = this.hostOf(f)
    const grounds = host ? (this.state.nations[host]?.stadiums ?? []) : []
    return venueOf(grounds, f.id, f.importance !== "friendly")
  }

  /**
   * The user's team with the staff's recommended instructions against this opponent, to
   * save as his own; null when his set-up already suits them.
   */
  adviceFor(f: Fixture): UserTeam | null {
    const me = this.userNation
    if (!me) return null
    const sheet = this.userSheet(f)
    const opp = f.home === me ? f.away : f.home
    const advice = advise(sheet.tactics, this.expectedSheet(opp, f).tactics)
    if (!advice.changes.length) return null
    const ut = this.state.userTeam
    return {
      orders: ut?.orders,
      plans: ut?.plans,
      opposition: ut?.opposition,
      tactics: { ...sheet.tactics, ...advice.patch },
      xi: sheet.xi,
      bench: sheet.bench,
      captainId: sheet.captainId,
      penaltyTakerId: sheet.penaltyTakerId,
      setPieceTakerId: sheet.setPieceTakerId,
    }
  }

  /**
   * The sheet the user's assistant sends out when he picks the team: the eleven and
   * tactics of an AI coach, with the instructions the staff recommend against this
   * opponent.
   */
  assistantSheet(f: Fixture): TeamSheet {
    const me = this.userNation!
    const sheet = this.aiSheet(me, f)
    const opp = f.home === me ? f.away : f.home
    const advice = advise(sheet.tactics, this.expectedSheet(opp, f).tactics)
    return { ...sheet, tactics: { ...sheet.tactics, ...advice.patch } }
  }

  /**
   * What is wrong with the user's saved eleven for a fixture: empty positions, and
   * players who are not in the squad, injured or suspended. Empty when there is no
   * saved eleven (the best available is picked for him).
   */
  lineupProblems(f: Fixture): Msg[] {
    const me = this.userNation
    const ut = this.state.userTeam
    if (!me || !ut) return []
    const squad = new Set(this.state.nations[me].squad)
    const out: Msg[] = []
    FORMATIONS[ut.tactics.formation].forEach((pos, i) => {
      const id = ut.xi[i]?.playerId
      const p = id ? this.state.players[id] : undefined
      if (!p) return out.push(msg("lineup.nobody", { pos }))
      const name = `${p.first} ${p.last}`
      if (!squad.has(p.id)) out.push(msg("lineup.notInSquad", { name, pos }))
      else if (p.injury && p.injury.until > f.date)
        out.push(msg("lineup.injured", { name, pos, label: p.injury.label }))
      else if (this.suspendedFor(p, f)) out.push(msg("lineup.suspended", { name, pos }))
    })
    return out
  }

  /** Players the user can pick for a fixture: his squad, fit and not suspended. */
  userSquad(f: Fixture): Player[] {
    const me = this.userNation!
    return this.squadFor(me, f).filter((p) => !this.suspendedFor(p, f) && available(p, f.date))
  }

  /**
   * The user's sheet for a fixture: his saved eleven where those players are still
   * available, the best fits for any gaps, and his instructions.
   */
  userSheet(f: Fixture): TeamSheet {
    const me = this.userNation!
    const squad = this.userSquad(f)
    const ut = this.state.userTeam
    if (!ut) return this.aiSheet(me, f)
    const ids = new Set(squad.map((p) => p.id))
    const roles = FORMATIONS[ut.tactics.formation]
    const used = new Set<string>()
    const xi = roles.map((pos, i): SheetSlot | null => {
      const pick = ut.xi[i]
      if (pick && ids.has(pick.playerId) && !used.has(pick.playerId)) {
        used.add(pick.playerId)
        return { playerId: pick.playerId, pos }
      }
      return null
    })
    xi.forEach((slot, i) => {
      if (slot) return
      const pos = roles[i]
      const best = squad
        .filter((p) => !used.has(p.id))
        .sort(
          (a, b) => matchAbility(b) * positionFit(b, pos) - matchAbility(a) * positionFit(a, pos)
        )[0]
      if (best) {
        used.add(best.id)
        xi[i] = { playerId: best.id, pos }
      }
    })
    const sheetXi = xi.filter((s): s is SheetSlot => !!s)
    const bench = [
      ...ut.bench.filter((id) => ids.has(id) && !used.has(id)),
      ...pickBench(squad, sheetXi, f.date),
    ]
    const takers = pickTakers(squad, sheetXi)
    const onPitch = (id?: string) => (id && used.has(id) ? id : undefined)
    return {
      nationId: me,
      xi: sheetXi,
      bench: [...new Set(bench)].slice(0, 12),
      tactics: { ...ut.tactics },
      captainId: onPitch(ut.captainId) ?? takers.captainId,
      penaltyTakerId: onPitch(ut.penaltyTakerId) ?? takers.penaltyTakerId,
      setPieceTakerId: onPitch(ut.setPieceTakerId) ?? takers.setPieceTakerId,
      orders: ut.orders ? { ...ut.orders } : undefined,
      opposition:
        ut.opposition?.fixtureId === f.id
          ? { playerId: ut.opposition.playerId, kind: ut.opposition.kind }
          : undefined,
    }
  }

  /** Aggregate going into a second leg, from that match's home side. */
  aggregateFor(f: Fixture): [number, number] | undefined {
    if (!f.knockout || f.knockout.leg !== 2) return undefined
    const first = this.state.fixtures[f.id.replace(/:2$/, ":1")]
    if (!first?.result) return undefined
    return [first.result.a, first.result.h]
  }

  matchSetup(f: Fixture, home: TeamSheet, away: TeamSheet) {
    const me = this.userNation
    const side: Side | null = !me ? null : f.home === me ? "home" : f.away === me ? "away" : null
    const hostIds = this.state.competitions[f.compId]?.hosts ?? []
    const hosts: Side[] = []
    if (hostIds.includes(f.home)) hosts.push("home")
    if (hostIds.includes(f.away)) hosts.push("away")
    // The user's own crowd, behind him or against him, at home.
    const crowd = me && f.home === me && f.atHome ? crowdBoost(supportOf(this)) : 0
    return {
      hosts,
      edge: side ? { side, value: USER_EDGE.match } : undefined,
      id: f.id,
      date: f.date,
      home,
      away,
      player: (id: string) => this.state.players[id],
      homeAdvantage: f.atHome,
      homeBoost: homeBoost(this.state.nations[f.home]?.stadium ?? 3) + crowd,
      knockout: f.knockout?.decisive
        ? { aggregate: this.aggregateFor(f), extraTime: true }
        : undefined,
      bigMatch:
        DECISIVE_IMPORTANCE.includes(f.importance) ||
        f.importance === "world-cup" ||
        rivalry(f.home, f.away) === 2,
      stakes: stakesOf(f),
      conditions: this.strainsFor(f),
      camp: campBoost(this, f),
      seed: deriveSeed(this.state.seed, "match", f.id),
    }
  }

  /** What the conditions take from each side; a camp in the climate has eased it for the user's. */
  private strainsFor(f: Fixture): MatchSetup["conditions"] {
    const { home, away } = this.conditionsFor(f)
    if (!home && !away) return undefined
    const me = this.userNation
    const eased = campStrain(this, f)
    const ease = (strain: Strain | undefined, nation: string) =>
      strain && nation === me && eased < 1
        ? { points: strain.points * eased, drain: 1 + (strain.drain - 1) * eased }
        : strain
    return { home: ease(home, f.home), away: ease(away, f.away) }
  }

  private playAi(f: Fixture) {
    const report = playMatch(this.matchSetup(f, this.aiSheet(f.home, f), this.aiSheet(f.away, f)))
    this.applyReport(f, report, false)
  }

  /** Record a finished match: result, players, ranking, competition. */
  /**
   * `restOfDay` false leaves the rest of the user's match day for the caller to play with
   * `playIfDue`, straight after and before anything else changes the world.
   */
  applyReport(f: Fixture, report: MatchReport, keepFull: boolean, restOfDay = true) {
    const s = this.state
    const r = report.result
    const result: CompactResult = { h: r.home, a: r.away, ht: r.ht }
    if (r.ft) result.ft = r.ft
    if (r.pens) result.pens = r.pens
    if (r.winner) result.w = r.winner
    f.result = result

    const events: FixtureEvent[] = []
    const rng = streamFor(s.seed, "after", f.id)
    for (const e of report.events) {
      const side = e.side === "home" ? 0 : 1
      if (e.kind === "goal" || e.kind === "pen-goal" || e.kind === "own-goal") {
        events.push({
          m: e.minute,
          k: e.kind === "goal" ? "g" : e.kind === "pen-goal" ? "pg" : "og",
          s: side,
          p: e.playerId,
          a: e.otherId,
        })
      } else if (e.kind === "red" || e.kind === "second-yellow") {
        events.push({ m: e.minute, k: "r", s: side, p: e.playerId })
        const p = e.playerId ? s.players[e.playerId] : undefined
        if (p) suspend(p, f.compId)
      } else if (e.kind === "injury") {
        events.push({ m: e.minute, k: "i", s: side, p: e.playerId })
        const p = e.playerId ? s.players[e.playerId] : undefined
        if (p) {
          matchInjury(p, f.date, rng)
          fitnessOnInjury(this, p)
        }
      } else if (keepFull && e.kind === "yellow") {
        events.push({ m: e.minute, k: "y", s: side, p: e.playerId })
      }
    }
    f.events = events
    if (this.isUserFixture(f)) campAfterMatch(this, f, report)
    if (keepFull) s.reports[f.id] = report

    // Players: debuts and landmarks, then caps, goals, minutes and bans served.
    if (this.isUserFixture(f)) playerMoments(this, f, report)
    recordCleanSheets(report, (id) => s.players[id])
    const tournament = s.competitions[f.compId]
    // Banned in this match: the ban starts with the next one.
    const fresh = new Set(report.lines.filter((l) => l.red).map((l) => l.playerId))
    if (tournament) {
      // Matches after a competition is settled are not in its charts, which are cut by then.
      if (tournament.status !== "done") recordStats(tournament, report)
      this.countBookings(tournament, f, report, fresh)
    }
    for (const line of report.lines) {
      const p = s.players[line.playerId]
      if (!p) continue
      tieAfterMatch(p, f.importance !== "friendly")
      p.caps++
      p.goals += line.goals
      p.assists += line.assists
      p.morale = Math.min(100, p.morale + (line.rating >= 7.5 ? 4 : line.rating < 5.5 ? -3 : 1))
      p.intlMin = (p.intlMin ?? 0) + line.minutes
      if (line.minutes >= 30) {
        const [sum, n] = p.intlRating ?? [0, 0]
        p.intlRating = [Math.round((sum + line.rating) * 10) / 10, n + 1]
      }
    }
    if (this.isUserFixture(f)) clubsAfterMatch(this, f, report)
    // A suspension is served by the nation's next match it counts for, whether or not
    // the player is in the squad — otherwise a suspended player could never be picked again.
    for (const nationId of [f.home, f.away]) {
      for (const p of this.pool(nationId)) {
        if (!p.banned || fresh.has(p.id) || !this.suspendedFor(p, f)) continue
        p.banned--
        if (p.banned <= 0) {
          delete p.banned
          delete p.banComp
        }
      }
    }

    // Ranking: matches against teams outside FIFA do not count.
    const home = s.nations[f.home]
    const away = s.nations[f.away]
    const shootout = r.pens ? (r.pens[0] > r.pens[1] ? "home" : "away") : undefined
    const expHome = expectedResult(home.points, away.points)
    if (!this.def(f.home).nonFifa && !this.def(f.away).nonFifa)
      [home.points, away.points] = rankingUpdate(
        home.points,
        away.points,
        { home: r.home, away: r.away, shootout },
        f.importance,
        !!f.knockout
      )

    const comp =
      f.compId === "friendly" ? "Friendly" : (s.competitions[f.compId]?.short ?? f.compId)
    const record = (n: NationState, opp: string, gf: number, ga: number, pens?: "W" | "L") => {
      n.results.push({ fixture: f.id, date: f.date, opp, gf, ga, pens, comp })
      if (n.results.length > 40) n.results.shift()
    }
    record(home, f.away, r.home, r.away, shootout ? (shootout === "home" ? "W" : "L") : undefined)
    record(away, f.home, r.away, r.home, shootout ? (shootout === "away" ? "W" : "L") : undefined)
    recordMatch(home, f, r.home, r.away)
    recordMatch(away, f, r.away, r.home)
    coachResult(this, f, r.home, r.away, expHome)

    this.strengthCache.delete(f.home)
    this.strengthCache.delete(f.away)
    // The result counts for the manager before it can finish the competition, so
    // the competition's review sees it.
    this.onResult(f)
    if (this.isUserFixture(f)) expirePress(this)
    if (f.compId !== "friendly") {
      this.advanceCompetitions(f.compId)
      // Through to the next round: a "reach" objective may be met now.
      if (this.isUserFixture(f)) checkObjectives(this)
    }
    // The rest of the day is played straight after the user's match, so his
    // rivals' results are there when he leaves the ground, not a day later.
    if (restOfDay && this.isUserFixture(f) && f.date === s.date) this.playRestOfDay()
  }

  // ── Calendar events ───────────────────────────────────────────────────────

  private *clubWeek(): Steps {
    const s = this.state
    const rng = streamFor(s.seed, "week", s.date)
    const me = this.userNation
    // Born on or before this day is 31 or older: one comparison instead of an age each.
    const veteran = `${yearOf(s.date) - VETERAN_AGE}${s.date.slice(4)}`
    let done = 0
    for (const p of this.playerList()) {
      if (++done % WEEK_STEP === 0) yield
      const injury = clubWeek(p, s.date, p.born <= veteran, rng)
      if (
        injury &&
        me &&
        p.nationId === me &&
        p.lastCall &&
        daysBetween(p.lastCall, s.date) < 400
      ) {
        this.news(
          "injury",
          msg("news.injury.title", { name: fullName(p) }),
          msg("news.injury.body", {
            name: fullName(p),
            injury: lower(injury),
            date: p.injury!.until,
          }),
          true
        )
      }
    }
    this.strengthCache.clear()
  }

  private monthEnd() {
    settle(ensureClubTies(this), this.state.date)
    for (const n of Object.values(this.state.nations)) {
      n.pointsHistory.push([this.state.date, Math.round(n.points * 100) / 100])
      if (n.pointsHistory.length > 240) n.pointsHistory.shift()
    }
    recordRanks(
      this.ctx().ranked((t) => !this.def(t).nonFifa),
      this.state.nations,
      this.state.date
    )
  }

  private playersByNation(): Map<string, Player[]> {
    const byNation = new Map<string, Player[]>()
    for (const p of this.playerList()) {
      const list = byNation.get(p.nationId)
      if (list) list.push(p)
      else byNation.set(p.nationId, [p])
    }
    return byNation
  }

  /** 1 July: a season of development, and the summer transfer window. */
  private *seasonRollover(): Steps {
    const s = this.state
    coachesSeason(this)
    this.rebalanceRanking()
    const season = yearOf(s.date)
    const me = this.userNation
    const rng = streamFor(s.seed, "season", season)
    const watched = new Set(s.career.watchlist ?? [])
    const progress: Msg[] = []
    for (const [nationId, players] of this.playersByNation()) {
      const def = this.def(nationId)
      for (const p of players) {
        const age = ageOn(p.born, s.date)
        const tier = this.clubs.get(p.clubId)?.tier ?? 5
        // Only the newest season keeps its attributes (the card's change arrows);
        // a copy per season was nearly half of a long save.
        const last = p.history.length - 1
        if (last >= 0 && p.history[last].attrs) p.history[last] = withoutAttrs(p.history[last])
        p.history.push({
          season: season - 1,
          ca: p.ca,
          clubId: p.clubId,
          caps: p.caps,
          goals: p.goals,
          ...(p.attrs ? { attrs: { ...p.attrs } } : {}),
        })
        trimHistory(p, me)
        const gained = developSeason(
          p,
          age,
          tier,
          developmentMinutes(p),
          rng,
          (nationId === me ? USER_EDGE.growth : 0) + gkGrowthBoost(this, p),
          this.clubs.has(p.clubId) ? this.clubProfile(p.clubId).academy : undefined
        )
        const showcase = showcased(p, age)
        const moved = summerMove(p, this.clubs, this.clubIndex, def.confed, age, rng, showcase)
        const newTier = this.clubs.get(p.clubId)?.tier ?? 5
        if (moved && nationId === me && (p.lastCall || watched.has(p.id))) {
          const club = this.clubs.get(p.clubId)?.name ?? msg("news.newClub")
          const breakthrough = showcase && newTier < tier
          const key = breakthrough ? "news.bigMove" : "news.move"
          this.news(
            "transfer",
            msg(`${key}.title`, { name: fullName(p) }),
            msg(`${key}.body`, { name: fullName(p), club }),
            true
          )
        }
        if (nationId === me && watched.has(p.id))
          progress.push(
            msg("news.prospects.line", {
              name: fullName(p),
              gain: numText(gained, { digits: 1, signed: true }),
            })
          )
        delete p.intlMin
        delete p.intlRating
        delete p.u21Min
      }
      yield
    }
    this.strengthCache.clear()
    if (progress.length)
      this.news(
        "wonderkid",
        msg("news.prospects.title"),
        msg("news.prospects.body", { list: progress }),
        true,
        "/squad/prospects"
      )
    this.news(
      "season",
      msg("news.season.title", { from: season, to: String(season + 1).slice(2) }),
      msg("news.season.body"),
      true
    )
  }

  /**
   * 1 January: veterans retire and the year's youngsters come through, so every
   * pool is refreshed once a year at a fixed, visible moment.
   */
  private *yearTurn(): Steps {
    const s = this.state
    const year = yearOf(s.date)
    const me = this.userNation
    const rng = streamFor(s.seed, "year", year)
    const retiredNames: Msg[] = []
    const newNames: Msg[] = []
    const intake: string[] = []

    for (const [nationId, players] of this.playersByNation()) {
      const def = this.def(nationId)
      const nation = s.nations[nationId]
      for (const p of players) {
        const age = ageOn(p.born, s.date)
        const tier = this.clubs.get(p.clubId)?.tier ?? 5
        if (rng() < retirementChance(p, age, tier)) {
          delete s.players[p.id]
          this.playerCache = null
          maybeFormerPlayer(this, p)
          if (p.caps >= 10) {
            s.retired.push({
              id: p.id,
              nationId,
              name: fullName(p),
              pos: p.pos,
              caps: p.caps,
              goals: p.goals,
              assists: p.assists,
              cleanSheets: p.cleanSheets,
              retired: s.date,
            })
          }
          if (nationId === me)
            retiredNames.push(
              p.caps
                ? msg("news.retired.entryCaps", {
                    name: fullName(p),
                    pos: p.pos,
                    age,
                    caps: p.caps,
                  })
                : msg("news.retired.entry", { name: fullName(p), pos: p.pos, age })
            )
          continue
        }
        const months = p.lastCall ? daysBetween(p.lastCall, s.date) / 30 : 99
        if (p.caps > 0 && rng() < intlRetirementChance(p, age, months)) {
          p.intlRetired = true
          if (nationId === me)
            this.news(
              "retirement",
              msg("news.retire.title", { name: fullName(p) }),
              msg("news.retire.body", { name: fullName(p), age, caps: p.caps }),
              true
            )
        }
      }

      // A golden or lean generation may start coming through (eras.ts).
      const born = rollGeneration(nation, year, streamFor(s.seed, "generation", nationId, year))
      if (born) this.generationNews(nationId, born)
      const gen = { boost: generationBoost(nation, year), wonder: wonderChance(nation, year) }

      const remaining = players.filter((p) => s.players[p.id])
      const count = intakeSize(remaining.length, rng)
      for (let i = 0; i < count; i++) {
        const id = `n${s.nextId++}`
        const p = newgen(
          id,
          { ...def, youthLevel: nation.youthLevel },
          remaining,
          s.date,
          this.clubIndex,
          rng,
          gen
        )
        assignHeritage(p, def, this.cultures(), rng)
        s.players[id] = p
        this.playerCache = null
        remaining.push(p)
        if (nationId === me) {
          intake.push(id)
          newNames.push(
            msg("news.newgen.entry", {
              name: fullName(p),
              pos: p.pos,
              age: ageOn(p.born, s.date),
              club: this.clubs.get(p.clubId)?.name ?? "—",
            })
          )
          if (p.pa >= nationTop(nation.youthLevel) - 3)
            this.news(
              "wonderkid",
              msg("news.wonderkid.title", { name: fullName(p) }),
              msg("news.wonderkid.body", {
                name: fullName(p),
                age: ageOn(p.born, s.date),
                pos: p.pos,
                club: this.clubs.get(p.clubId)?.name ?? "—",
              }),
              true
            )
        }
      }

      // The federation's standing and the football culture feed the academies.
      driftTrend(nation, streamFor(s.seed, "trend", nationId, year))
      yearlyFederation(nation, def)
      const started = yearlyInvestment(
        nation,
        baselineReputation(def.points),
        s.date,
        streamFor(s.seed, "stadiums", nationId, year)
      )
      if (started && nationId === me) {
        const seats = numText(started.capacity)
        const key = started.kind === "build" ? "build" : "expand"
        const params = { stadium: started.name, city: started.city, seats, date: started.done }
        this.news(
          "stadium",
          msg(`news.stadium.${key}.title`, params),
          msg(`news.stadium.${key}.body`, params),
          true,
          "/stadiums"
        )
      }
      yield
    }
    this.reindex()
    this.strengthCache.clear()
    if (me) {
      if (retiredNames.length)
        this.news(
          "retirement",
          msg("news.retiredMany.title", { n: retiredNames.length }),
          msg("news.retiredMany.body", { list: retiredNames }),
          true
        )
      if (newNames.length)
        this.news(
          "wonderkid",
          msg("news.newgens.title", { n: newNames.length }),
          msg("news.newgens.body", { list: newNames }),
          true,
          "/squad/prospects"
        )
      if (intake.length) s.pendingIntake = { year, ids: intake }
      youthObjective(this)
    }
    // Players who have left the game drop off the watchlist.
    const c = s.career
    if (c.watchlist?.length) c.watchlist = c.watchlist.filter((id) => s.players[id])
  }

  /** Month start: grounds whose work is done open their doors. */
  private openStadiums() {
    const me = this.userNation
    for (const n of Object.values(this.state.nations)) {
      if (!n.projects?.length) continue
      for (const p of completeProjects(n, this.state.date)) {
        const mine = n.id === me
        if (!mine && p.capacity < 60000) continue
        const forComp = p.forComp ? this.state.competitions[p.forComp] : undefined
        this.news(
          "stadium",
          p.kind === "build"
            ? msg("news.stadium.opened.build", { nation: nationText(n.id), stadium: p.name })
            : msg("news.stadium.opened.expand", { stadium: p.name }),
          msg("news.stadium.opened.body", {
            stadium: p.name,
            city: p.city,
            seats: numText(p.capacity),
            ready: forComp
              ? msg("news.stadium.readyFor", { comp: compText(forComp.defId, forComp.year) })
              : "",
          }),
          mine,
          mine ? "/stadiums" : `/stadiums/${n.id}`
        )
      }
    }
  }

  // ── Hooks and news ────────────────────────────────────────────────────────

  onResult(f: Fixture) {
    if (!this.isUserFixture(f)) return
    afterUserResult(this, f)
    arrangeMatchPress(this, f)
    checkChallenge(this, f)
  }

  onCompetitionDone(id: string) {
    this.recordHonour(id)
    this.resolvePlaceholders(id)
    const inst = this.state.competitions[id]
    if (inst) reputationAfter(inst, this.state.nations)
    if (inst) finishLeaders(this, inst)
    afterCompetition(this, id)
    checkChallenge(this)
  }

  private recordHonour(id: string) {
    const inst = this.state.competitions[id]
    if (!inst?.outcome.winner) return
    ;(this.state.honours[inst.defId] ??= []).push({
      year: inst.year,
      comp: inst.id,
      winner: inst.outcome.winner,
      runnerUp: inst.outcome.runnerUp,
      third: inst.outcome.third,
      hosts: inst.hosts,
    })
    const me = this.userNation
    const involved = me && inst.outcome.placings?.includes(me)
    const winner = nationText(inst.outcome.winner)
    const comp = compText(inst.defId, inst.year)
    this.news(
      "tournament",
      msg("news.champions.title", { winner, comp }),
      msg("news.champions.body", {
        winner,
        beat: inst.outcome.runnerUp
          ? msg("news.champions.beat", { runnerUp: nationText(inst.outcome.runnerUp) })
          : "",
      }),
      !!involved || inst.kind === "world-cup"
    )
  }
  onDraw(compId: string, stageKey: string) {
    const me = this.userNation
    const inst = this.state.competitions[compId]
    const stage = inst?.stages.find((s) => s.key === stageKey)
    if (!inst || !stage || !me) return
    const group = stage.groups?.find((g) => g.teams.includes(me))
    const tie = stage.rounds?.[0]?.ties.find((t) => t.home === me || t.away === me)
    // An invitational's final, set by the group tables, is no draw to watch.
    const settled = inst.kind === "invitational" && inst.stages[0]?.key !== stageKey
    // The user gets to watch his own draws.
    // A knockout set by the bracket (World Cup, Asian Cup…) has no draw either.
    if (!settled && ((group && (stage.groups?.length ?? 0) > 1) || (tie && stage.drawn)))
      this.state.pendingDraw = { compId, stageKey }
    if (group) {
      const others = group.teams.filter((t) => t !== me).map((t) => nationText(t))
      this.news(
        "draw",
        msg("news.draw.title", {
          comp: compText(inst.defId, inst.year),
          stage: groupText(group.name),
        }),
        msg("news.draw.group", { others: joinText(others) }),
        true,
        `/competitions/${inst.id}`
      )
    } else if (tie) {
      const opp = tie.home === me ? tie.away : tie.home
      if (opp)
        this.news(
          "draw",
          msg("news.draw.title", {
            comp: compText(inst.defId, inst.year),
            stage: stageText(stage.name),
          }),
          msg("news.draw.tie", { opp: nationText(opp) }),
          true,
          `/competitions/${inst.id}`
        )
    }
  }

  /** "Kenya, Tanzania and Uganda will host the Africa Cup of Nations 2027." */
  private announceHosts(inst: CompetitionInstance) {
    if (!inst.hosts.length || inst.kind === "qualifier") return
    const names = inst.hosts.map((h) => nationText(h))
    const list: Msg =
      names.length > 1
        ? msg("news.and", { a: joinText(names.slice(0, -1)), b: names[names.length - 1] })
        : names[0]
    const me = this.userNation
    // Hosts build what they still lack, finished a few months before kick-off.
    const level = hostLevelOf(inst.kind)
    const hosts = inst.hosts.map((h) => this.state.nations[h]).filter(Boolean)
    if (level && hosts.length && inst.start > this.state.date) {
      prepareToHost(
        hosts,
        hostRequirement(level, this.def(inst.hosts[0]).confed),
        this.state.date,
        addDays(inst.start, -120),
        streamFor(this.state.seed, "host-build", inst.id),
        inst.id
      )
    }
    if (me && inst.hosts.includes(me) && inst.start > this.state.date)
      this.state.pendingHosting = inst.id
    const mine =
      !!me &&
      (inst.hosts.includes(me) || inst.kind === "world-cup" || inst.confed === this.def(me)?.confed)
    const comp = compText(inst.defId, inst.year)
    this.news(
      "tournament",
      msg("news.host.title", { list, comp }),
      msg(names.length > 1 ? "news.host.many" : "news.host.one", {
        list,
        comp,
        date: inst.start,
      }),
      mine,
      `/competitions/${inst.id}`
    )
  }

  /**
   * A competition that decides placeholder places has finished: put the winners
   * into every group, tie and fixture that was drawn with their placeholder.
   */
  private resolvePlaceholders(compId: string) {
    const inst = this.state.competitions[compId]
    const def = inst ? competitionDef(inst.defId, this.state) : undefined
    if (!inst || !def?.placeholderWinner) return
    // The slots actually drawn for this competition — not a fixed range, since a
    // play-off here can have as many ties as there are places to fill (euroq-2032's
    // League format runs to ten, past the old fixed-paths cap that once lived here).
    const slots = new Set<number>()
    const collect = (t: string | null | undefined) => {
      if (isPlaceholder(t) && parsePlaceholder(t).compId === compId)
        slots.add(parsePlaceholder(t).slot)
    }
    for (const c of Object.values(this.state.competitions)) {
      for (const st of c.stages) {
        for (const g of st.groups ?? []) g.teams.forEach(collect)
        for (const r of st.rounds ?? [])
          for (const tie of r.ties) {
            collect(tie.home)
            collect(tie.away)
          }
      }
    }
    for (const fx of Object.values(this.state.fixtures)) {
      collect(fx.home)
      collect(fx.away)
    }
    const map = new Map<string, string>()
    for (const slot of slots) {
      const team = def.placeholderWinner(inst, slot)
      if (team) map.set(makePlaceholder(compId, slot), team)
    }
    if (!map.size) return
    const swap = (t: string | null) => (t && map.get(t)) ?? t
    let used = false
    for (const c of Object.values(this.state.competitions)) {
      for (const st of c.stages) {
        for (const g of st.groups ?? []) {
          if (g.teams.some((t) => map.has(t))) used = true
          g.teams = g.teams.map((t) => swap(t)!)
        }
        for (const r of st.rounds ?? [])
          for (const tie of r.ties) {
            tie.home = swap(tie.home)
            tie.away = swap(tie.away)
          }
      }
    }
    for (const fx of Object.values(this.state.fixtures)) {
      fx.home = swap(fx.home)!
      fx.away = swap(fx.away)!
    }
    // Fixtures were rewritten whether or not a group was: the indexes follow them.
    this.reindex()
    if (!used) return
    const me = this.userNation
    for (const [ph, team] of map) {
      this.news(
        "tournament",
        msg("news.placeholder.title", { team: nationText(team) }),
        msg("news.placeholder.body", {
          team: nationText(team),
          label: placeholderBase(ph),
        }),
        team === me,
        `/nation/${team}`
      )
    }
  }

  /** The user has watched (or skipped) the draw he was stopped for. */
  clearDraw() {
    this.state.pendingDraw = null
  }

  /** The user has seen the job offer he was stopped for. */
  clearOffer() {
    this.state.pendingOffer = null
  }

  /** The user has seen the news that his nation will host a tournament. */
  clearHosting() {
    this.state.pendingHosting = null
  }

  /** The user has read the federation's review of a competition. */
  clearReview() {
    this.state.pendingReview = null
  }

  /** The user has seen that he lost his job. */
  clearSacked() {
    this.state.pendingSacked = false
  }

  /** The user has seen his final warning. */
  clearUltimatum() {
    this.state.pendingUltimatum = false
  }

  /** The user has seen the year's youngsters. */
  clearIntake() {
    this.state.pendingIntake = null
  }

  /** Add or remove a player from the manager's watchlist. */
  toggleWatch(playerId: string) {
    const c = this.state.career
    const list = (c.watchlist ??= [])
    c.watchlist = list.includes(playerId)
      ? list.filter((id) => id !== playerId)
      : [...list, playerId]
  }

  /**
   * A generation starts coming through: the user hears of his own, golden or lean,
   * and of a golden one at a rival of standing in his own confederation.
   */
  private generationNews(nationId: string, g: Generation) {
    const me = this.userNation
    const years = g.until - g.from + 1
    if (nationId === me) {
      this.news(
        "wonderkid",
        msg(`news.generation.${g.kind}.title`),
        msg(`news.generation.${g.kind}.body`, { years }),
        true,
        "/squad/prospects"
      )
      return
    }
    if (g.kind !== "golden" || !me) return
    if (this.def(nationId).confed !== this.def(me).confed) return
    if ((this.state.nations[nationId]?.reputation ?? 0) < 4) return
    this.news(
      "wonderkid",
      msg("news.generation.abroad.title", { nation: nationText(nationId) }),
      msg("news.generation.abroad.body", { nation: nationText(nationId), years }),
      false,
      `/nation/${nationId}`
    )
  }

  news(kind: NewsKind, title: Text, body: Text, mine: boolean, link?: string) {
    const s = this.state
    const item: NewsItem = { id: s.nextNewsId++, date: s.date, kind, title, body, mine, link }
    s.news.unshift(item)
    if (s.news.length > 300) s.news.length = 300
    return item
  }
}

function placeholderDef(id: string): NationDef {
  return {
    id,
    name: isPlaceholder(id) ? placeholderLabel(id) : id,
    flag: "",
    confed: isPlaceholder(id)
      ? ((placeholderConfed(id) === "PLAYOFF" ? "UEFA" : placeholderConfed(id)) as Confed)
      : "UEFA",
    subFeds: [],
    color: "#5b6b7a",
    youthLevel: 0,
    points: 0,
    cultures: [],
  }
}

function placeholderNation(id: string): NationState {
  return {
    id,
    points: 0,
    youthLevel: 0,
    coach: "",
    formation: "4-2-3-1",
    squad: [],
    squadFor: null,
    results: [],
    pointsHistory: [],
    reputation: 1,
    stadium: 1,
    stadiums: [],
    projects: [],
  }
}

/** Nations drawn into a fresh world with their starting ranking points. */
export function initialNationState(
  def: NationDef,
  rngSeed: number,
  date: ISODate = "2026-09-01"
): NationState {
  const rng = makeRng(deriveSeed(rngSeed, "coach", def.id))
  const formations = ["4-2-3-1", "4-3-3", "4-4-2", "3-5-2", "4-1-4-1"] as const
  const reputation = baselineReputation(def.points)
  const grounds = initialStadiums(def, reputation, date)
  return {
    id: def.id,
    points: def.points,
    youthLevel: def.youthLevel,
    coach: "",
    formation: formations[Math.floor(rng() * formations.length)],
    squad: [],
    squadFor: null,
    results: [],
    pointsHistory: [],
    reputation,
    stadium: grounds.stadiums.length ? stadiumLevel(grounds.stadiums) : initialStadium(reputation),
    stadiums: grounds.stadiums,
    projects: grounds.projects,
    ...(def.cities ? { cities: def.cities } : {}),
  }
}
