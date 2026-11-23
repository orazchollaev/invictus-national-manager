import type { YouthMatch, YouthTournament } from "@/engine/competition/youth/types"
import { youthWinner } from "@/engine/competition/youth/sim"

export interface YouthProgress {
  /** The stage the team is in, or went out in ("Group stage", "Quarter-finals"…). */
  stage: string
  out: boolean
  champion: boolean
}

/** Where a team stands in a youth tournament it was drawn into. */
export function youthProgress(t: YouthTournament, team: string): YouthProgress {
  if (t.winner === team) return { stage: "Final", out: false, champion: true }
  for (let i = t.rounds.length - 1; i >= 0; i--) {
    const m = t.rounds[i].matches.find((x) => x.h === team || x.a === team)
    if (!m) continue
    const w = youthWinner(m)
    return { stage: t.rounds[i].name, out: !!w && w !== team, champion: false }
  }
  const drawnKo = !!t.rounds[0]?.matches.length
  return { stage: "Group stage", out: drawnKo || t.status === "done", champion: false }
}

/** Goals of one side, a scorer once with a count when he scored more than once. */
export function scorerList(ids: string[] | undefined, name: (id: string) => string): string {
  const counts = new Map<string, number>()
  for (const id of ids ?? []) counts.set(id, (counts.get(id) ?? 0) + 1)
  return [...counts].map(([id, n]) => (n > 1 ? `${name(id)} (${n})` : name(id))).join(", ")
}

/** The players with most goals so far, then most games: [id, apps, goals]. */
export function youthScorers(t: YouthTournament, limit = 5): [string, number, number][] {
  return Object.entries(t.tally ?? {})
    .filter(([, [, g]]) => g > 0)
    .map(([id, [a, g]]): [string, number, number] => [id, a, g])
    .sort((a, b) => b[2] - a[2] || a[1] - b[1])
    .slice(0, limit)
}

/** A match's score as shown: "2–1", with the shootout when there was one. */
export function youthScore(m: YouthMatch): string {
  if (!m.r) return ""
  return `${m.r[0]}–${m.r[1]}`
}
