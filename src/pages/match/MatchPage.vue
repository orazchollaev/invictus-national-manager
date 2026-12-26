<script setup lang="ts">
import { computed, onBeforeUnmount, ref, shallowRef, triggerRef, watch } from "vue"
import { onBeforeRouteLeave, useRoute, useRouter } from "vue-router"
import { App } from "@capacitor/app"
import { useI18n } from "vue-i18n"
import {
  ArrowLeftRight,
  CalendarClock,
  ClipboardList,
  ChartNoAxesColumn,
  FastForward,
  Pause,
  Play,
  SkipForward,
  TriangleAlert,
} from "@lucide/vue"
import {
  AppButton,
  AppCard,
  AppEmptyState,
  AppField,
  AppSectionHeader,
  AppSheet,
  AppToggle,
  AppPageShell,
  AppStatPill,
  AppStickyCta,
} from "@/shared/ui"
import NationFlag from "@/features/nations/components/NationFlag.vue"
import OppositionCard from "@/features/match/components/OppositionCard.vue"
import ScoutReportCard from "@/pages/match/components/ScoutReportCard.vue"
import BallPitch from "@/pages/match/components/BallPitch.vue"
import ElsewhereCard from "@/pages/match/components/ElsewhereCard.vue"
import KeyEvents from "@/pages/match/components/KeyEvents.vue"
import LiveNarration from "@/pages/match/components/LiveNarration.vue"
import LiveTacticsSheet from "@/pages/match/components/LiveTacticsSheet.vue"
import MomentumBar from "@/pages/match/components/MomentumBar.vue"
import PressureBar from "@/pages/match/components/PressureBar.vue"
import Scoreboard from "@/pages/match/components/Scoreboard.vue"
import StatsSheet from "@/pages/match/components/StatsSheet.vue"
import SubSheet from "@/pages/match/components/SubSheet.vue"
import { compName as compNameOf, nationName, resolveText } from "@/shared/i18n/text"
import { useWorldStore } from "@/data/world/store"
import { useSettingsStore, type LiveMatchSpeed } from "@/data/settings/store"
import {
  buildReport,
  canChange,
  changeFormation,
  createMatch,
  dismissInjury,
  liveRatings,
  playToEnd,
  setSlot,
  setTactics,
  step,
  substitute,
  teamTalk,
  type MatchState,
  type TeamTalk,
} from "@/domain/match/engine"
import {
  KEY_EVENTS,
  type MatchEvent,
  type MatchEventKind,
  type Side,
  type Tactics,
} from "@/domain/match/types"
import { clock } from "@/domain/match/commentary"
import { surname } from "@/domain/players/ability"
import type { Msg } from "@/domain/core/text"
import { laneCounts } from "@/domain/match/lanes"
import { FORMATIONS } from "@/domain/match/formations"
import { WINDOWS } from "@/domain/match/changes"
import type { Position } from "@/domain/core/types"
import { dotsFor } from "@/pages/match/utils/shape"
import { momentum, scoreAt } from "@/pages/match/utils/momentum"
import type { Fixture } from "@/domain/competition/types"
import type { OppositionOrder } from "@/domain/match/types"
import { formatDate } from "@/shared/i18n/dates"
import { resultLetter } from "@/features/players/utils/format"
import { useHaptic } from "@/shared/composables/useHaptic"
import { playSfx, startCrowd, stopCrowd, type Sfx } from "@/shared/lib/audio/sfx"
import { showConfirm } from "@/shared/composables/useDialog"
import { headToHead } from "@/features/nations/utils/headToHead"
import { useAdMoments } from "@/features/ads/composables/useAdMoments"

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const world = useWorldStore()
const { onMatchPlayed } = useAdMoments()
const settings = useSettingsStore()
const haptic = useHaptic()

const fixture = world.derive((w) => w.state.fixtures[String(route.params.id)] ?? null, null)
const mine = computed<Side | null>(() =>
  fixture.value
    ? fixture.value.home === world.me
      ? "home"
      : fixture.value.away === world.me
        ? "away"
        : null
    : null
)
const opp = computed(() =>
  fixture.value && mine.value
    ? mine.value === "home"
      ? fixture.value.away
      : fixture.value.home
    : null
)
/** The stadium and city the match is played in (a co-hosted tournament's own host). */
const ground = computed(() => {
  const f = fixture.value
  const g = f && world.world?.groundOf(f)
  return g ? `${g.name}, ${g.city}` : ""
})
const compName = computed(() =>
  fixture.value?.compId === "friendly"
    ? t("match.friendly")
    : ((i) => (i ? compNameOf(i) : ""))(
        world.world?.state.competitions[fixture.value?.compId ?? ""]
      )
)

const oppForm = world.derive(
  (w) => (opp.value ? [...w.state.nations[opp.value].results].reverse().slice(0, 5) : []),
  []
)
const rankOf = (id: string) => world.world?.fifaRank(id) ?? 0

/** Every meeting with this opponent on record, from the user's side. */
const h2h = world.derive(
  (w) =>
    opp.value && mine.value ? headToHead(w.fixturesOf(world.me!), world.me!, opp.value) : null,
  null
)
const h2hLast = computed(() => {
  const f = h2h.value?.last
  if (!f?.result) return ""
  return t("match.page.h2hLast", {
    date: formatDate(f.date),
    score: `${nationName(f.home)} ${f.result.h}–${f.result.a} ${nationName(f.away)}`,
  })
})

/** The staff's report on the opponent, against the tactics the user would play. */
const scout = world.derive((w) => {
  const f = fixture.value
  if (!f || !w.userNation) return null
  // An assistant who picks the team plays the AI coach's tactics, not the saved ones.
  return w.scout(f, settings.assistantPicks ? w.expectedSheet(w.userNation, f).tactics : undefined)
}, null)

/** The opposition instruction saved for this match, if any. */
const opposition = world.derive(
  (w) => {
    const o = w.state.userTeam?.opposition
    return o && o.fixtureId === fixture.value?.id ? { playerId: o.playerId, kind: o.kind } : null
  },
  null as OppositionOrder | null
)
function setOpposition(order: OppositionOrder | null) {
  const ut = world.world?.state.userTeam
  const f = fixture.value
  if (!ut || !f) return
  world.setUserTeam({ ...ut, opposition: order ? { ...order, fixtureId: f.id } : undefined })
}

/** Only today's match can be played; any other is a preview. */
const due = world.derive((w) => w.userMatchDue()?.id === String(route.params.id), false)
/** What stops the saved eleven taking the field (the assistant needs none). */
const problems = world.derive(
  (w) => (fixture.value && !settings.assistantPicks ? w.lineupProblems(fixture.value) : []),
  [] as Msg[]
)
/** No eleven saved yet: the user sets up his team and tactics before the first match. */
const needsSetup = world.derive((w) => !settings.assistantPicks && !w.state.userTeam, false)
const blocked = computed(() => needsSetup.value || problems.value.length > 0)

// ── Live state ──────────────────────────────────────────────────────────────

const match = shallowRef<MatchState | null>(null)
const running = ref(false)
const showStats = ref(false)
const showSubs = ref(false)
const forceOut = ref<string | null>(null)
const showTactics = ref(false)
const showSkip = ref(false)
const talkGiven = ref(false)
/** The competition's other matches today, played at kick-off and followed minute by minute. */
const elsewhere = shallowRef<Fixture[]>([])
/** A short line over the controls for what matters to the user: goals, cards, injuries, changes. */
const toast = ref<{ id: number; text: string; tone: "good" | "bad" | "plain" } | null>(null)
let toastTimer: ReturnType<typeof setTimeout> | null = null
let timer: ReturnType<typeof setTimeout> | null = null

function flash(text: string, tone: "good" | "bad" | "plain") {
  toast.value = { id: (toast.value?.id ?? 0) + 1, text, tone }
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = null), 2600)
}

/** The toast for the newest event of a tick that concerns the user, if any. */
function toastFor(evs: MatchEvent[]) {
  for (let i = evs.length - 1; i >= 0; i--) {
    const e = evs[i]
    const ours = e.side === mine.value
    const name = names.player(e.playerId)
    if (ours && (e.kind === "goal" || e.kind === "pen-goal" || e.kind === "own-goal"))
      return flash(
        t("match.live.scored", {
          name: e.kind === "own-goal" ? t("match.events.og", { who: name }) : name,
        }),
        "good"
      )
    if (e.kind === "red" || e.kind === "second-yellow")
      return flash(t("match.live.sentOff", { name }), ours ? "bad" : "good")
    if (ours && e.kind === "injury") return flash(t("match.live.injured", { name }), "bad")
  }
}

const MS_PER_MINUTE: Record<LiveMatchSpeed, number> = { 1: 1100, 2: 550, 4: 260 }
/** In key-moments mode a quiet minute passes in a blink. */
const QUIET_MS = 70

/** What the key-moments mode slows down for: chances, goals, cards and penalties. */
const MOMENTS = new Set<MatchEventKind>([
  "goal",
  "own-goal",
  "pen-goal",
  "pen-miss",
  "pen-saved",
  "penalty-awarded",
  "shot-saved",
  "woodwork",
  "big-chance-missed",
  "red",
  "second-yellow",
  "injury",
  "half-time",
  "full-time",
])

const names = {
  player: (id: string | undefined) => {
    const p = id ? world.world?.state.players[id] : undefined
    return p ? surname(p) : "—"
  },
  team: (s: Side) =>
    fixture.value ? nationName(s === "home" ? fixture.value.home : fixture.value.away) : "",
}

/** Start the match, if it is today and the eleven is ready. Returns whether it started. */
async function kickOff(): Promise<boolean> {
  const w = world.world
  const f = fixture.value
  if (!w || !f || !mine.value || !due.value) return false
  if (needsSetup.value) {
    router.push("/squad/tactics")
    return false
  }
  if (problems.value.length) {
    const fix = await showConfirm(
      t("match.page.ready", { problems: problems.value.map((p) => resolveText(p)).join("; ") }),
      {
        confirmLabel: t("match.page.fixEleven"),
      }
    )
    if (fix) router.push("/squad/tactics")
    return false
  }
  // With the assistant in charge of selection, he names the eleven too.
  const own = settings.assistantPicks ? w.assistantSheet(f) : w.userSheet(f)
  const home = mine.value === "home" ? own : w.aiSheet(f.home, f)
  const away = mine.value === "away" ? own : w.aiSheet(f.away, f)
  match.value = createMatch({ ...w.matchSetup(f, home, away), managed: mine.value })
  elsewhere.value = w.playElsewhere(f)
  // The world moved: a save being written in slices starts over rather than tear.
  world.touch()
  running.value = true
  loop()
  return true
}

// A match already played has a report, not a kick-off.
watch(
  fixture,
  (f) => {
    if (f?.result && !match.value) router.replace(`/report/${f.id}`)
  },
  { immediate: true }
)

function refresh() {
  triggerRef(match)
}

/** What the stadium sounds like for one event, from the user's side of it. */
function soundOf(e: MatchEvent): Sfx | null {
  switch (e.kind) {
    case "kickoff":
    case "second-half":
    case "et-start":
    case "et-second-half":
    case "penalty-awarded":
      return "whistleLong"
    case "half-time":
    case "et-half-time":
      return "whistleDouble"
    case "full-time":
    case "et-end":
      return "whistleEnd"
    case "goal":
    case "pen-goal":
    case "own-goal":
      return e.side === mine.value ? "goal" : "goalAgainst"
    case "woodwork":
      return "woodwork"
    case "big-chance-missed":
    case "pen-miss":
    case "pen-saved":
      return "ooh"
    case "yellow":
      return "whistle"
    case "second-yellow":
    case "red":
      return "red"
    default:
      return null
  }
}

/** The final whistle, then a short sting for the user's result. */
function finalWhistle() {
  stopCrowd()
  const m = match.value
  if (!m || !mine.value) return
  const home = mine.value === "home"
  let ours = m[mine.value].goals
  let theirs = m[home ? "away" : "home"].goals
  // Level after extra time: the shootout decides.
  if (ours === theirs && m.pens) [ours, theirs] = home ? m.pens : [m.pens[1], m.pens[0]]
  const won = ours > theirs
  const lost = ours < theirs
  setTimeout(() => playSfx(won ? "win" : lost ? "loss" : "draw"), 1200)
}

/** When one tick holds several events, the one heard. */
const SOUND_ORDER: Sfx[] = [
  "whistleEnd",
  "goal",
  "goalAgainst",
  "red",
  "woodwork",
  "ooh",
  "whistleDouble",
  "whistleLong",
  "whistle",
]

function loop() {
  if (timer) clearTimeout(timer)
  if (!running.value || !match.value) return
  const m = match.value
  const evs = step(m)
  refresh()
  toastFor(evs)
  if (evs.some((e) => e.kind === "kickoff")) startCrowd()
  // One sound a tick: the most important event in it.
  const sound = evs.map(soundOf).filter((s): s is Sfx => !!s)
  const loudest = SOUND_ORDER.find((s) => sound.includes(s))
  if (loudest) playSfx(loudest)
  if (m.phase === "done") {
    running.value = false
    haptic.success()
    finalWhistle()
    return
  }
  const key = evs.some(
    (e) => KEY_EVENTS.has(e.kind) && (e.kind !== "injury" || e.side === mine.value)
  )
  if (m.pendingInjuries.length) {
    running.value = false
    forceOut.value = m.pendingInjuries[0]
    showSubs.value = true
    return
  }
  if (m.phase === "half-time" || m.phase === "et-break" || m.phase === "shootout") {
    running.value = false
    return
  }
  if (key) haptic.tap()
  const pace = MS_PER_MINUTE[settings.liveMatchSpeed]
  if (key && settings.pauseOnKeyEvents) {
    timer = setTimeout(loop, pace * 3)
    return
  }
  if (settings.keyMoments) {
    timer = setTimeout(
      loop,
      evs.some((e) => MOMENTS.has(e.kind)) ? Math.max(pace, 550) * 2 : QUIET_MS
    )
    return
  }
  timer = setTimeout(loop, pace)
}

function toggle() {
  running.value = !running.value
  if (running.value) loop()
}

/** 1×, 2×, 4×, then key moments only, then back to 1×. */
function cycleSpeed() {
  if (settings.keyMoments) {
    settings.keyMoments = false
    settings.liveMatchSpeed = 1
    return
  }
  if (settings.liveMatchSpeed === 4) {
    settings.keyMoments = true
    return
  }
  const order: LiveMatchSpeed[] = [1, 2, 4]
  settings.liveMatchSpeed = order[order.indexOf(settings.liveMatchSpeed) + 1]
}

/**
 * Play on without watching, up to half-time or the end of normal or extra time. The user's
 * side stays his: an injury to one of his players stops the skip so he can make a change.
 */
function skipTo(target: "half" | "full") {
  const m = match.value
  if (!m) return
  showSkip.value = false
  running.value = false
  if (timer) clearTimeout(timer)
  const stops =
    target === "half"
      ? ["half-time", "et-break", "shootout", "done"]
      : ["et-break", "shootout", "done"]
  let guard = 0
  while (!stops.includes(m.phase) && !m.pendingInjuries.length && guard++ < 400) step(m)
  refresh()
  if (m.phase === "done") {
    haptic.success()
    playSfx("whistleEnd")
    finalWhistle()
  } else if (m.pendingInjuries.length) {
    forceOut.value = m.pendingInjuries[0]
    showSubs.value = true
  } else playSfx(m.phase === "half-time" ? "whistleDouble" : "whistleEnd")
}

function skipToEnd() {
  showSkip.value = false
  if (!match.value) return
  running.value = false
  playToEnd(match.value)
  refresh()
  playSfx("whistleEnd")
  finalWhistle()
}

async function quickResult() {
  if (await kickOff()) skipToEnd()
}

/** Make the changes queued in the substitutions sheet: the subs first, then every move. */
function applyChanges(
  subs: { outId: string; inId: string }[],
  moves: { id: string; slot: Position }[]
) {
  const m = match.value
  const s = mine.value
  if (!m || !s) return
  const made = subs.filter((x) => substitute(m, s, x.outId, x.inId))
  const side = m[s]
  for (const mv of moves) {
    const p = side.pitch.find((x) => x.id === mv.id)
    if (p && p.slot !== mv.slot) setSlot(m, s, mv.id, mv.slot)
  }
  if (made.length === 1)
    flash(
      t("match.live.subbed", { on: names.player(made[0].inId), off: names.player(made[0].outId) }),
      "plain"
    )
  else if (made.length > 1) flash(t("match.live.changes", { n: made.length }), "plain")
  else if (moves.length) flash(t("match.live.reshuffled"), "plain")
  showSubs.value = false
  // An injured player left on is carrying on: the match stops asking about him.
  if (forceOut.value && m.pendingInjuries.includes(forceOut.value)) dismissInjury(m, forceOut.value)
  forceOut.value = null
  refresh()
}

function closeSubs() {
  showSubs.value = false
  if (forceOut.value && match.value) dismissInjury(match.value, forceOut.value)
  forceOut.value = null
}

function applyTactics(tac: Tactics) {
  if (!match.value || !mine.value) return
  const side = match.value[mine.value]
  if (tac.formation !== side.tactics.formation)
    changeFormation(match.value, mine.value, tac.formation)
  setTactics(match.value, mine.value, {
    mentality: tac.mentality,
    pressing: tac.pressing,
    tempo: tac.tempo,
    line: tac.line,
    width: tac.width,
    counter: tac.counter,
  })
  showTactics.value = false
  refresh()
}

function talk(kind: TeamTalk) {
  if (!match.value || !mine.value) return
  teamTalk(match.value, mine.value, kind)
  talkGiven.value = true
}

function resume() {
  talkGiven.value = false
  running.value = true
  loop()
}

/**
 * Hand the result to the world, once. Both ways out of the page come here: the
 * Report button, and leaving any other way (back button included) once the
 * final whistle has gone. Leaving after the whistle used to drop the result,
 * so the fixture was still due and a defeat could be played again.
 */
let committed = false
function commit(m: NonNullable<typeof match.value>, f: NonNullable<typeof fixture.value>) {
  if (committed) return
  committed = true
  try {
    world.finishUserMatch(f, buildReport(m))
    onMatchPlayed(f.id)
  } catch (e) {
    console.error(e)
  }
}

function finish() {
  const f = fixture.value
  if (!match.value || !f) return
  commit(match.value, f)
  router.replace(`/report/${f.id}`)
}

/**
 * The app went to the background: the match stops where it is, and stays stopped on the
 * way back, so nothing is missed while the user was away (and no ad lands on it).
 */
function pauseForBackground() {
  if (!running.value) return
  running.value = false
  if (timer) clearTimeout(timer)
  timer = null
}
const onVisibility = () => {
  if (document.visibilityState === "hidden") pauseForBackground()
}
document.addEventListener("visibilitychange", onVisibility)
const appState = App.addListener("appStateChange", ({ isActive }) => {
  if (!isActive) pauseForBackground()
})

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer)
  if (toastTimer) clearTimeout(toastTimer)
  stopCrowd()
  document.removeEventListener("visibilitychange", onVisibility)
  void appState.then((h) => h.remove()).catch(() => undefined)
})

// Walking out (back button included) must not undo a match that is being played: the rest
// is played for him and the result counts, or he stays.
onBeforeRouteLeave(async () => {
  const m = match.value
  const f = fixture.value
  if (!m || !f || committed) return true
  if (m.phase === "done") {
    commit(m, f)
    return true
  }
  running.value = false
  if (!(await showConfirm(t("match.page.leaveLive"), { dangerous: true }))) return false
  playToEnd(m)
  commit(m, f)
  return true
})

const score = computed<[number, number]>(() =>
  match.value ? [match.value.home.goals, match.value.away.goals] : [0, 0]
)
/** Possession so far, from the minutes each side has had the ball. */
const livePossession = computed<[number, number]>(() => {
  const m = match.value
  if (!m) return [50, 50]
  const total = m.home.possessionMinutes + m.away.possessionMinutes || 1
  const h = Math.round((m.home.possessionMinutes / total) * 100)
  return [h, 100 - h]
})
const clockLabel = computed(() => {
  const m = match.value
  if (!m) return ""
  if (m.phase === "done")
    return m.pens
      ? t("match.page.penalties")
      : m.ft
        ? t("match.page.afterET")
        : t("match.page.fullTime")
  if (m.phase === "half-time") return t("match.page.halfTime")
  if (m.phase === "et-break") return t("match.page.endOf90")
  if (m.phase === "et-half-time") return t("match.page.etHalf")
  if (m.phase === "shootout") return t("match.page.shootoutClock")
  return clock({ minute: m.minute, added: m.added || undefined })
})
const aggregate = computed<[number, number] | undefined>(() => {
  const agg = match.value?.setup.knockout?.aggregate
  return agg ? [agg[0] + score.value[0], agg[1] + score.value[1]] : undefined
})

/** How far apart two #rrggbb colours look, on a 0–441 scale; 441 when either is not a hex. */
function colorGap(a: string, b: string): number {
  const rgb = (c: string) => {
    const m = /^#([0-9a-f]{6})$/i.exec(c.trim())
    if (!m) return null
    const n = parseInt(m[1], 16)
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  }
  const x = rgb(a)
  const y = rgb(b)
  if (!x || !y) return a.toLowerCase() === b.toLowerCase() ? 0 : 441
  return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2])
}

/** Each nation's colour; when the two are too alike the away side wears white (dark against a pale home side). */
const colors = computed<[string, string]>(() => {
  const f = fixture.value
  const w = world.world
  if (!f || !w) return ["var(--accent)", "var(--pitch-ink)"]
  const h = w.def(f.home).color
  const a = w.def(f.away).color
  if (colorGap(h, a) >= 110) return [h, a]
  return [h, colorGap(h, "#ffffff") < 140 ? "var(--pitch-token-text)" : "var(--pitch-ink)"]
})

const GOAL_KINDS = new Set<MatchEventKind>(["goal", "pen-goal", "own-goal"])

/** Both elevens in their places on the pitch. */
const pitchDots = computed(() => {
  const m = match.value
  return m
    ? {
        home: dotsFor(m.home.tactics.formation, m.home.pitch),
        away: dotsFor(m.away.tactics.formation, m.away.pitch),
      }
    : undefined
})
/** The strip across the pitch when the latest event is a goal. */
const banner = computed(() => {
  const evs = match.value?.events
  const last = evs?.[evs.length - 1]
  if (!evs || !last?.side || !GOAL_KINDS.has(last.kind)) return null
  const title =
    last.kind === "own-goal"
      ? t("match.banner.ownGoal")
      : last.kind === "pen-goal"
        ? t("match.banner.penalty")
        : t("match.banner.goal")
  return {
    key: evs.length,
    title,
    text: `${clock(last)} ${names.player(last.playerId)}`,
    color: colors.value[last.side === "home" ? 0 : 1],
  }
})

/** The user's game plans, to switch between during the match (not when the assistant picks). */
const plans = computed(() => {
  const ut = world.world?.state.userTeam
  if (!ut || settings.assistantPicks) return undefined
  return { a: ut.tactics, b: ut.plans?.b, c: ut.plans?.c }
})

/** Who is on top over the last ten minutes. */
const swing = computed(() => (match.value ? momentum(match.value.events) : 0))
/** The other matches, his own group first: those are the scores that move his table. */
const elsewhereOrder = computed(() => {
  const label = JSON.stringify(fixture.value?.label)
  const [near, far] = [[] as Fixture[], [] as Fixture[]]
  for (const g of elsewhere.value) (JSON.stringify(g.label) === label ? near : far).push(g)
  return [...near, ...far]
})
/** The other matches, as they stood at this minute (all over once ours is). */
const elsewhereRows = computed<
  { id: string; home: string; away: string; score: [number, number] }[]
>((last) => {
  const m = match.value
  if (!m) return []
  const minute = m.phase === "done" ? 999 : m.minute
  const rows = elsewhereOrder.value.map((g) => ({
    id: g.id,
    home: g.home,
    away: g.away,
    score: scoreAt(g.events, minute),
  }))
  // No goal anywhere this minute: the same rows, so the card is not drawn again.
  const same =
    last?.length === rows.length &&
    rows.every((r, i) => {
      const l = last[i]
      return r.id === l.id && r.score[0] === l.score[0] && r.score[1] === l.score[1]
    })
  return same ? last : rows
})

/** Every player who has appeared, rated as the match stands. */
const ratings = computed(() => (match.value ? liveRatings(match.value) : {}))

/**
 * The engine pushes onto `match.events` in place, so a child handed that array sees the
 * same object every tick and never redraws; a copy whenever there are more is a new prop.
 */
const liveEvents = computed<MatchEvent[]>((last) => {
  const events = match.value?.events ?? []
  return last?.length === events.length ? last : events.slice()
})

const mySide = computed(() => (match.value && mine.value ? match.value[mine.value] : null))
/** Stoppages left for changes while the ball is in play; null at a break, when changes are free. */
const windowsLeft = computed(() => {
  const m = match.value
  const side = m && mine.value ? m[mine.value] : null
  if (!m || !side) return null
  const inPlay = ["first-half", "second-half", "et-first", "et-second"].includes(m.phase)
  return inPlay ? Math.max(0, WINDOWS - side.windows) : null
})
/** On-pitch players placed in their formation roles (gaps where a man is missing). */
const pitchSlots = computed(() => {
  // Read through `match`, not `mySide`: the side is the same object every tick, so a
  // computed over it would never see a substitution.
  const m = match.value
  const side = m && mine.value ? m[mine.value] : null
  if (!side) return []
  const used = new Set<string>()
  return FORMATIONS[side.tactics.formation].map((role) => {
    const p = side.pitch.find((x) => x.slot === role && !used.has(x.id))
    if (!p) return null
    used.add(p.id)
    return p.id
  })
})
</script>

<template>
  <div v-if="!fixture || !mine">
    <AppPageShell back :title="t('match.title')">
      <AppEmptyState :title="t('match.notFound')" :description="t('match.notInvolved')" />
    </AppPageShell>
  </div>

  <AppPageShell
    v-else-if="!match"
    back
    :title="compName"
    :subtitle="t('match.subtitle', { label: $tx(fixture.label), date: formatDate(fixture.date) })"
  >
    <AppCard padding="md">
      <div class="teams">
        <div class="team">
          <NationFlag :id="fixture.home" :size="52" />
          <strong>{{ $nation(fixture.home) }}</strong>
          <span class="muted">#{{ rankOf(fixture.home) || "-" }}</span>
        </div>
        <span class="vs">{{ t("match.page.vs") }}</span>
        <div class="team">
          <NationFlag :id="fixture.away" :size="52" />
          <strong>{{ $nation(fixture.away) }}</strong>
          <span class="muted">#{{ rankOf(fixture.away) || "-" }}</span>
        </div>
      </div>
      <p class="muted venue">
        {{
          fixture.atHome
            ? t("match.page.atHome", { name: nationName(fixture.home) })
            : t("match.page.neutral")
        }}
        <template v-if="fixture.knockout?.decisive">{{ t("match.page.extraTime") }}</template>
      </p>
      <p v-if="ground" class="muted venue venue--ground">{{ ground }}</p>
    </AppCard>

    <AppCard v-if="opp" padding="md">
      <AppSectionHeader :title="t('match.page.recentForm', { name: nationName(opp) })" />
      <div class="form">
        <AppStatPill
          v-for="r in oppForm"
          :key="r.fixture"
          :value="t(`competitions.table.${resultLetter(r.gf, r.ga, r.pens).toLowerCase()}`)"
          :tone="
            resultLetter(r.gf, r.ga, r.pens) === 'W'
              ? 'var(--success)'
              : resultLetter(r.gf, r.ga, r.pens) === 'L'
                ? 'var(--danger)'
                : 'var(--text-muted)'
          "
        />
        <span v-if="!oppForm.length" class="muted">{{ t("match.page.noRecent") }}</span>
      </div>
      <div class="muted">
        {{
          t("match.page.coach", { name: world.world?.nation(opp).coach || t("coaches.caretaker") })
        }}
      </div>
      <div v-if="h2h" class="h2h">
        <strong>{{ t("match.page.h2h") }}</strong>
        <template v-if="h2h.played">
          <span>
            {{
              t("match.page.h2hLine", {
                p: h2h.played,
                w: h2h.won,
                d: h2h.drawn,
                l: h2h.lost,
                gf: h2h.gf,
                ga: h2h.ga,
              })
            }}
          </span>
          <span class="muted">{{ h2hLast }}</span>
        </template>
        <span v-else class="muted">{{ t("match.page.h2hNone") }}</span>
      </div>
    </AppCard>

    <ScoutReportCard
      v-if="scout && opp"
      :report="scout"
      :name="nationName(opp)"
      :player="(id) => world.world?.state.players[id]"
      :assisted="settings.assistantPicks"
      @apply="world.applyAdvice(fixture)"
    />
    <OppositionCard
      v-if="scout && !settings.assistantPicks && !needsSetup"
      :keys="scout.key"
      :name="names.player"
      :value="opposition"
      @change="setOpposition"
    />

    <div v-if="!due" class="notice">
      <CalendarClock :size="20" class="notice-icon" />
      <span>
        {{ t("match.page.matchDay", { date: formatDate(fixture.date) }) }}
      </span>
    </div>
    <div v-else-if="needsSetup" class="notice notice--bad">
      <TriangleAlert :size="20" class="notice-icon" />
      <div>
        <strong>{{ t("match.page.setupTitle") }}</strong>
        <p class="setup-text">{{ t("match.page.setupText") }}</p>
        <AppButton variant="filled" size="sm" @click="router.push('/squad/tactics')">
          {{ t("match.page.setup") }}
        </AppButton>
      </div>
    </div>
    <div v-else-if="problems.length" class="notice notice--bad">
      <TriangleAlert :size="20" class="notice-icon" />
      <div>
        <strong>{{ t("match.page.notReady") }}</strong>
        <ul class="problems">
          <li v-for="(p, i) in problems" :key="i">{{ $tx(p) }}</li>
        </ul>
      </div>
    </div>

    <AppStickyCta>
      <AppButton variant="tonal" @click="router.push('/squad/tactics')">
        <ClipboardList :size="16" />
        {{ t("match.page.tactics") }}
      </AppButton>
      <template v-if="due">
        <AppButton variant="outlined" :disabled="blocked" @click="quickResult">
          <SkipForward :size="16" />
          {{ t("match.page.instant") }}
        </AppButton>
        <AppButton variant="filled" :disabled="blocked" @click="kickOff">
          <Play :size="16" />
          {{ t("match.page.kickOff") }}
        </AppButton>
      </template>
    </AppStickyCta>
  </AppPageShell>

  <div v-else class="live">
    <Scoreboard
      :home="fixture.home"
      :away="fixture.away"
      :score="score"
      :clock="clockLabel"
      :label="`${compName} · ${$tx(fixture.label)}`"
      :pens="match.pens"
      :aggregate="aggregate"
    />

    <div class="live-body">
      <AppCard
        v-if="match.phase === 'half-time' || match.phase === 'et-break'"
        padding="md"
        class="break"
      >
        <AppSectionHeader
          :title="
            match.phase === 'half-time' ? t('match.page.halfTimeTalk') : t('match.page.beforeET')
          "
        />
        <div v-if="!talkGiven" class="talks">
          <AppButton variant="tonal" @click="talk('calm')">{{ t("match.page.calm") }}</AppButton>
          <AppButton variant="tonal" @click="talk('praise')">
            {{ t("match.page.praise") }}
          </AppButton>
          <AppButton variant="tonal" @click="talk('demand')">
            {{ t("match.page.demand") }}
          </AppButton>
        </div>
        <p v-else class="muted">{{ t("match.page.headBack") }}</p>
        <AppButton variant="filled" block @click="resume">{{ t("common.continue") }}</AppButton>
      </AppCard>

      <AppCard v-if="match.phase === 'shootout'" padding="md" class="break">
        <AppSectionHeader :title="t('match.page.shootout')" />
        <AppButton variant="filled" block @click="resume">{{ t("match.page.takePens") }}</AppButton>
      </AppCard>

      <LiveNarration :events="liveEvents" :names="names" :verbose="settings.verboseCommentary" />
      <BallPitch
        :ball="match.ball"
        :home="fixture.home"
        :away="fixture.away"
        :home-color="colors[0]"
        :away-color="colors[1]"
        :banner="banner"
        :dots="pitchDots"
        :mine="mine"
        :name-of="names.player"
      />
      <PressureBar
        :home="fixture.home"
        :away="fixture.away"
        :share="livePossession"
        :home-color="colors[0]"
        :away-color="colors[1]"
      />
      <MomentumBar :value="swing" :home-color="colors[0]" :away-color="colors[1]" />
      <KeyEvents :events="liveEvents" :names="names" />
      <ElsewhereCard v-if="elsewhereRows.length" :rows="elsewhereRows" />
    </div>

    <Transition name="toast">
      <div v-if="toast" :key="toast.id" class="live-toast" :class="`live-toast--${toast.tone}`">
        {{ toast.text }}
      </div>
    </Transition>

    <AppStickyCta v-if="match.phase === 'done'">
      <AppButton variant="filled" block @click="finish">{{ t("match.page.report") }}</AppButton>
    </AppStickyCta>
    <div v-else class="controls">
      <button class="control" @click="toggle">
        <Pause v-if="running" :size="20" />
        <Play v-else :size="20" />
        <span>{{ running ? t("match.page.pause") : t("match.page.play") }}</span>
      </button>
      <button class="control" @click="cycleSpeed">
        <FastForward :size="20" />
        <span>
          {{ settings.keyMoments ? t("match.skip.momentsShort") : `${settings.liveMatchSpeed}×` }}
        </span>
      </button>
      <button class="control" @click="((running = false), (showSubs = true))">
        <ArrowLeftRight :size="20" />
        <span>{{ t("match.page.subs") }}</span>
      </button>
      <button class="control" @click="((running = false), (showTactics = true))">
        <ClipboardList :size="20" />
        <span>{{ t("match.page.tactics") }}</span>
      </button>
      <button class="control" @click="showStats = true">
        <ChartNoAxesColumn :size="20" />
        <span>{{ t("match.page.stats") }}</span>
      </button>
      <button class="control" @click="((running = false), (showSkip = true))">
        <SkipForward :size="20" />
        <span>{{ t("match.page.skip") }}</span>
      </button>
    </div>

    <AppSheet v-if="showSkip" :title="t('match.skip.title')" @close="showSkip = false">
      <div class="skip">
        <AppButton
          v-if="match.phase === 'first-half'"
          variant="tonal"
          block
          @click="skipTo('half')"
        >
          {{ t("match.skip.halfTime") }}
        </AppButton>
        <AppButton
          v-if="match.phase !== 'shootout' && match.phase !== 'et-break'"
          variant="tonal"
          block
          @click="skipTo('full')"
        >
          {{ t("match.skip.fullTime") }}
        </AppButton>
        <AppField
          :label="t('match.skip.moments')"
          :description="t('match.skip.momentsHint')"
          layout="split"
        >
          <AppToggle v-model="settings.keyMoments" :aria-label="t('match.skip.moments')" />
        </AppField>
        <AppButton variant="outlined" block @click="skipToEnd">
          {{ t("match.skip.end") }}
        </AppButton>
        <p class="muted">{{ t("match.skip.endHint") }}</p>
      </div>
    </AppSheet>
    <SubSheet
      v-if="showSubs && mySide"
      :side="mySide"
      :formation="mySide.tactics.formation"
      :slots="pitchSlots"
      :player="(id) => world.world?.state.players[id]"
      :name="(id) => names.player(id)"
      :max-subs="match.setup.maxSubs ?? 5"
      :allowed="canChange(match, mySide)"
      :windows-left="windowsLeft"
      :minute="match.minute"
      :force-out="forceOut"
      :ratings="ratings"
      @close="closeSubs"
      @apply="applyChanges"
    />
    <StatsSheet
      v-if="showStats && mySide"
      :home="{ ...match.home.stats, possession: livePossession[0] }"
      :away="{ ...match.away.stats, possession: livePossession[1] }"
      :lanes="laneCounts(match.events)"
      :side="{ ...mySide }"
      :slots="pitchSlots"
      :player="(id) => world.world?.state.players[id]"
      :name="(id) => names.player(id)"
      :ratings="ratings"
      :appeared="{
        home: match.home.appeared.map((p) => p.id),
        away: match.away.appeared.map((p) => p.id),
      }"
      :teams="[names.team('home'), names.team('away')]"
      @close="showStats = false"
    />
    <LiveTacticsSheet
      v-if="showTactics && mySide"
      :tactics="mySide.tactics"
      :plans="plans"
      @close="showTactics = false"
      @apply="applyTactics"
    />
  </div>
</template>

<style scoped>
.teams {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: var(--sp-2);
}

.team {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--sp-1);
  text-align: center;
}

.vs {
  color: var(--text-muted);
  font-weight: 700;
}

.muted {
  color: var(--text-muted);
  font-size: var(--fs-sm);
}

.h2h {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: var(--sp-3);
  font-size: var(--fs-sm);
}

.venue {
  text-align: center;
  margin: var(--sp-3) 0 0;
}

.venue--ground {
  margin-top: var(--sp-1);
}

.form {
  display: flex;
  gap: var(--sp-1);
  margin-bottom: var(--sp-2);
}

.notice {
  display: flex;
  align-items: flex-start;
  gap: var(--sp-2);
  padding: var(--sp-3);
  border-radius: var(--radius);
  border: 1px solid var(--border-light);
  background: var(--surface);
  font-size: var(--fs-sm);
  color: var(--text-muted);
}

/* The app-wide .notice draws a dot; here the icon does that job. */
.notice::before {
  content: none;
}

.notice-icon {
  flex-shrink: 0;
  color: var(--accent);
}

.notice--bad {
  border-color: var(--danger);
  background: color-mix(in srgb, var(--danger) 10%, var(--surface));
  color: var(--text);
}

.notice--bad .notice-icon {
  color: var(--danger);
}

.problems {
  margin: var(--sp-1) 0 0;
  padding-inline-start: var(--sp-4);
}

.setup-text {
  margin: var(--sp-1) 0 var(--sp-2);
}

.live {
  /* Viewport minus what <html> pads on top and the no-nav spacer adds below;
     a plain 100vh overflows by both insets and scrolls on Android. */
  min-height: calc(100vh - var(--safe-top) - var(--safe-bottom));
  min-height: calc(100dvh - var(--safe-top) - var(--safe-bottom));
  display: flex;
  flex-direction: column;
}

.live-body {
  flex: 1;
  max-width: 760px;
  width: 100%;
  margin: 0 auto;
  padding: var(--sp-3) var(--sp-4) calc(96px + var(--safe-bottom));
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
}

.break :deep(.card-body) {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
}

.talks {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
}

.skip {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
  padding: var(--sp-3) var(--sp-3) calc(var(--sp-3) + var(--safe-bottom));
}

.controls {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: var(--z-bottom-bar);
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  padding: var(--sp-1) var(--sp-2) calc(var(--safe-bottom) + var(--sp-1));
  background: var(--surface);
  border-top: 1px solid var(--border-light);
}

.control {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  min-height: 52px;
  border: none;
  border-radius: var(--radius);
  background: none;
  color: var(--text);
  font-size: var(--fs-xs);
  font-weight: 600;
}

.control:active {
  background: var(--accent-subtle);
}

.live-toast {
  position: fixed;
  left: 50%;
  bottom: calc(72px + var(--safe-bottom));
  z-index: var(--z-bottom-bar);
  transform: translateX(-50%);
  max-width: calc(100% - 2 * var(--sp-4));
  padding: var(--sp-2) var(--sp-4);
  border-radius: var(--radius-pill);
  background: var(--surface);
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-md);
  font-size: var(--fs-sm);
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.live-toast--good {
  border-color: var(--success);
  color: var(--success);
}

.live-toast--bad {
  border-color: var(--danger);
  color: var(--danger);
}

.toast-enter-active,
.toast-leave-active {
  transition:
    opacity var(--dur) var(--ease),
    transform var(--dur) var(--ease);
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 8px);
}
</style>
