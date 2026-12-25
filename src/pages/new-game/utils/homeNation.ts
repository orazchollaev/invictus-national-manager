/**
 * Where the player probably comes from, from the device's language settings, to
 * open the New Game form on his own nationality instead of always on Turkey.
 *
 * A language tag's region is the best clue ("es-MX" is Mexico, not Spain);
 * without one, a language's main footballing nation stands in for it.
 */

/** Nations by the language alone, for tags without a region ("fr", "ja"). */
const BY_LANGUAGE: Record<string, string> = {
  en: "ENG",
  tr: "TUR",
  de: "GER",
  es: "ESP",
  fr: "FRA",
  it: "ITA",
  nl: "NED",
  pl: "POL",
  pt: "POR",
  ru: "RUS",
  uz: "UZB",
  ar: "KSA",
  fa: "IRN",
  id: "IDN",
  hi: "IND",
  // This app's own code for Hindi (see shared/i18n/locales/in), passed in last.
  in: "IND",
  ja: "JPN",
  ko: "KOR",
  th: "THA",
  vi: "VIE",
}

/** Regions whose flag code is not the plain ISO one. */
const REGION_FLAG: Record<string, string> = { gb: "gb-eng" }

export function homeNation(
  tags: readonly string[],
  nations: readonly { id: string; flag: string }[]
): string | null {
  const byFlag = new Map(nations.map((n) => [n.flag.toLowerCase(), n.id]))
  const known = new Set(nations.map((n) => n.id))
  for (const tag of tags) {
    const [lang, ...rest] = tag.toLowerCase().split(/[-_]/)
    const region = rest.find((part) => /^[a-z]{2}$/.test(part))
    if (region) {
      const id = byFlag.get(REGION_FLAG[region] ?? region)
      if (id) return id
    }
    const byLang = BY_LANGUAGE[lang]
    if (byLang && known.has(byLang)) return byLang
  }
  return null
}
