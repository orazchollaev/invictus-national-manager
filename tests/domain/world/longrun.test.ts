import { describe, expect, it } from "vitest"
import nations from "@/domain/static/nations.json"
import clubRows from "@/domain/static/clubs.json"
import playerRows from "@/domain/static/players.json"
import type { NationDef } from "@/domain/core/types"
import { clubsFromRows, createWorld, type ClubRow, type PlayerRow } from "@/domain/world/create"
import { ageOn } from "@/domain/players/ability"
import { squadStrength } from "@/domain/ai/squad"
import { youthBand } from "@/domain/world/eras"

// Twenty seasons headless: the pool must look like football in 2046 as much as 2026,
// while the world moves — golden generations come and go and academies rise and fall.
// Slow (~1.5 min); run with LONGRUN=1.
const env =
  (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env ?? {}

describe.runIf(env.LONGRUN)("twenty seasons", () => {
  it(
    "keeps pools and ages sound while nations rise and fall within reason",
    { timeout: 600000 },
    () => {
      const statics = {
        nations: nations as NationDef[],
        clubs: clubsFromRows(clubRows as ClubRow[]),
      }
      const w = createWorld(
        { seed: 11, start: "2026-09-01", managerName: "X", nationality: "TUR", nationId: "TUR" },
        statics,
        playerRows as unknown as Record<string, PlayerRow[]>
      )
      w.state.career.nationId = null
      const ids = [
        "ESP",
        "FRA",
        "BRA",
        "ARG",
        "ENG",
        "GER",
        "JPN",
        "MAR",
        "USA",
        "TUR",
        "NZL",
        "SMR",
        "IND",
        "FIJ",
      ]
      const start = new Map(ids.map((id) => [id, squadStrength(w.pool(id), w.state.date)]))
      for (let i = 0; i < Math.round(20 * 365.25); i++) w.nextDay()
      const lines: string[] = []
      const stats: { size: number; avgAge: number; drift: number; from: number }[] = []
      for (const id of ids) {
        const pool = w.pool(id)
        const s = squadStrength(pool, w.state.date)
        const avgAge = pool.reduce((a, p) => a + ageOn(p.born, w.state.date), 0) / pool.length
        lines.push(
          `${id} pool=${pool.length} age=${avgAge.toFixed(1)} xi ${start.get(id)!.toFixed(1)} -> ${s.toFixed(1)}`
        )
        stats.push({ size: pool.length, avgAge, drift: s - start.get(id)!, from: start.get(id)! })
      }
      console.log(w.state.date + "\n" + lines.join("\n"))
      const wc = Object.values(w.state.competitions)
        .filter((c) => c.defId === "wc")
        .map((c) => `${c.year}: ${c.outcome.winner}`)
      console.log(wc.join(", "))
      // Hosts chosen in-game, and whether their grounds were ready (works included).
      const hosted = Object.values(w.state.competitions)
        .filter((c) => (c.kind === "world-cup" || c.kind === "continental") && c.year >= 2033)
        .map((c) => ({
          id: c.id,
          hosts: c.hosts,
          ready: w.hostReadiness(c.hosts, c.kind === "world-cup" ? "world-cup" : "continental"),
        }))
      console.log(hosted.map((h) => `${h.id}: ${h.hosts.join("+")} ${h.ready}`).join("\n"))
      for (const h of hosted) expect(h.ready, h.id).toBeGreaterThanOrEqual(0.9)
      // Every edition of the new formats ran to the end.
      for (const c of Object.values(w.state.competitions))
        if (["unl", "euroq", "wcq-uefa"].includes(c.defId) && c.end < "2046-01-01")
          expect(c.status, c.id).toBe("done")
      for (const n of Object.values(w.state.nations))
        expect(n.projects?.length ?? 0, n.id).toBeLessThanOrEqual(12)
      for (const st of stats) {
        expect(st.size).toBeGreaterThan(65)
        expect(st.size).toBeLessThan(100)
        expect(st.avgAge).toBeGreaterThan(23)
        expect(st.avgAge).toBeLessThan(28.5)
        // Eras move a nation by a few points over twenty years, a golden generation by a
        // few more; nobody is transformed. Before eras the drift was noise within 7.
        expect(Math.abs(st.drift)).toBeLessThan(st.from < 60 ? 13 : 11)
      }
      // The world does move: academies drift within their band, and generations happen.
      const all = Object.values(w.state.nations).filter((n) => w.defs.has(n.id))
      const moved = all.filter((n) => Math.abs(n.youthLevel - w.def(n.id).youthLevel) >= 4)
      console.log(`academies moved ≥4: ${moved.length}/${all.length}`)
      expect(moved.length).toBeGreaterThan(all.length * 0.1)
      for (const n of all) {
        const [lo, hi] = youthBand(w.def(n.id))
        expect(n.youthLevel, n.id).toBeGreaterThanOrEqual(lo)
        expect(n.youthLevel, n.id).toBeLessThanOrEqual(hi)
      }
      const golden = all.filter((n) => n.generations?.some((g) => g.kind === "golden"))
      expect(golden.length).toBeGreaterThan(all.length * 0.3)
    }
  )
})
