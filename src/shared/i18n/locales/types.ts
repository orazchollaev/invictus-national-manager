import type { CommentaryText } from "@/domain/match/commentary"

/** What a language folder under `locales/<code>/meta.ts` exports: just enough for the picker. */
export interface LocaleMeta {
  /** The language named in itself, so it can be found whatever the current one is. */
  name: string
  /** Circle-flag code of the country shown beside the name in the language picker. */
  flag: string
  /** Written right to left (Arabic, Persian): the page mirrors when it is chosen. */
  rtl?: boolean
}

/** Names for a language the phone's `Intl` does not know. */
export interface LocaleIntl {
  /** Short months and weekdays, by their English name. */
  dates: Record<string, string>
  /** Countries, by region code. */
  regions: Record<string, string>
}

/** What a language folder under `locales/<code>/index.ts` exports. */
export interface LocaleModule extends LocaleMeta {
  /** Every message of the app: the screens and the text the engine produces. */
  messages: object
  /** Live match commentary; without it the engine's English set is used. */
  commentary?: CommentaryText
  /** Only where `Intl` lacks the language. */
  intl?: LocaleIntl
}
