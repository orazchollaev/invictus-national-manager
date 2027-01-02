import type { ISODate } from "@/domain/core/types"
import { intlTag, ownIntl } from "./setup"

/** Building a formatter costs far more than using one, so each language keeps its own. */
const formatters = new Map<string, Intl.DateTimeFormat>()

/** Dates are ISO strings; they are shown in the language being played, in UTC so no day shifts. */
function format(date: Date, key: string, options: Intl.DateTimeFormatOptions): string {
  const own = ownIntl()?.dates
  const locale = own ? "en-GB" : intlTag()
  const id = `${locale}|${key}`
  let f = formatters.get(id)
  if (!f) formatters.set(id, (f = new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" })))
  const text = f.format(date)
  // Some engines write "Sept".
  return own ? text.replace(/[A-Z][a-z]+/, (w) => own[w] ?? own[w.slice(0, 3)] ?? w) : text
}

const at = (d: ISODate) => {
  const [y, m, day] = d.split("-").map(Number)
  return new Date(Date.UTC(y, m - 1, day))
}

/** "1 Sep 2026" */
export function formatDate(d: ISODate): string {
  return format(at(d), "date", { day: "numeric", month: "short", year: "numeric" })
}

/** "1 Sep" */
export function formatShort(d: ISODate): string {
  return format(at(d), "short", { day: "numeric", month: "short" })
}

/** "Sep", from a month number (1–12). */
export function monthName(m: number): string {
  return format(new Date(Date.UTC(2026, m - 1, 1)), "month", { month: "short" })
}

/** "Monday" */
export function weekday(d: ISODate): string {
  return format(at(d), "weekday", { weekday: "long" })
}
