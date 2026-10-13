import type { NextConfig } from 'next'

// Addresses of the previous (French-only) version of the site and where each one lives now.
const movedPages: [from: string, to: string][] = [
  ['/a-propos', '/fr/about'],
  ['/actualites', '/fr/news'],
  ['/ecoles', '/fr/programs/schoollab'],
  ['/programmes', '/fr/programs'],
  ['/programmes/bootcamp', '/fr/programs/bootcamp'],
  ['/programmes/impact', '/fr/programs/impact'],
  ['/programmes/schoollab', '/fr/programs/schoollab'],
]

const nextConfig: NextConfig = {
  async redirects() {
    return movedPages.map(([source, destination]) => ({ source, destination, permanent: true }))
  },
}

export default nextConfig
