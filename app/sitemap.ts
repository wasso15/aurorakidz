import type { MetadataRoute } from 'next'
import { locales } from './i18n/config'
import { absoluteUrl, languageAlternates, openRoutes } from './lib/site'

/** /sitemap.xml: every page in every language, each with its hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return openRoutes.flatMap((path) =>
    locales.map((lang) => ({
      url: absoluteUrl(lang, path),
      lastModified,
      changeFrequency: path === '' || path === '/news' || path === '/gallery' ? ('weekly' as const) : ('monthly' as const),
      priority: path === '' ? 1 : path.startsWith('/programs') ? 0.9 : 0.7,
      alternates: { languages: languageAlternates(path) },
    })),
  )
}
