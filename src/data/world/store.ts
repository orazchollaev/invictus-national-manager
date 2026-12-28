import { defineStore } from "pinia"
import { markRaw, ref, shallowRef, computed } from "vue"
import { World, type Steps } from "@/domain/world/world"
import { applyEdits, type EditData } from "@/domain/world/edit"
import { createWorld, WORLD_VERSION } from "@/domain/world/create"
import { showAlert, showConfirm } from "@/shared/composables/useDialog"
import type { Interrupt, PressTone, UserTeam, WorldState } from "@/domain/world/types"
import type { HostLevel } from "@/domain/world/stadiums"
import type { Fixture, InvitationalFormat } from "@/domain/competition/types"
import type { MatchReport } from "@/domain/match/types"
import { acceptOffer, declineOffer, resign, setAmbition } from "@/domain/career/career"
import { pickSquad } from "@/domain/ai/squad"
import { askForMinutes, type AskOutcome } from "@/domain/clubs/dealings"
import { talkTo, type TalkKind, type TalkOutcome } from "@/domain/players/talks"
import { startChallenge } from "@/domain/career/challenges"
import { answerCamp, holdCamp, type CampFocus } from "@/domain/career/camp"
import { approach } from "@/domain/players/heritage"
import { hireStaff, releaseStaff, type StaffMember, type StaffRole } from "@/domain/career/staff"
import { answerPress, assistantPress, finishPress } from "@/domain/career/press"
import {
  acceptInvite,
  createInvitational,
  declineInvite,
  seenInvite,
  type SetupProblem,
} from "@/domain/world/invitational"
import { randomSeed } from "@/domain/core/rng"
import { logError, logEvent } from "@/shared/lib/analytics"
import { START_DATE } from "@/domain/static/start"
import {
  loadSlot,
  saveSlot,
  activeSlot,
  deleteSlot,
  forgetActive,
  loadSlotStatics,
  setSlotStatics,
  keepBackup,
  backupMeta,
  restoreBackup,
  dropBackup,
  NewerSaveError,
  type SlotStatics,
} from "./saves"
import { nationDef, setActiveNations, startingPlayers, statics } from "@/shared/lib/statics"
import { clubsFromRows } from "@/domain/world/create"
import { useSettingsStore } from "@/data/settings/store"
import { useLegacyStore } from "@/data/legacy/store"
import { daysBetween } from "@/domain/calendar/dates"
import { i18n } from "@/shared/i18n"
import { formatDate } from "@/shared/i18n/dates"

/**
 * A multi-day advance shows every day for at least this long, so the calendar
 * turns one day at a time. Batching several days into one frame made the date
 * jump; the old fixed 25 ms wait after each day stacked on top of the day
 * itself. Here a slow day uses up its own beat, so only what is left is waited.
 */
const DAY_BEAT_MS = 24
const nextPaint = () =>
  new Promise<void>((resolve) =>
    typeof requestAnimationFrame === "function"
      ? requestAnimationFrame(() => resolve())
      : setTimeout(resolve, 0)
  )

/** Paints the day just simulated and holds it until its beat is over. */
async function holdDay(since: number) {
  await nextPaint()
  const left = DAY_BEAT_MS - (performance.now() - since)
  if (left > 1) await new Promise<void>((r) => setTimeout(r, left))
}

const nextFrame = () => new Promise<void>((resolve) => setTimeout(resolve, 0))

/** Main-thread time one slice of a day may take. */
const DAY_SLICE_MS = 12

/**
 * Quiet notices never reach `proceed` as an interrupt, so what the user handed to
 * the assistant is closed here instead, before it can reach the home screen.
 */
function settleForAssistant(w: World, settings: ReturnType<typeof useSettingsStore>) {
  if (settings.assistantPress && w.state.pendingPress) assistantPress(w)
  if (settings.assistantBoard)
    for (const o of w.state.career.objectives) if (o.agreed === false) setAmbition(w, o.id, 0)
  if (!settings.showIntake && w.state.pendingIntake) w.clearIntake()
}

/** The user's finished match: the result from his side, and how much it mattered. */
function logMatch(w: World, f: Fixture, report: MatchReport) {
  const me = w.state.career.nationId
  if (!me) return
  const r = report.result
  const [mine, theirs] = f.home === me ? [r.home, r.away] : [r.away, r.home]
  const side = f.home === me ? "home" : "away"
  const result =
    r.winner !== undefined
      ? r.winner === side
        ? "win"
        : "loss"
      : mine > theirs
        ? "win"
        : mine < theirs
          ? "loss"
          : "draw"
  void logEvent("match_played", {
    result,
    importance: f.importance,
    knockout: Boolean(f.knockout),
  })
}

export const useWorldStore = defineStore(
  "world",
  () => {
    const world = shallowRef<World | null>(null)
    /** Bumped after every change; anything reading the world depends on it. */
    const tick = ref(0)
    const slot = ref<number | null>(null)
    const busy = ref(false)
    const busyLabel = ref("")
    const interrupt = ref<Interrupt>({ kind: "none" })
    /** The mod the loaded career runs on, or null for the bundled dataset. */
    const mod = shallowRef<SlotStatics | null>(null)

    function touch() {
      tick.value++
    }

    /** A computed over the world that refreshes whenever it changes. */
    function derive<T>(fn: (w: World) => T, fallback: T) {
      return computed(() => {
        void tick.value
        return world.value ? fn(world.value) : fallback
      })
    }

    const state = computed<WorldState | null>(() => {
      void tick.value
      return world.value?.state ?? null
    })
    const date = derive((w) => w.state.date, "")
    const me = derive((w) => w.state.career.nationId, null as string | null)

    function adopt(w: World, n: number, from: SlotStatics | null) {
      cancelAutoSave()
      overtakenSince = null
      dayLeft = null
      mod.value = from
      setActiveNations(from?.nations ?? null)
      markRaw(w)
      markRaw(w.state)
      world.value = w
      slot.value = n
      interrupt.value = w.state.pendingCallup ?? { kind: "none" }
      touch()
    }

    async function newGame(
      n: number,
      opts: {
        managerName: string
        nationality: string
        /** null: start out of work, with `reputation` deciding who calls. */
        nationId: string | null
        reputation?: number
        /** Key the manager's face is drawn from. */
        face?: string
        /** No sacking, no contract end. */
        jobSecurity?: boolean
        /** Suspended nations let back into competitions for this career. */
        bansLifted?: string[]
        /** Start from a mod instead of the bundled dataset. */
        modId?: string | null
        /** A challenge career (domain/career/challenges.ts), by id. */
        challenge?: string
      }
    ) {
      busy.value = true
      busyLabel.value = i18n.global.t("world.building")
      await nextFrame()
      try {
        const { modId, challenge, ...rest } = opts
        // Loaded only for a mod: its parser reaches facesjs, which the app does not
        // need at startup.
        const data = modId ? await (await import("@/data/mods/mods")).loadMod(modId) : null
        if (modId && !data) throw new Error(`mod ${modId} not found`)
        const from: SlotStatics | null = data
          ? { modName: data.name, nations: data.nations, clubs: clubsFromRows(data.clubs) }
          : null
        const rows = data ? data.players : await startingPlayers()
        const w = createWorld(
          { seed: randomSeed(), start: START_DATE, ...rest },
          from ?? statics(),
          rows
        )
        if (challenge) startChallenge(w, challenge)
        await setSlotStatics(n, from)
        await dropBackup(n)
        adopt(w, n, from)
        await save()
        void logEvent("career_start", {
          mode: challenge ? "challenge" : opts.nationId ? "nation" : "free",
          nation: opts.nationId ?? undefined,
          challenge,
          mod: Boolean(modId),
          job_security: Boolean(opts.jobSecurity),
        })
      } finally {
        busy.value = false
      }
    }

    /** Open slot n, or its `backup`, which then takes the slot's place. */
    async function load(n: number, backup = false): Promise<boolean> {
      busy.value = true
      busyLabel.value = i18n.global.t("world.loading")
      await nextFrame()
      try {
        const s = await loadSlot(n, backup)
        if (!s) return false
        const from = await loadSlotStatics(n, backup)
        const w = new World(s, from ?? statics())
        // Brought up to date by World: from now on it is a save of this version.
        s.version = WORLD_VERSION
        // It opened. No room for a second copy is no reason to keep the player out.
        await (backup ? restoreBackup(n) : keepBackup(n)).catch((e) => logError("save-backup", e))
        adopt(w, n, from)
        savedOn = s.date
        // A career from before the legacy existed joins it the first time it is opened.
        remember()
        void logEvent("career_load", {
          nation: s.career.nationId ?? undefined,
          year: Number(s.date.slice(0, 4)),
          mod: Boolean(from),
          backup,
        })
        return true
      } catch (e) {
        void logEvent("career_load_failed", {
          message: e instanceof Error ? e.message.slice(0, 100) : String(e).slice(0, 100),
        })
        // A damaged save, or one this version cannot read: say so rather than hang,
        // stop resuming it on every screen, and offer its backup or, without one, to
        // clear the slot. Keeping it is allowed: a newer version may still read it.
        busy.value = false
        await forgetActive(n)
        if (e instanceof NewerSaveError) {
          await showAlert(i18n.global.t("world.newerSave"))
          return false
        }
        void logError("save-load", e)
        const kept = backup ? null : await backupMeta(n)
        if (kept) {
          const offer = i18n.global.t("world.backupAsk", { date: formatDate(kept.date) })
          const open = await showConfirm(`${i18n.global.t("world.loadFailed")} ${offer}`, {
            confirmLabel: i18n.global.t("world.openBackup"),
          })
          return open ? await load(n, true) : false
        }
        const ask = `${i18n.global.t("world.loadFailed")} ${i18n.global.t("world.deleteAsk")}`
        const remove = await showConfirm(ask, {
          confirmLabel: i18n.global.t("world.deleteSave"),
          dangerous: true,
        })
        if (remove) await deleteSlot(n)
        return false
      } finally {
        busy.value = false
      }
    }

    /** Keep what this career has earned in the manager's legacy, apart from its save. */
    function remember() {
      if (world.value) void useLegacyStore().remember(world.value, !!mod.value)
    }

    async function resume(): Promise<boolean> {
      if (world.value) return true
      const n = await activeSlot()
      return n ? load(n) : false
    }

    /** Game date of the last save, for weekly/monthly autosave. */
    let savedOn = ""

    /**
     * Whether the last write failed. A failure is said once, not on every autosave
     * after it: with the disk full every Continue would otherwise raise the same alert.
     */
    let saveFailing = false

    /**
     * True when the world is on disk. Never throws: a failed save is reported, not lost.
     * A `patient` save (the autosave) that the player overtakes by playing on is put off
     * until he pauses again, instead of being written at one go under his fingers.
     */
    async function write(patient: boolean): Promise<boolean> {
      const w = world.value
      const n = slot.value
      if (!w || n === null) return false
      let date = w.state.date
      try {
        for (let attempt = 0; ; attempt++) {
          if (world.value !== w || slot.value !== n) return false
          // A save holds one moment of the world: never a day half played.
          settleDay()
          const def = nationDef(w.state.career.nationId)
          date = w.state.date
          const at = tick.value
          // In slices that leave the screen free, starting over if the world moves in a
          // pause; a world that keeps moving is written at one go on the third try.
          const stale =
            (patient || attempt < 2) && !rushing
              ? () => tick.value !== at || world.value !== w || dayLeft !== null
              : undefined
          const done = await saveSlot(
            n,
            w.state,
            mod.value?.modName,
            def && { name: def.name, flag: def.flag },
            stale,
            () => rushing
          )
          if (done) break
          if (patient && !rushing && world.value === w) {
            overtakenSince ??= performance.now()
            if (performance.now() - overtakenSince < AUTOSAVE_LATEST_MS) {
              autoSave()
              return false
            }
            // Put off for long enough: the next try writes it whatever happens.
            patient = false
            attempt = 2
          }
        }
      } catch (e) {
        if (!saveFailing) {
          saveFailing = true
          void logError("save-write", e)
          void showAlert(i18n.global.t("world.saveFailed"))
        }
        return false
      }
      saveFailing = false
      overtakenSince = null
      savedOn = date
      remember()
      return true
    }

    /**
     * One save at a time, and at most one waiting behind it. Autosave fires after every
     * proceed; serialising and compressing a world takes a while, so saves asked for in
     * the meantime collapse into one that writes the world as it is when it starts, and
     * an older world can never land on top of a newer one.
     */
    let inFlight: Promise<boolean> | null = null
    let queued: Promise<boolean> | null = null
    /**
     * A save asked for with `sliced: false` (the app is leaving) is written at one go, and
     * turns a sliced save already under way into one too, until no save is left waiting.
     */
    let rushing = false
    function save(opts: { sliced?: boolean; patient?: boolean } = {}): Promise<boolean> {
      if (opts.sliced === false) rushing = true
      if (!inFlight) {
        inFlight = write(opts.patient === true).finally(() => {
          inFlight = null
          if (!queued) rushing = false
        })
        return inFlight
      }
      queued ??= inFlight
        .catch(() => false)
        .then(() => {
          queued = null
          return save()
        })
      return queued
    }

    /**
     * Save whatever the weekly or monthly rhythm says, because the app is going
     * away: to the background, where Android may kill it, or closed outright.
     * Before, those modes skipped this save and up to a month of play was lost.
     * Only "off" means off.
     */
    async function saveOnLeave() {
      if (!world.value || useSettingsStore().autoSave === "off") return
      cancelAutoSave()
      await save({ sliced: false })
    }

    /**
     * An autosave waits until the user has paused this long. It used to serialise the
     * world on the spot, in the same task as the Continue that asked for it, so the
     * screen could not show the new day until tens of MB of JSON were written; and a
     * run of quick taps paid for a save each.
     */
    const AUTOSAVE_DELAY_MS = 1500
    /**
     * An autosave the player keeps overtaking is written at one go after this long. That
     * holds the screen for a second or more on a slow phone, so it is a last resort; until
     * then the world is safe in memory, and leaving the app saves it (`saveOnLeave`).
     */
    const AUTOSAVE_LATEST_MS = 120_000
    /** When the autosave now waiting was first overtaken; null once a save is on disk. */
    let overtakenSince: number | null = null
    let autoSaveTimer: ReturnType<typeof setTimeout> | null = null

    function cancelAutoSave() {
      if (autoSaveTimer !== null) clearTimeout(autoSaveTimer)
      autoSaveTimer = null
    }

    /** Save, once the user pauses, if the autosave setting says it is time. */
    function autoSave() {
      const w = world.value
      if (!w) return
      const mode = useSettingsStore().autoSave
      if (mode === "off") return
      if (mode !== "always" && savedOn) {
        const gap = daysBetween(savedOn, w.state.date)
        if (gap < (mode === "weekly" ? 7 : 30)) return
      }
      cancelAutoSave()
      autoSaveTimer = setTimeout(() => {
        autoSaveTimer = null
        // Mid-advance: wait for the days to stop turning.
        if (busy.value) autoSave()
        else void save({ patient: true })
      }, AUTOSAVE_DELAY_MS)
    }

    /**
     * Move the world on day by day: `step` days, or until the user's next match
     * ("match"). Anything that needs the user (a call-up, his match, a job offer)
     * stops it early. Each day paints, so the calendar is seen to turn.
     */
    async function proceed(step: number | "match" = 1): Promise<Interrupt> {
      settleDay()
      const w = world.value
      if (!w || busy.value) return interrupt.value
      const days = step === "match" ? 400 : step
      busy.value = days > 1
      let result: Interrupt = { kind: "none" }
      try {
        const settings = useSettingsStore()
        for (let i = 0; i < days; i++) {
          const dayStart = performance.now()
          const played = await playInSlices(w, w.advanceSteps(1, settings.quietNotices))
          busy.value = days > 1
          // Closed or swapped for another career while the day was being played.
          if (!played || world.value !== w) return interrupt.value
          result = played
          if (settings.quietNotices) settleForAssistant(w, settings)
          // The assistant names the squad; unwatched draws just pass.
          if (result.kind === "callup" && settings.assistantPicks) {
            assistantCallup()
            result = { kind: "none" }
          } else if (
            (result.kind === "draw" && !settings.watchDraws) ||
            (result.kind === "board" && settings.assistantBoard) ||
            (result.kind === "press" && settings.assistantPress) ||
            (result.kind === "intake" && !settings.showIntake)
          ) {
            w.settle(result)
            result = { kind: "none" }
          }
          busyLabel.value = w.state.date
          touch()
          if (result.kind !== "none") break
          if (days > 1) await holdDay(dayStart)
        }
        interrupt.value = result
        touch()
        // Saved once the user pauses: the screen the interrupt asks for (a draw, a
        // match) should not wait for the disk.
        autoSave()
      } finally {
        busy.value = false
      }
      return result
    }

    /** With the assistant at the microphone, a conference just called is over at once. */
    function attendPress(w: World) {
      if (w.state.pendingPress && useSettingsStore().assistantPress) assistantPress(w)
    }

    function confirmCallup(ids: string[]) {
      settleDay()
      const w = world.value
      const pending = w?.state.pendingCallup
      if (!w || !pending || pending.kind !== "callup") return
      w.setSquad(pending.nationId, pending.squadFor, ids)
      attendPress(w)
      interrupt.value = { kind: "none" }
      touch()
      autoSave()
    }

    /** Let the assistant name the pending squad. */
    function assistantCallup() {
      settleDay()
      const w = world.value
      const pending = w?.state.pendingCallup
      if (!w || !pending || pending.kind !== "callup") return
      const compId = w.state.competitions[pending.squadFor]?.id
      const ids = pickSquad(
        w.pool(pending.nationId),
        w.state.date,
        26,
        w.state.nations[pending.nationId].squad,
        (p) => w.released(p, compId, pending.squadFor),
        // The assistant keeps the manager's word.
        w.state.career.talks?.promises ?? []
      )
      w.setSquad(pending.nationId, pending.squadFor, ids)
      attendPress(w)
      interrupt.value = { kind: "none" }
      touch()
      autoSave()
    }

    /** The user has watched the draw. */
    function finishDraw() {
      settleDay()
      world.value?.clearDraw()
      interrupt.value = { kind: "none" }
      touch()
    }

    /**
     * Write the save editor's changes into the running game and save. Nations and clubs
     * live in the bundled data, so the first edit to them gives the slot a copy of its own.
     */
    async function applyEditorChanges(data: EditData) {
      settleDay()
      const w = world.value
      if (!w || slot.value === null) return
      const { statics: changed } = applyEdits(w, data)
      w.state.career.edited = true
      if (changed) {
        const from: SlotStatics = {
          modName: mod.value?.modName ?? i18n.global.t("editor.modName"),
          nations: [...w.defs.values()],
          clubs: [...w.clubs.values()],
        }
        await setSlotStatics(slot.value, from)
        mod.value = from
        setActiveNations(from.nations)
      }
      touch()
      await save()
    }

    /** Leave to the menu without writing anything. */
    function discard() {
      cancelAutoSave()
      dayLeft = null
      world.value = null
      slot.value = null
      mod.value = null
      setActiveNations(null)
      touch()
    }

    function setUserTeam(team: UserTeam) {
      settleDay()
      if (!world.value) return
      world.value.state.userTeam = team
      touch()
      autoSave()
    }

    /** Take the staff's recommended instructions for a match as the user's own. */
    function applyAdvice(f: Fixture) {
      const team = world.value?.adviceFor(f)
      if (team) setUserTeam(team)
    }

    /**
     * What is left of the user's match day once his result is in: the day's other
     * matches, played a few at a time after the report has painted. Every action that
     * changes the world first finishes it at once (`settleDay`), so nothing can come
     * between and the world ends exactly as if it had all been played at the whistle.
     */
    let dayLeft: (() => void) | null = null

    function settleDay() {
      dayLeft?.()
    }

    /**
     * Take the world through a day a slice at a time: with a hundred matches, squads or
     * club weeks to get through, one task froze the screen for up to a second. Anything
     * that acts on the world meanwhile finishes the day first (`settleDay`), so it ends
     * exactly as if it had been played at once. Null when the career was closed instead.
     */
    async function playInSlices<T>(w: World, steps: Steps<T>): Promise<T | null> {
      let done: { value: T } | null = null
      const step = () => {
        const s = steps.next()
        if (s.done) done = { value: s.value }
      }
      const finish = () => {
        dayLeft = null
        while (!done) step()
      }
      dayLeft = finish
      try {
        while (!done && dayLeft === finish) {
          const since = performance.now()
          while (!done && performance.now() - since < DAY_SLICE_MS) step()
          if (done) break
          // Held busy meanwhile: the overlay shows the day, and Continue cannot be tapped twice.
          busy.value = true
          busyLabel.value = w.state.date
          await nextFrame()
        }
      } finally {
        if (dayLeft === finish) dayLeft = null
      }
      return (done as { value: T } | null)?.value ?? null
    }

    /** Record the user's finished match and move on. */
    function finishUserMatch(f: Fixture, report: MatchReport) {
      settleDay()
      const w = world.value
      if (!w) return
      w.applyReport(f, report, true, false)
      // As applyReport would have: only while it is still his match and his day.
      const me = w.userNation
      const today = !!me && (f.home === me || f.away === me) && f.date === w.state.date
      logMatch(w, f, report)
      interrupt.value = { kind: "none" }
      touch()
      const queue = today ? w.fixturesOn(w.state.date) : []
      let next = 0
      const finish = () => {
        dayLeft = null
        while (next < queue.length) w.playIfDue(queue[next++])
        attendPress(w)
        touch()
        autoSave()
      }
      dayLeft = finish
      void (async () => {
        await nextPaint()
        while (dayLeft === finish && next < queue.length) {
          await nextFrame()
          if (dayLeft !== finish) return
          const since = performance.now()
          while (next < queue.length && performance.now() - since < DAY_SLICE_MS)
            w.playIfDue(queue[next++])
        }
        if (dayLeft === finish) finish()
      })()
    }

    function takeJob(nationId: string) {
      settleDay()
      if (!world.value) return
      void logEvent("job_taken", {
        nation: nationId,
        from: world.value.state.career.nationId ?? "unemployed",
      })
      acceptOffer(world.value, nationId)
      interrupt.value = { kind: "none" }
      touch()
      autoSave()
    }

    /** The manager walks away from his job; offers follow as after a sacking. */
    function resignJob() {
      settleDay()
      if (!world.value?.state.career.nationId) return
      void logEvent("job_resigned", { nation: world.value.state.career.nationId })
      resign(world.value)
      interrupt.value = { kind: "none" }
      touch()
      autoSave()
    }

    function turnDown(nationId: string) {
      settleDay()
      if (!world.value) return
      void logEvent("job_declined", { nation: nationId })
      declineOffer(world.value, nationId)
      if (interrupt.value.kind === "offer") interrupt.value = { kind: "none" }
      touch()
    }

    /** The job-offer popup was closed without a decision: the offer still stands. */
    function seenOffer() {
      settleDay()
      world.value?.clearOffer()
      if (interrupt.value.kind === "offer") interrupt.value = { kind: "none" }
      touch()
    }

    /** The "we will host" popup was closed. */
    function seenHosting() {
      settleDay()
      world.value?.clearHosting()
      if (interrupt.value.kind === "hosting") interrupt.value = { kind: "none" }
      touch()
    }

    /** Clear an interrupt the user has dealt with, and save. */
    function settled(kind: Interrupt["kind"]) {
      settleDay()
      if (interrupt.value.kind === kind) interrupt.value = { kind: "none" }
      touch()
      autoSave()
    }

    /** The manager's word on a new objective. Returns false if the board refuses. */
    function agreeObjective(objectiveId: string, level: -1 | 0 | 1): boolean {
      settleDay()
      const w = world.value
      if (!w || !setAmbition(w, objectiveId, level)) return false
      void logEvent("objective_agreed", { level })
      settled("board")
      return true
    }

    function seenReview() {
      settleDay()
      world.value?.clearReview()
      settled("review")
    }

    function seenSacked() {
      settleDay()
      void logEvent("sacked", { year: Number(world.value?.state.date.slice(0, 4)) || undefined })
      world.value?.clearSacked()
      settled("sacked")
    }

    function seenUltimatum() {
      settleDay()
      world.value?.clearUltimatum()
      settled("ultimatum")
    }

    /** The manager answers a question of the press conference. */
    function sayToPress(index: number, tone: PressTone) {
      settleDay()
      const w = world.value
      const answer = w ? answerPress(w, index, tone) : null
      touch()
      return answer
    }

    /** The conference is over (questions left cost goodwill). */
    function closePress() {
      settleDay()
      const w = world.value
      if (w) finishPress(w)
      void logEvent("press_done")
      settled("press")
    }

    function seenIntake() {
      settleDay()
      world.value?.clearIntake()
      settled("intake")
    }

    /**
     * Set up the user's own invitational tournament, his nation hosting. Returns the
     * new competition's id, or what stopped it.
     */
    function hostInvitational(
      windowId: string,
      guests: string[],
      format: InvitationalFormat
    ): { id: string } | { problem: SetupProblem } {
      settleDay()
      const w = world.value
      const me = w?.state.career.nationId
      if (!w || !me) return { problem: "window" }
      const out = createInvitational(w, windowId, [me, ...guests], format)
      if ("id" in out) void logEvent("invitational_hosted", { format, guests: guests.length })
      touch()
      autoSave()
      return out
    }

    /** Answer another federation's invitation. */
    function answerInvite(yes: boolean): { id: string } | { problem: SetupProblem } | null {
      settleDay()
      const w = world.value
      if (!w?.state.invite) return null
      const out = yes ? acceptInvite(w) : (declineInvite(w), null)
      void logEvent("invitation_answered", { accepted: yes })
      settled("invite")
      return out
    }

    /** The invitation popup was closed without an answer: it waits on its page. */
    function seenInvitation() {
      settleDay()
      if (world.value) seenInvite(world.value)
      settled("invite")
    }

    function toggleWatch(playerId: string) {
      settleDay()
      world.value?.toggleWatch(playerId)
      touch()
      autoSave()
    }

    /** Ask a player's club to give him more football. */
    /** Make the case to a dual national eligible for his nation (domain/players/heritage.ts). */
    function approachPlayer(playerId: string): { yes: boolean } | null {
      settleDay()
      const w = world.value
      if (!w) return null
      const out = approach(w, playerId)
      if (out) void logEvent("dual_national_approach", { accepted: out.yes })
      if (out) {
        touch()
        autoSave()
      }
      return out
    }

    /** Take on a member of the backroom staff (domain/career/staff.ts). */
    function hire(member: StaffMember): boolean {
      settleDay()
      const w = world.value
      if (!w || !hireStaff(w, member)) return false
      void logEvent("staff_hired", { role: member.role })
      touch()
      autoSave()
      return true
    }

    function release(role: StaffRole) {
      settleDay()
      const w = world.value
      if (!w) return
      releaseStaff(w, role)
      void logEvent("staff_released", { role })
      touch()
      autoSave()
    }

    /** A word with one of his players (domain/players/talks.ts). */
    function talk(playerId: string, kind: TalkKind): TalkOutcome | null {
      settleDay()
      const w = world.value
      if (!w) return null
      const out = talkTo(w, playerId, kind)
      if (out) void logEvent("player_talk", { kind, mood: out.mood })
      if (out) {
        touch()
        autoSave()
      }
      return out
    }

    /** Work on something in the squad's training camp (domain/career/camp.ts). */
    function runCamp(focus: CampFocus) {
      settleDay()
      const w = world.value
      if (!w || !holdCamp(w, focus)) return
      void logEvent("camp_held", { focus, story: w.state.camp?.story?.kind })
      touch()
      autoSave()
    }

    /** Settle what came up in the camp. */
    function settleCamp(option: 0 | 1) {
      settleDay()
      const w = world.value
      const story = w ? answerCamp(w, option) : null
      if (!story) return
      void logEvent("camp_story", { kind: story.kind, option })
      touch()
      autoSave()
    }

    function askClub(playerId: string): AskOutcome {
      settleDay()
      const w = world.value
      if (!w) return { status: "blocked", why: "club" }
      const out = askForMinutes(w, playerId)
      void logEvent("club_ask_minutes", { status: out.status })
      if (out.status !== "blocked") {
        touch()
        autoSave()
      }
      return out
    }

    /** Put in (or withdraw) the federation's bid to host tournaments of a level. */
    function setBid(level: HostLevel, on: boolean) {
      settleDay()
      const c = world.value?.state.career
      if (!c) return
      const bids = new Set(c.bids ?? [])
      if (on) bids.add(level)
      else bids.delete(level)
      c.bids = [...bids]
      void logEvent("host_bid", { level, on })
      touch()
      autoSave()
    }

    function markRead(ids: number[]) {
      settleDay()
      if (!world.value) return
      for (const n of world.value.state.news) if (ids.includes(n.id)) n.read = true
      touch()
    }

    function close() {
      cancelAutoSave()
      dayLeft = null
      world.value = null
      slot.value = null
      mod.value = null
      setActiveNations(null)
      touch()
    }

    /**
     * Close the game and wait out any save still being written, so nothing of it can
     * land in its slot afterwards (an import over the open slot).
     */
    async function closeAndSettle() {
      close()
      await (queued ?? inFlight)?.catch(() => false)
    }

    return {
      world,
      tick,
      slot,
      busy,
      busyLabel,
      interrupt,
      mod,
      state,
      date,
      me,
      derive,
      touch,
      newGame,
      resignJob,
      load,
      resume,
      save,
      autoSave,
      saveOnLeave,
      assistantCallup,
      finishDraw,
      discard,
      applyEditorChanges,
      proceed,
      confirmCallup,
      setUserTeam,
      applyAdvice,
      finishUserMatch,
      takeJob,
      turnDown,
      seenOffer,
      seenHosting,
      agreeObjective,
      seenReview,
      seenSacked,
      seenUltimatum,
      seenIntake,
      sayToPress,
      closePress,
      hostInvitational,
      answerInvite,
      seenInvitation,
      toggleWatch,
      askClub,
      runCamp,
      settleCamp,
      talk,
      hire,
      release,
      approachPlayer,
      setBid,
      markRead,
      close,
      closeAndSettle,
    }
  },
  {
    // The world is saved by hand to its slot; the plugin must never touch it.
    persistedState: {
      persist: false,
    },
  }
)
