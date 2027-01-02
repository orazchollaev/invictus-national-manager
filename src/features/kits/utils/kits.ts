import { contrast, distance, luminance, standOut } from "@/shared/lib/colors"
import { NATION_DEFS, nationDef } from "@/shared/lib/statics"
import type { KitPattern, NationKit } from "@/domain/core/kit"
import type { NationDef } from "@/domain/core/types"
import { KIT_TABLE } from "@/features/kits/utils/kitTable"

export interface Kit {
  base: string
  trim: string
  /** Name and number. */
  ink: string
  pat: KitPattern
  extra: string
}

/** The brand's own shirt, worn until there is a nation to manage. */
export const HOUSE_KIT: Kit = {
  base: "#0B5F55",
  trim: "#F2C45A",
  ink: "#FFFFFF",
  pat: "plain",
  extra: "#F2C45A",
}

/** A side not drawn yet has no colours. */
const BLANK_KIT: Kit = {
  base: "#9AA8B3",
  trim: "#DDE4E8",
  ink: "#16181B",
  pat: "plain",
  extra: "#DDE4E8",
}

const DARK = "#16181B"
const WHITE = "#FFFFFF"
const GOLD = "#F2C200"
const isWhite = (hex: string) => luminance(hex) > 0.8
const bundledColor = new Map(NATION_DEFS.map((n) => [n.id, n.color]))

/** A shirt made from one colour, for nations outside the table and mods' own. */
function fromColor(color: string): Kit {
  const ink = contrast(color, WHITE) >= 3 ? WHITE : DARK
  return { base: color, trim: ink, ink, pat: "sides", extra: ink }
}

/** A shirt from the editor: the number takes the trim's colour when it can be read. */
export function designedKit(base: string, { pat, trim, extra }: NationKit): Kit {
  // A number on a checked shirt lies on both colours, so the trim cannot carry it.
  const ink = [pat === "check" ? base : trim, WHITE, DARK].find((c) => contrast(c, base) >= 3)
  return { base, trim, ink: ink ?? DARK, pat, extra }
}

export function kitOf(id: string | null | undefined): Kit {
  const def = nationDef(id)
  return def ? kitFrom(def) : BLANK_KIT
}

/** What a nation plays in. A colour changed by a mod is a new shirt. */
export function kitFrom(def: NationDef): Kit {
  if (def.kit) return designedKit(def.color, def.kit)
  const row = KIT_TABLE[def.id]
  if (!row || def.color !== bundledColor.get(def.id)) return fromColor(def.color)
  const [base, trim, ink, pat, extra = trim] = row
  return { base, trim, ink, pat, extra }
}

/** The second shirt: white, or the trim colour when the first is white already. */
export function awayKit({ base, trim }: Kit): Kit {
  if (!isWhite(base)) {
    const ink = standOut(base, WHITE, 3)
    return { base: WHITE, trim: base, ink, pat: "sides", extra: base }
  }
  const dark = isWhite(trim) ? DARK : trim
  return { ...fromColor(dark), pat: "plain" }
}

/** What both sides wear against each other: the visitors change when the colours clash. */
export function duelKits(home: string, away: string): [Kit, Kit] {
  const h = kitOf(home)
  const a = kitOf(away)
  return [h, distance(h.base, a.base) < 190 ? awayKit(a) : a]
}

/** The goalkeeper's shirt: never near his team's. */
export function keeperKit({ base }: Kit): Kit {
  return luminance(base) < 0.05
    ? { base: GOLD, trim: DARK, ink: DARK, pat: "plain", extra: DARK }
    : { base: "#1F2A33", trim: GOLD, ink: WHITE, pat: "plain", extra: GOLD }
}

/** A kit as the custom properties the styles read (see variables.css). */
export function kitVars(k: Kit): Record<string, string> {
  const banded = k.pat === "band"
  return {
    "--kit": k.base,
    "--kit-trim": k.trim,
    "--kit-ink": k.ink,
    "--kit-extra": k.extra,
    "--plate": banded ? k.trim : "transparent",
    "--plate-ink": banded ? standOut(k.base, k.trim, 2.5) : k.ink,
  }
}

const SURFACE = { light: "#ffffff", dark: "#18242f" }

/**
 * Buttons and links in the shirt's colours, kept readable: a white shirt acts in its
 * trim on a light page, a dark one is lifted off a dark page.
 */
export function actVars(k: Kit, theme: "light" | "dark"): Record<string, string> {
  const on = SURFACE[theme]
  const from = contrast(k.base, on) < 1.5 && contrast(k.trim, on) >= 3 ? k.trim : k.base
  const act = standOut(from, on, 1.5)
  const ink = [from === k.base ? k.ink : k.base, WHITE, DARK].find((c) => contrast(c, act) >= 4)
  return {
    "--act": act,
    "--act-ink": ink ?? (luminance(act) > 0.18 ? DARK : WHITE),
    "--accent": standOut(from, on, 4.5),
  }
}
