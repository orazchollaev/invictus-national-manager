/** Colour maths on #rrggbb strings: what can be read on what. */

const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))

/** Relative luminance, 0 black to 1 white (WCAG). */
export function luminance(hex: string): number {
  const [r, g, b] = channels(hex).map((c) => {
    const v = c / 255
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** Contrast ratio, 1 to 21 (WCAG). */
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

/** `share` of b mixed into a. */
export function mix(a: string, b: string, share: number): string {
  const to = channels(b)
  return `#${channels(a)
    .map((c, i) =>
      Math.round(c + (to[i] - c) * share)
        .toString(16)
        .padStart(2, "0")
    )
    .join("")}`
}

/** How far apart two colours look, 0 to 765: under ~190 two teams mix up on a pitch. */
export function distance(a: string, b: string): number {
  const y = channels(b)
  return channels(a).reduce((s, c, i) => s + Math.abs(c - y[i]), 0)
}

/** The colour itself, or the nearest step of it that stands out enough on `on`. */
export function standOut(color: string, on: string, ratio: number): string {
  const towards = luminance(on) > 0.18 ? "#000000" : "#ffffff"
  for (let share = 0; share < 1; share += 0.08) {
    const c = mix(color, towards, share)
    if (contrast(c, on) >= ratio) return c
  }
  return towards
}
