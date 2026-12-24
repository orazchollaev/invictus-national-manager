import type { ChallengeDef } from "@/engine/career/challenges"
import { i18n } from "@/i18n"
import { compName, nationName } from "@/i18n/text"

/** What a challenge asks, in words: its own sentence, or the one for its kind of goal. */
export function challengeGoal(def: ChallengeDef, nationId: string): string {
  const { t, te } = i18n.global
  const own = `challenge.${def.id}.goal`
  return t(te(own, "en") ? own : `challenge.goals.${def.goal}`, {
    nation: nationName(nationId),
    years: def.years,
    count: def.count ?? 0,
    comp: def.comp ? compName(def.comp) : "",
  })
}
