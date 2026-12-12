import type { MetadataRoute } from 'next'
import { site } from './lib/site'

/** /robots.txt: everything may be indexed but the team's /admin; points crawlers to the sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/admin' },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  }
}
