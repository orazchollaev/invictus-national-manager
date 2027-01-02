import { beforeAll, describe, expect, it } from "vitest"
import clubRows from "@/domain/static/clubs.json"
import nations from "@/domain/static/nations.json"
import playerRows from "@/domain/static/players.json"
import { COMPETITION_DEFS } from "@/domain/competition/defs"
import { YOUTH_DEFS } from "@/domain/competition/youth/defs"
import type { NationDef } from "@/domain/core/types"
import { clubsFromRows, createWorld, type ClubRow, type PlayerRow } from "@/domain/world/create"
import { numText, type Msg, type Text } from "@/domain/core/text"
import { i18n, loadLocale, LOCALES, setLocale } from "@/shared/i18n"
import { formatDate, weekday } from "@/shared/i18n/dates"
import { formatNumber, formatSigned } from "@/shared/i18n/numbers"
import { nationName, resolveText } from "@/shared/i18n/text"
import enUi from "@/shared/i18n/locales/en/ui"
import enEngine from "@/shared/i18n/locales/en/engine"

type Tree = { [k: string]: string | Tree }

const flatten = (tree: Tree, prefix = ""): Record<string, string> =>
  Object.entries(tree).reduce<Record<string, string>>((out, [k, v]) => {
    if (typeof v === "string") out[prefix + k] = v
    else Object.assign(out, flatten(v, `${prefix}${k}.`))
    return out
  }, {})

const placeholders = (s: string) => [...new Set(s.match(/\{\w+\}/g) ?? [])].sort()

const messages = (code: string) => flatten(i18n.global.getLocaleMessage(code) as Tree)

// Only English ships in the startup chunk; every other language loads on demand.
beforeAll(() => Promise.all(LOCALES.map((l) => loadLocale(l.value))))

describe("locales", () => {
  const en = messages("en")

  it("keeps every screen and engine message when merging them", () => {
    // A section both define (talk, heritage, challenge) must keep the keys of both.
    const keys = [...Object.keys(flatten(enUi as Tree)), ...Object.keys(flatten(enEngine as Tree))]
    expect(keys.filter((k) => !(k in en))).toEqual([])
  })

  for (const { value: code } of LOCALES.filter((l) => l.value !== "en")) {
    it(`${code} translates every message, with the same placeholders`, () => {
      const other = messages(code)
      const missing = Object.keys(en).filter((k) => !(k in other))
      expect(missing).toEqual([])
      const extra = Object.keys(other).filter((k) => !(k in en))
      expect(extra).toEqual([])
      const drift = Object.keys(en).filter(
        (k) => JSON.stringify(placeholders(en[k])) !== JSON.stringify(placeholders(other[k]))
      )
      expect(drift).toEqual([])
    })
  }

  it("names every competition", () => {
    for (const { value: code } of LOCALES) {
      const m = messages(code)
      for (const d of [...COMPETITION_DEFS, ...YOUTH_DEFS])
        for (const form of ["name", "short", "plain"])
          expect(m[`comp.${d.id}.${form}`]).toBeTruthy()
    }
  })
})

describe("engine text in the world", () => {
  const world = createWorld(
    { seed: 21, start: "2026-09-01", managerName: "T", nationality: "KOR", nationId: "KOR" },
    { nations: nations as NationDef[], clubs: clubsFromRows(clubRows as ClubRow[]) },
    playerRows as unknown as Record<string, PlayerRow[]>
  )
  while (world.state.date < "2027-07-01") {
    const i = world.advance(60)
    if (world.settle(i)) continue
    if (i.kind === "callup") world.aiCallUp(i.nationId, i.squadFor)
    else if (i.kind === "match") {
      const f = world.state.fixtures[i.fixtureId]
      f.result = { h: 1, a: 1 }
    }
  }

  const texts: Text[] = []
  const collect = (t: Text | undefined) => t && texts.push(t)
  for (const n of world.state.news) {
    collect(n.title)
    collect(n.body)
  }
  for (const o of world.state.career.objectives) collect(o.text)
  for (const inst of Object.values(world.state.competitions)) {
    for (const s of inst.stages) {
      collect({ k: "@stage", p: { name: s.name } })
      for (const r of s.rounds ?? []) collect({ k: "@stage", p: { name: r.name } })
    }
    collect({ k: "@comp", p: { def: inst.defId, year: inst.year, form: "name" } })
  }
  for (const f of Object.values(world.state.fixtures)) collect(f.label)

  const looksLikeKey = (s: string) => /^[a-z@][\w-]*(\.[\w-]+)+$/.test(s)

  for (const { value: code } of LOCALES) {
    it(`${code} reads every news item, objective, name and label`, async () => {
      await setLocale(code)
      try {
        expect(texts.length).toBeGreaterThan(100)
        for (const t of texts) {
          const out = resolveText(t)
          expect(out, JSON.stringify(t)).not.toBe("")
          expect(looksLikeKey(out), `${code}: ${JSON.stringify(t as Msg)} → ${out}`).toBe(false)
        }
      } finally {
        await setLocale("en")
      }
    })
  }
})

describe("stage names", () => {
  it("are translated wherever the engine can name a stage", async () => {
    const world = createWorld(
      { seed: 5, start: "2026-09-01", managerName: "T", nationality: "TUR", nationId: "TUR" },
      { nations: nations as NationDef[], clubs: clubsFromRows(clubRows as ClubRow[]) },
      playerRows as unknown as Record<string, PlayerRow[]>
    )
    const names = new Set<string>()
    for (const inst of Object.values(world.state.competitions))
      for (const s of inst.stages) {
        names.add(s.name)
        for (const r of s.rounds ?? []) names.add(r.name)
      }
    // Every definition's stages, planned for a year it is run.
    const same = new Set(["Final", "Play-In"])
    await setLocale("pt")
    try {
      const missing = [...names].filter(
        (n) => !same.has(n) && resolveText({ k: "@stage", p: { name: n } }) === n
      )
      expect(missing).toEqual([])
    } finally {
      await setLocale("en")
    }
  })
})

describe("numbers in engine text", () => {
  it("are written the way the language being played writes them", async () => {
    try {
      await setLocale("tr")
      expect(resolveText(numText(60000))).toBe("60.000")
      expect(resolveText(numText(1.25, { digits: 1, signed: true }))).toBe("+1,3")
      await setLocale("en")
      expect(resolveText(numText(60000))).toBe("60,000")
      expect(resolveText(numText(-0.4, { digits: 1, signed: true }))).toBe("-0.4")
    } finally {
      await setLocale("en")
    }
  })
})

describe("Intl formatting", () => {
  const within = async (code: string, check: () => void) => {
    await setLocale(code)
    try {
      check()
    } finally {
      await setLocale("en")
    }
  }

  it("writes dates in the language being played, always in the Gregorian year", async () => {
    for (const { value: code } of LOCALES)
      await within(code, () => expect(formatDate("2026-09-01"), code).toContain("2026"))
    await within("in", () => expect(formatDate("2026-09-01")).toContain("सित"))
    await within("tr", () => expect(formatDate("2026-09-01")).toBe("1 Eyl 2026"))
  })

  it("names nations in Hindi, not Indonesian, and the British nations everywhere", async () => {
    await within("in", () => expect(nationName("GER")).toBe("जर्मनी"))
    await within("tr", () => {
      expect(nationName("ENG")).toBe("İngiltere")
      expect(nationName("NIR")).toBe("Kuzey İrlanda")
    })
    expect(nationName("ENG")).toBe("England")
  })

  it("has its own Uzbek names, which phones lack", async () => {
    await within("uz", () => {
      expect(formatDate("2026-09-01")).toBe("1 sen 2026")
      expect(weekday("2026-09-01")).toBe("seshanba")
      expect(nationName("JPN")).toBe("Yaponiya")
      expect(nationName("ENG")).toBe("Angliya")
    })
  })

  it("groups and signs numbers", async () => {
    await within("tr", () => expect(formatNumber(78011)).toBe("78.011"))
    // The mark keeps the sign in front of the digits in right-to-left text.
    await within("ar", () => expect(formatSigned(25)).toBe("\u200e+25"))
    expect([formatSigned(25), formatSigned(-3), formatSigned(0)]).toEqual(["+25", "-3", "0"])
    expect(formatSigned(1.5, 2, 2)).toBe("+1.50")
  })
})
