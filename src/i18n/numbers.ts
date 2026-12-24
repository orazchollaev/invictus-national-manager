import { intlTag } from "./index"

const formatters = new Map<string, Intl.NumberFormat>()

/** "78,011", grouped the way the language being played writes it. */
export function formatNumber(n: number): string {
  const locale = intlTag()
  let f = formatters.get(locale)
  if (!f) formatters.set(locale, (f = new Intl.NumberFormat(locale)))
  return f.format(n)
}

/**
 * "+25", "-3", "0": a change, with the sign on the correct side in right-to-left
 * languages too. `max` decimals at most, `min` always.
 */
export function formatSigned(n: number, max = 1, min = 0): string {
  const locale = intlTag()
  const id = `${locale}|${max}|${min}`
  let f = formatters.get(id)
  if (!f)
    formatters.set(
      id,
      (f = new Intl.NumberFormat(locale, {
        signDisplay: "exceptZero",
        minimumFractionDigits: min,
        maximumFractionDigits: max,
      }))
    )
  return f.format(n)
}
