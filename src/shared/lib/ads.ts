import { Capacitor } from "@capacitor/core"
import { AD_CONFIG_DEFAULTS, fullscreenAllowed, parseAdConfig, type AdConfig } from "./adPolicy"

export type RewardedResult = "rewarded" | "dismissed" | "failed"

/**
 * What an ad network has to do for the app. The app talks only to this, so
 * AdMob (or anything else) is one file that implements it and is handed to
 * setAdProvider. Each call loads one ad, shows it and drops it: nothing is
 * held between triggers. `onReady` is called once the ad is loaded and about
 * to show, so the shared clock starts only for an ad that really appears.
 */
export interface AdProvider {
  interstitial(unitId: string, onReady: () => void): Promise<boolean>
  rewarded(unitId: string, onReady: () => void): Promise<RewardedResult>
  appOpen(unitId: string, onReady: () => void): Promise<boolean>
}

/** No ad network yet: every request quietly comes back unfilled. */
const noopProvider: AdProvider = {
  interstitial: async () => false,
  rewarded: async () => "failed",
  appOpen: async () => false,
}

let loadProvider: (() => Promise<AdProvider>) | null = null
let provider: Promise<AdProvider> | null = null

/**
 * Registers the ad network. The loader runs on the first ad that is actually
 * due, never at launch, so the SDK costs nothing until it is needed.
 */
export function setAdProvider(loader: () => Promise<AdProvider>) {
  loadProvider = loader
  provider = null
}

function getProvider(): Promise<AdProvider> {
  provider ??= (loadProvider ? loadProvider() : Promise.resolve(noopProvider)).catch(
    () => noopProvider
  )
  return provider
}

/** Whether a placement can serve at all: a native build, a network, and a unit id. */
export function adsAvailable(unitId: string): boolean {
  return Capacitor.isNativePlatform() && loadProvider !== null && unitId !== ""
}

// ── Config ──

/** The live ad numbers: the shipped defaults, replaced in place by applyAdConfig. */
export const adConfig: AdConfig = { ...AD_CONFIG_DEFAULTS }

/** Overrides the ad numbers from a remote source's string values. */
export function applyAdConfig(values: Record<string, string>) {
  Object.assign(adConfig, parseAdConfig(values))
}

// ── Shared full-screen clock ──
// Interstitials and app-open ads come from different places in the app; one
// timestamp keeps any two of them from landing back to back.

const LAST_FULLSCREEN_KEY = "ntm:ad-last-fullscreen"
const FIRST_LAUNCH_KEY = "ntm:first-launch"
const LAUNCH_COUNT_KEY = "ntm:launches"

function readNumber(key: string): number {
  try {
    return Number(localStorage.getItem(key)) || 0
  } catch {
    return 0
  }
}

function writeNumber(key: string, value: number): boolean {
  try {
    localStorage.setItem(key, String(value))
    return true
  } catch {
    return false
  }
}

/** This launch's number, counted by initAdClock. */
export let launchCount = 0
let fullscreenBusy = false

/**
 * Stamps the first launch (the grace period runs from it) and counts this
 * launch. Call once at startup.
 */
export function initAdClock() {
  if (!readNumber(FIRST_LAUNCH_KEY)) writeNumber(FIRST_LAUNCH_KEY, Date.now())
  launchCount = readNumber(LAUNCH_COUNT_KEY) + 1
  writeNumber(LAUNCH_COUNT_KEY, launchCount)
}

/** Whether a full-screen ad the user did not ask for may show right now. */
export function canShowFullscreen(): boolean {
  if (!Capacitor.isNativePlatform() || fullscreenBusy) return false
  return fullscreenAllowed(
    Date.now(),
    readNumber(LAST_FULLSCREEN_KEY),
    readNumber(FIRST_LAUNCH_KEY),
    adConfig
  )
}

function markFullscreenShown() {
  writeNumber(LAST_FULLSCREEN_KEY, Date.now())
}

/** Shows one interstitial if the placement is live and the clock allows it. Resolves whether it showed. */
export async function showInterstitialAd(unitId: string): Promise<boolean> {
  if (!adsAvailable(unitId) || !canShowFullscreen()) return false
  fullscreenBusy = true
  try {
    return await (await getProvider()).interstitial(unitId, markFullscreenShown)
  } catch {
    return false
  } finally {
    fullscreenBusy = false
  }
}

/**
 * Shows an app-open ad if the placement is live and the clock allows it. The
 * caller owns its own interval on top of the shared clock.
 */
export async function showAppOpenAd(unitId: string): Promise<boolean> {
  if (!adsAvailable(unitId) || !canShowFullscreen()) return false
  fullscreenBusy = true
  try {
    return await (await getProvider()).appOpen(unitId, markFullscreenShown)
  } catch {
    return false
  } finally {
    fullscreenBusy = false
  }
}

/**
 * Shows a rewarded ad the user asked for. Not held to the shared clock (it is
 * opt-in), but it restarts it, so no interstitial follows straight after.
 */
export async function showRewardedAd(unitId: string): Promise<RewardedResult> {
  if (!adsAvailable(unitId) || fullscreenBusy) return "failed"
  fullscreenBusy = true
  try {
    return await (await getProvider()).rewarded(unitId, markFullscreenShown)
  } catch {
    return "failed"
  } finally {
    fullscreenBusy = false
  }
}

// ── Counters ──

/** Counts one occurrence under `key`. Returns the new count, or 0 when storage is unavailable. */
export function bumpCount(key: string): number {
  const count = readNumber(key) + 1
  return writeNumber(key, count) ? count : 0
}

export function resetCount(key: string) {
  writeNumber(key, 0)
}
