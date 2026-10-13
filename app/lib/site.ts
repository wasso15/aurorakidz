import { locales, type Locale } from '../i18n/config'

/**
 * Site-wide facts. Change them here, they are used by the pages, the metadata,
 * the sitemap and the structured data.
 */
export const site = {
  name: 'Aurora Kidz',
  /** Public address of the site, without trailing slash. Set NEXT_PUBLIC_SITE_URL when deploying. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.aurorakidz.cd').replace(/\/$/, ''),
  email: 'hello@aurorakidz.cd',
  /** International format without "+" or spaces, e.g. '243810000000'. Empty: the WhatsApp buttons fall back to email. */
  whatsapp: '',
  city: 'Kinshasa',
  country: 'CD',
  foundingYear: 2022,
  /** Public profiles (Facebook, Instagram, LinkedIn, YouTube…), used in the footer and in structured data. */
  social: [] as string[],
}

/** Every page of the site, as a path without the language prefix. */
export const routes = [
  '',
  '/programs',
  '/programs/bootcamp',
  '/programs/impact',
  '/programs/schoollab',
  '/gallery',
  '/impact',
  '/news',
  '/about',
  '/donate',
] as const
export type Route = (typeof routes)[number]

export const programIds = ['bootcamp', 'impact', 'schoollab'] as const
export type ProgramId = (typeof programIds)[number]

/** Internal link for a language: href('en', '/about') → '/en/about'. */
export const href = (lang: Locale, path: string = '') => `/${lang}${path}`

/** Absolute URL of a page in a language. */
export const absoluteUrl = (lang: Locale, path: string = '') => `${site.url}/${lang}${path}`

/** hreflang map of a page: one entry per language, plus x-default. */
export const languageAlternates = (path: string = '') => ({
  ...Object.fromEntries(locales.map((l) => [l, absoluteUrl(l, path)])),
  'x-default': absoluteUrl('fr', path),
})

export const mailto = (subject: string, body?: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`

/** WhatsApp link when a number is configured, otherwise an email link. */
export const contactLink = (message: string) =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}` : mailto(message)
