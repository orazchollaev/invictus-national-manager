import { describe, expect, it } from "vitest"
import nations from "@/domain/static/nations.json"
import clubRows from "@/domain/static/clubs.json"
import playerRows from "@/domain/static/players.json"
import type { NationDef } from "@/domain/core/types"
import { clubsFromRows, createWorld, type ClubRow, type PlayerRow } from "@/domain/world/create"
import { competitionDef } from "@/domain/competition/defs"
import { asianCupLag } from "@/domain/competition/defs/continents"
import { awardedHosts } from "@/domain/static/start"
import { groupView } from "@/features/competitions/utils/groupView"

/**
 * The coloured markers on a table promise where a position leads. This plays four
 * years and checks every finished competition kept those promises.
 */
describe("table zones match what actually happens", () => {
  it("for every group of every finished competition", { timeout: 300000 }, () => {
    const w = createWorld(
      { seed: 17, start: "2026-09-01", managerName: "Z", nationality: "TUR", nationId: "TUR" },
      { nations: nations as NationDef[], clubs: clubsFromRows(clubRows as ClubRow[]) },
      playerRows as unknown as Record<string, PlayerRow[]>
    )
    w.state.career.nationId = null
    while (w.state.date < "2030-08-01") w.nextDay()

    const ctx = w.ctx()
    const problems: string[] = []
    let checked = 0

    for (const inst of Object.values(w.state.competitions)) {
      if (inst.status !== "done") continue
      const groupStages = inst.stages.filter((s) => s.kind === "groups" && s.groups?.length)

      const knockout = new Set(
        inst.stages
          .filter((s) => s.kind === "knockout" && s.key !== "playoffs")
          .flatMap((s) => s.rounds?.[0]?.ties.flatMap((t) => [t.home, t.away]) ?? [])
          .filter((t): t is string => !!t)
      )
      const qualified = new Set([
        ...(inst.outcome.qualified ?? []),
        ...(inst.outcome.interconf ?? []),
      ])
      // Hosts playing their own finals' qualifying (AFCON, the Asian Cup's).
      const finalsId = competitionDef(inst.defId, w.state).finals?.(inst.year)
      const hosts = new Set([
        ...inst.hosts,
        ...(finalsId
          ? (w.state.competitions[finalsId]?.hosts ?? awardedHosts(w.state)[finalsId] ?? [])
          : []),
      ])
      // Teams can also reach play-offs through the Nations League (UEFA), from any position.
      const playoffRoute = new Set(
        inst.stages
          .filter((st) => st.key === "playoff" || st.key === "playin")
          .flatMap((st) => st.rounds?.[0]?.ties ?? [])
          .flatMap((t) => [t.home, t.away])
      )
      const tierOf = (t: string) =>
        Object.entries(inst.outcome.tiers ?? {}).find(([, list]) => list.includes(t))?.[0]
      /** Everyone in the stages after `key`. */
      const after = (key: string) =>
        new Set(
          inst.stages
            .slice(inst.stages.findIndex((s) => s.key === key) + 1)
            .flatMap((s) => [
              ...(s.groups ?? []).flatMap((g) => g.teams),
              ...(s.rounds?.[0]?.ties ?? []).flatMap((t) => [t.home, t.away]),
            ])
        )
      const asianCupQ = w.state.competitions[`asian-cupq-${inst.year + asianCupLag(w.state)}`]
      const inAsianCupQ = new Set(
        asianCupQ?.stages.flatMap((s) => [
          ...(s.groups ?? []).flatMap((g) => g.teams),
          ...(s.rounds?.[0]?.ties ?? []).flatMap((t) => [t.home, t.away]),
        ]) ?? []
      )

      for (const groupStage of groupStages) {
        const next = after(groupStage.key)
        // Only the last group stage decides places; earlier ones lead on. Europe's two
        // leagues are played side by side and both decide places.
        const final = groupStage === groupStages.at(-1) || ["l1", "l2"].includes(groupStage.key)
        for (const g of groupStage.groups!) {
          const { rows, zones, outlook } = groupView(inst, groupStage, g, ctx)
          rows.forEach((r, pos) => {
            const zone = zones[pos]
            const where = `${inst.id} ${groupStage.key} ${g.name} #${pos + 1} ${r.team} (${zone ?? "none"})`
            checked++
            if (inst.kind === "nations-league") {
              const letter = g.name.replace(/\d+$/, "")
              const now = tierOf(r.team)
              if (zone?.startsWith("up") && !(now && now < letter))
                problems.push(`${where}: not promoted (${now})`)
              if (zone?.startsWith("down") && !(now && now > letter))
                problems.push(`${where}: not relegated (${now})`)
              if (zone === "qf" && !knockout.has(r.team))
                problems.push(`${where}: not in the quarter-finals`)
              if (zone === null && now !== letter) problems.push(`${where}: moved to ${now}`)
            } else if (inst.kind === "qualifier") {
              if (outlook[pos] === "eliminated" && (next.has(r.team) || qualified.has(r.team)))
                problems.push(`${where}: marked out but went on`)
              if (hosts.has(r.team)) return
              if (
                outlook[pos] === "qualified" &&
                !next.has(r.team) &&
                !qualified.has(r.team) &&
                final
              )
                problems.push(`${where}: marked through but did not`)
              if ((zone === "wc-ac" || zone === "next") && !next.has(r.team))
                problems.push(`${where}: did not go on`)
              // The next Asian Cup's hosts have their place already.
              const asianHosts = asianCupQ
                ? w.state.competitions[`asian-cup-${asianCupQ.year}`].hosts
                : []
              if (
                zone === "acq" &&
                asianCupQ &&
                !inAsianCupQ.has(r.team) &&
                !asianHosts.includes(r.team)
              )
                problems.push(`${where}: not in Asian Cup qualifying`)
              if (!final) return
              if (zone === "through" && !qualified.has(r.team))
                problems.push(`${where}: did not qualify`)
              if (zone === null && qualified.has(r.team) && !playoffRoute.has(r.team))
                problems.push(`${where}: qualified without a marker`)
              // A direct place read as a play-off one (a host above shifts the places down).
              const direct = inst.outcome.qualified?.includes(r.team)
              if (zone === "playoff" && direct && !playoffRoute.has(r.team))
                problems.push(`${where}: qualified directly but marked for the play-offs`)
            } else if (knockout.size) {
              if (zone === "advance" && !knockout.has(r.team))
                problems.push(`${where}: did not reach the knockout stage`)
              if (zone === null && knockout.has(r.team))
                problems.push(`${where}: reached the knockout stage unmarked`)
            }
          })
        }
      }
    }
    expect(checked).toBeGreaterThan(500)
    expect(problems).toEqual([])
  })
})
