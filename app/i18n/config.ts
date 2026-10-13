export const locales = ['fr', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'fr'

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value)

/** Open Graph locale codes. */
export const ogLocale: Record<Locale, string> = { fr: 'fr_CD', en: 'en_US' }

/** A string that exists in every language. */
export type Localized = Record<Locale, string>
