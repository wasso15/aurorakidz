import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import './admin.css'

/** /admin has its own root layout: none of the site's header, footer, fonts or analytics. */
export const metadata: Metadata = {
  title: 'Administration · Aurora Kidz',
  robots: { index: false, follow: false, nocache: true },
}

export const viewport: Viewport = { themeColor: '#14112b' }

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body className="ad">{children}</body>
    </html>
  )
}
