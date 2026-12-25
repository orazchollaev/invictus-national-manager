/**
 * The background music: one audio element working through the tracks in
 * public/music in turn (all CC0, sources in public/music/CREDITS.txt). Quieter
 * during a live match, so the crowd and the whistle come through, and silent
 * while the app is in the background.
 */

const TRACKS = ["music/fever-stadium.mp3", "music/great-mission.mp3", "music/flags.mp3"]

const VOLUME = 0.3
const DUCKED = 0.08

let el: HTMLAudioElement | null = null
let index = Math.floor(Math.random() * TRACKS.length)
let wanted = false
let ducked = false
let hidden = false
let gestureRetry: (() => void) | null = null

function element(): HTMLAudioElement {
  if (!el) {
    el = new Audio()
    el.preload = "auto"
    el.src = TRACKS[index]
    el.addEventListener("ended", () => {
      index = (index + 1) % TRACKS.length
      el!.src = TRACKS[index]
      attempt()
    })
    // A track that will not load is skipped rather than stopping the music.
    el.addEventListener("error", () => {
      index = (index + 1) % TRACKS.length
      if (wanted) setTimeout(() => ((el!.src = TRACKS[index]), attempt()), 1000)
    })
  }
  return el
}

/** The WebView refuses sound before the first touch; try again on it. */
function retryOnGesture() {
  if (gestureRetry) return
  const handler = () => {
    gestureRetry?.()
    gestureRetry = null
    attempt()
  }
  document.addEventListener("pointerdown", handler, { once: true })
  document.addEventListener("keydown", handler, { once: true })
  gestureRetry = () => {
    document.removeEventListener("pointerdown", handler)
    document.removeEventListener("keydown", handler)
  }
}

function attempt() {
  if (!wanted || hidden) return
  const audio = element()
  audio.volume = ducked ? DUCKED : VOLUME
  audio.play().catch(retryOnGesture)
}

export function setMusicEnabled(on: boolean) {
  wanted = on
  if (on) attempt()
  else {
    gestureRetry?.()
    gestureRetry = null
    el?.pause()
  }
}

export function setMusicDucked(on: boolean) {
  ducked = on
  if (el) el.volume = on ? DUCKED : VOLUME
}

export function setMusicHidden(on: boolean) {
  hidden = on
  if (on) el?.pause()
  else attempt()
}
