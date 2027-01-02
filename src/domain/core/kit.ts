export const KIT_PATTERNS = [
  "plain",
  "band",
  "thin",
  "sides",
  "hoops",
  "stripes",
  "sash",
  "cross",
  "check",
] as const

export type KitPattern = (typeof KIT_PATTERNS)[number]

/** A shirt designed by hand in the editor. Its main colour is the nation's own. */
export interface NationKit {
  pat: KitPattern
  trim: string
  /** The pattern's colour. */
  extra: string
}

const HEX = /^#[0-9a-fA-F]{6}$/

/** A shirt read from a mod or the save editor; nothing when it is not a whole one. */
export function tidyKit(raw: unknown): NationKit | undefined {
  const k = raw as Partial<NationKit> | null | undefined
  if (!k || !KIT_PATTERNS.includes(k.pat as KitPattern)) return undefined
  if (!HEX.test(String(k.trim)) || !HEX.test(String(k.extra))) return undefined
  return { pat: k.pat!, trim: k.trim!, extra: k.extra! }
}
