import type { MetadataRoute } from 'next'
import { fr } from './i18n/fr'
import { site } from './lib/site'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: fr.meta.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#fbf6ee',
    theme_color: '#c8102e',
    icons: [{ src: '/icon.png', type: 'image/png', sizes: '512x512' }],
  }
}
