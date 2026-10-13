import type { Metadata } from 'next'
import { locales, ogLocale, type Locale } from '../i18n/config'
import { getDictionary } from '../i18n/dictionaries'
import { absoluteUrl, languageAlternates, site, type Route } from './site'

/**
 * Metadata of a page in one language: title, description, canonical URL, hreflang
 * alternates and social cards. Without `page`, the site-wide title and description apply (home).
 */
export function pageMetadata(lang: Locale, path: Route, page?: { title: string; description: string }): Metadata {
  const dict = getDictionary(lang)
  const title = page ? `${page.title} | ${site.name}` : dict.meta.titleDefault
  const description = page?.description ?? dict.meta.description
  const url = absoluteUrl(lang, path)
  // set on every page: a page's own openGraph block replaces the one inherited from the layout
  const images = [{ url: `/${lang}/opengraph-image`, width: 1200, height: 630, alt: dict.meta.ogAlt }]
  return {
    title: page ? page.title : { absolute: dict.meta.titleDefault },
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: 'website',
      url,
      siteName: site.name,
      title,
      description,
      locale: ogLocale[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]),
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}

/** schema.org description of the organisation, attached to every page. */
export function organizationJsonLd(lang: Locale) {
  const dict = getDictionary(lang)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EducationalOrganization',
        '@id': `${site.url}/#organization`,
        name: site.name,
        url: absoluteUrl(lang),
        logo: `${site.url}/logo.png`,
        description: dict.meta.description,
        foundingDate: String(site.foundingYear),
        email: site.email,
        address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: site.country },
        areaServed: { '@type': 'City', name: site.city },
        ...(site.social.length ? { sameAs: site.social } : {}),
      },
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        name: site.name,
        url: absoluteUrl(lang),
        inLanguage: lang,
        publisher: { '@id': `${site.url}/#organization` },
      },
    ],
  }
}

/** Breadcrumb trail for search results: [['Programs', '/programs'], ['Bootcamp', '/programs/bootcamp']]. */
export function breadcrumbJsonLd(lang: Locale, trail: [name: string, path: Route][]) {
  const dict = getDictionary(lang)
  const items: [string, Route][] = [[dict.common.home, ''], ...trail]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absoluteUrl(lang, path) })),
  }
}

export function faqJsonLd(faq: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  }
}
