/**
 * A manager's legacy: what is left of every career once its save is gone. Each career is
 * cut down to a short record — the nations led, the trophies, the achievements, the
 * challenge — and the records of all careers add up to one cabinet, one level and the
 * stars that open harder challenges.
 *
 * A record is only ever added to: loading an older copy of a save never takes a trophy
 * back. A career on a mod, or one changed in the save editor, is kept in the cabinet but
 * earns no points and no stars.
 */
import { COMPETITION_DEFS } from "../competition/defs"
import type { Text } from "../core/text"
import type { World } from "../world/world"
import { challengeDef, type ChallengeState } from "./challenges"

export interface LegacyJob {
  nationId: string
  from: string
  played: number
  won: number
  trophies: Text[]
}

export interface LegacyRecord {
  id: string
  manager: string
  /** The game date it was last seen at. */
  date: string
  jobs: LegacyJob[]
  /** Achievements earned, by id. */
  feats: string[]
  challenge?: Pick<ChallengeState, "id" | "nationId" | "status">
  /** On a mod or edited: shown, but worth nothing. */
  unranked?: boolean
}

export const LEGACY_POINTS = {
  "world-cup": 100,
  continental: 50,
  /** Any other trophy. */
  trophy: 20,
  star: 15,
  feat: 2,
  /** Each different nation led in a match. */
  nation: 5,
} as const

/** Points each level starts at, lowest first. */
export const LEGACY_LEVELS = [0, 50, 150, 350, 700, 1200] as const

/** The career as the legacy keeps it, or null while there is nothing to remember. */
export function recordOf(world: World, modded = false): LegacyRecord | null {
  const { career, seed, date } = world.state
  const jobs = career.history
    .filter((h) => h.played > 0)
    .map((h) => ({
      nationId: h.nationId,
      from: h.from,
      played: h.played,
      won: h.won,
      trophies: [...h.trophies],
    }))
  if (!jobs.length) return null
  const ch = career.challenge
  return {
    id: String(seed),
    manager: career.managerName,
    date,
    jobs,
    feats: (career.milestones ?? []).map((m) => m.id),
    ...(ch ? { challenge: { id: ch.id, nationId: ch.nationId, status: ch.status } } : {}),
    ...(modded || career.edited ? { unranked: true } : {}),
  }
}

const textKey = (t: Text) => JSON.stringify(t)

/** Two looks at the same career, put together: nothing earned in either is lost. */
export function mergeRecords(old: LegacyRecord, now: LegacyRecord): LegacyRecord {
  const jobs = new Map<string, LegacyJob>()
  for (const j of [...old.jobs, ...now.jobs]) {
    const key = `${j.nationId}|${j.from}`
    const had = jobs.get(key)
    if (!had) {
      jobs.set(key, { ...j, trophies: [...j.trophies] })
      continue
    }
    const more = j.played >= had.played ? j : had
    const known = new Set(had.trophies.map(textKey))
    jobs.set(key, {
      ...more,
      trophies: [...had.trophies, ...j.trophies.filter((t) => !known.has(textKey(t)))],
    })
  }
  const challenge = old.challenge?.status === "won" ? old.challenge : now.challenge
  return {
    ...now,
    date: now.date > old.date ? now.date : old.date,
    jobs: [...jobs.values()].sort((a, b) => a.from.localeCompare(b.from)),
    feats: [...new Set([...old.feats, ...now.feats])],
    ...(challenge ? { challenge } : {}),
    // Once edited, always edited.
    ...(old.unranked || now.unranked ? { unranked: true } : {}),
  }
}

export interface LegacyTrophy {
  text: Text
  nationId: string
  /** How big it is, for its points and its look. */
  kind: "world-cup" | "continental" | "trophy"
  manager: string
}

export interface LegacySummary {
  points: number
  /** 0-based place in LEGACY_LEVELS. */
  level: number
  /** Points the next level starts at, or null at the top. */
  next: number | null
  stars: number
  /** Challenges won, by id. */
  won: Set<string>
  trophies: LegacyTrophy[]
  /** Every nation led in a match, and whether a trophy was won with it. */
  nations: Map<string, "led" | "gold">
}

function trophyKind(t: Text): LegacyTrophy["kind"] {
  const id = typeof t === "object" && t.k === "@comp" ? String(t.p?.def ?? "") : ""
  const kind = COMPETITION_DEFS.find((d) => d.id === id)?.kind
  return kind === "world-cup" || kind === "continental" ? kind : "trophy"
}

/** All careers together. */
export function summarise(records: readonly LegacyRecord[]): LegacySummary {
  const trophies: LegacyTrophy[] = []
  const nations = new Map<string, "led" | "gold">()
  const won = new Set<string>()
  const feats = new Set<string>()
  const ranked = new Set<string>()
  let points = 0
  for (const r of records) {
    if (!r.unranked) {
      for (const id of r.feats) feats.add(id)
      if (r.challenge?.status === "won" && challengeDef(r.challenge.id)) won.add(r.challenge.id)
    }
    for (const j of r.jobs) {
      if (!r.unranked) ranked.add(j.nationId)
      if (j.trophies.length) nations.set(j.nationId, "gold")
      else if (!nations.has(j.nationId)) nations.set(j.nationId, "led")
      for (const text of j.trophies) {
        const kind = trophyKind(text)
        trophies.push({ text, kind, nationId: j.nationId, manager: r.manager })
        if (!r.unranked) points += LEGACY_POINTS[kind]
      }
    }
  }
  const stars = [...won].reduce((a, id) => a + (challengeDef(id)?.stars ?? 0), 0)
  points +=
    stars * LEGACY_POINTS.star +
    feats.size * LEGACY_POINTS.feat +
    ranked.size * LEGACY_POINTS.nation
  const level = LEGACY_LEVELS.filter((from) => points >= from).length - 1
  const size = { "world-cup": 0, continental: 1, trophy: 2 }
  trophies.sort((a, b) => size[a.kind] - size[b.kind])
  return {
    points,
    level,
    next: LEGACY_LEVELS[level + 1] ?? null,
    stars,
    won,
    trophies,
    nations,
  }
}
