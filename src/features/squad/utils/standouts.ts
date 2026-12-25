import { addDays } from "@/domain/calendar/dates"
import type { Player } from "@/domain/core/types"
import type { World } from "@/domain/world/world"
import { compName } from "@/shared/i18n/text"

export interface Standout {
  player: Player
  comp: string
  apps: number
  goals: number
  best: boolean
  watched: boolean
}

/**
 * The user's youngsters who shone at a youth tournament in the last year (or are
 * shining at one now): the ones to think of calling up.
 */
export function youthStandouts(w: World): Standout[] {
  const me = w.state.career.nationId
  if (!me) return []
  const since = addDays(w.state.date, -365)
  const watch = new Set(w.state.career.watchlist ?? [])
  const out = new Map<string, Standout>()
  for (const y of w.state.youth?.tournaments ?? []) {
    if (y.status === "upcoming" || y.end < since) continue
    const rows: { id: string; apps: number; goals: number; best?: boolean }[] =
      y.status === "done"
        ? (y.stars ?? []).filter((s) => s.nation === me)
        : Object.entries(y.tally ?? {})
            .filter(([id]) => y.squads?.[me]?.includes(id))
            .map(([id, [apps, goals]]) => ({ id, apps, goals, best: false }))
            .sort((a, b) => b.goals - a.goals || b.apps - a.apps)
            .slice(0, 3)
    for (const r of rows) {
      const p = w.state.players[r.id]
      if (!p || p.nationId !== me || out.has(p.id)) continue
      out.set(p.id, {
        player: p,
        comp: compName(y, "short"),
        apps: r.apps,
        goals: r.goals,
        best: !!r.best,
        watched: watch.has(p.id),
      })
    }
  }
  return [...out.values()].sort((a, b) => b.goals - a.goals || b.player.ca - a.player.ca)
}
