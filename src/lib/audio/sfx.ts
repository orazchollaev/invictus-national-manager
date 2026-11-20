/**
 * Sound effects: taps, switches, sheets, the referee's whistle, the crowd.
 * Every file in public/sfx is CC0 (sources in public/sfx/CREDITS.txt). Each is
 * fetched and decoded the first time it is needed, then played through one
 * WebAudio context so several can overlap without a stack of audio elements.
 */

export type Sfx =
  | "click"
  | "toggleOn"
  | "toggleOff"
  | "sheetOpen"
  | "sheetClose"
  | "dialog"
  | "notify"
  | "error"
  | "dropdownOpen"
  | "select"
  | "whistle"
  | "whistleLong"
  | "whistleDouble"
  | "whistleEnd"
  | "goal"
  | "goalAgainst"
  | "ooh"
  | "woodwork"
  | "red"
  | "win"
  | "draw"
  | "loss"
  | "drawRoll"
  | "drawReveal"
  | "success"

/** How loud each one plays: taps sit well under the stadium. */
const VOLUME: Record<Sfx, number> = {
  click: 0.25,
  toggleOn: 0.35,
  toggleOff: 0.35,
  sheetOpen: 0.25,
  sheetClose: 0.2,
  dialog: 0.35,
  notify: 0.35,
  error: 0.35,
  dropdownOpen: 0.3,
  select: 0.3,
  whistle: 0.45,
  whistleLong: 0.5,
  whistleDouble: 0.5,
  whistleEnd: 0.55,
  goal: 0.7,
  goalAgainst: 0.5,
  ooh: 0.55,
  woodwork: 0.55,
  red: 0.55,
  win: 0.6,
  draw: 0.5,
  loss: 0.5,
  drawRoll: 0.45,
  drawReveal: 0.5,
  success: 0.55,
}

/** Played only from a tap, so they are fetched up front on the first one. */
const UI: Sfx[] = [
  "click",
  "toggleOn",
  "toggleOff",
  "sheetOpen",
  "sheetClose",
  "dialog",
  "dropdownOpen",
  "select",
]

const CROWD_VOLUME = 0.22
/** Below this gap the same sound is not repeated: a fast match can stack several in a tick. */
const MIN_GAP_MS = 60

let ctx: AudioContext | null = null
let master: GainNode | null = null
let enabled = true
const buffers = new Map<string, Promise<AudioBuffer | null>>()
const lastPlayed = new Map<Sfx, number>()

/** toggleOn → sfx/toggle-on.mp3 */
const fileOf = (name: string) => `sfx/${name.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase())}.mp3`

function audio(): AudioContext | null {
  if (!enabled) return null
  if (!ctx) {
    try {
      ctx = new AudioContext()
    } catch {
      enabled = false
      return null
    }
    master = ctx.createGain()
    master.connect(ctx.destination)
  }
  if (ctx.state === "suspended") void ctx.resume().catch(() => undefined)
  return ctx
}

function buffer(c: AudioContext, name: string): Promise<AudioBuffer | null> {
  let b = buffers.get(name)
  if (!b) {
    b = fetch(fileOf(name))
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(r.statusText))))
      .then((data) => c.decodeAudioData(data))
      .catch(() => {
        // Not cached, so the next play tries again.
        buffers.delete(name)
        return null
      })
    buffers.set(name, b)
  }
  return b
}

export function setSfxEnabled(on: boolean) {
  enabled = on
  if (!on) stopCrowd()
}

/** Paused with the app, so nothing plays on in the background. */
export function setSfxHidden(hidden: boolean) {
  if (!ctx) return
  if (hidden) void ctx.suspend().catch(() => undefined)
  else if (enabled) void ctx.resume().catch(() => undefined)
}

export function playSfx(name: Sfx) {
  const c = audio()
  if (!c || !master) return
  const now = performance.now()
  if (now - (lastPlayed.get(name) ?? 0) < MIN_GAP_MS) return
  lastPlayed.set(name, now)
  const out = master
  void buffer(c, name).then((b) => {
    if (!b || !enabled) return
    const src = c.createBufferSource()
    src.buffer = b
    const g = c.createGain()
    g.gain.value = VOLUME[name]
    src.connect(g).connect(out)
    src.start()
  })
}

let crowdSrc: AudioBufferSourceNode | null = null
let crowdGain: GainNode | null = null
/** Bumped by stopCrowd, so a crowd still loading when the match ends never starts. */
let crowdRun = 0

/** The murmur of a full stadium under a live match, looped. */
export function startCrowd() {
  const c = audio()
  if (!c || !master || crowdSrc) return
  const run = ++crowdRun
  const out = master
  void buffer(c, "crowd").then((b) => {
    if (!b || !enabled || run !== crowdRun || crowdSrc) return
    const src = c.createBufferSource()
    src.buffer = b
    src.loop = true
    const g = c.createGain()
    g.gain.setValueAtTime(0.0001, c.currentTime)
    g.gain.exponentialRampToValueAtTime(CROWD_VOLUME, c.currentTime + 1.5)
    src.connect(g).connect(out)
    src.start()
    crowdSrc = src
    crowdGain = g
  })
}

export function stopCrowd() {
  crowdRun++
  if (!ctx || !crowdSrc || !crowdGain) return
  const t = ctx.currentTime
  crowdGain.gain.cancelScheduledValues(t)
  crowdGain.gain.setValueAtTime(crowdGain.gain.value, t)
  crowdGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.6)
  crowdSrc.stop(t + 0.7)
  crowdSrc = null
  crowdGain = null
}

function clickTarget(target: EventTarget | null): Element | null {
  if (!(target instanceof Element)) return null
  const el = target.closest(
    'button, a[href], [role="button"], [role="tab"], [role="switch"], [role="menuitem"], [role="option"], [role="radio"], summary'
  )
  if (!el || el.matches(":disabled, [aria-disabled='true']")) return null
  return el
}

/**
 * One listener for every tap in the app: switches flip with their own sound,
 * anything else pressable clicks. Capture phase, so it reads a switch's state
 * before the switch changes it.
 */
export function installUiSounds() {
  const warm = () => {
    const c = audio()
    if (c) for (const name of UI) void buffer(c, name)
  }
  document.addEventListener("pointerdown", warm, { once: true, capture: true, passive: true })
  document.addEventListener(
    "click",
    (e) => {
      const el = clickTarget(e.target)
      if (!el) return
      if (el.getAttribute("role") === "switch")
        playSfx(el.getAttribute("aria-checked") === "true" ? "toggleOff" : "toggleOn")
      else playSfx("click")
    },
    { capture: true, passive: true }
  )
}
