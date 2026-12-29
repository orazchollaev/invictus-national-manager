/**
 * Which tournament calendar a career runs on. Formats, dates and hosts announced after a
 * career began never reach it: a save keeps the calendar it was created with, and only new
 * careers get the latest. Revision 1 (saves without the field) is what was known on the
 * start date; 2 is what had been announced by December 2026.
 */
export interface OnCalendar {
  calendar?: number
}

export const CALENDAR = 2

export const revised = (of: OnCalendar) => (of.calendar ?? 1) >= 2
