'use client'

import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import { missionDonatePath } from '../lib/site'

/** The site's header, footer and phone bar: everywhere but on the Mission donation page, which has its own. */
export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = (usePathname() ?? '').replace(/\/$/, '')
  return /^\/[a-z]{2}$/.test(pathname.slice(0, 3)) && pathname.slice(3) === missionDonatePath ? null : <>{children}</>
}
