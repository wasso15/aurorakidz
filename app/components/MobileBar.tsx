'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { Locale } from '../i18n/config'
import { missionDonatePath } from '../lib/site'
import { MailIcon, WhatsAppIcon } from './icons'

export type MobileBarLabels = {
  quickActions: string; enroll: string; support: string; supportChild: string; sessions: string; request: string; give: string; contact: string
}

/** Sticky action bar on phones. The main action follows the page being read. */
export function MobileBar({ lang, labels, contactHref, hasWhatsApp }: { lang: Locale; labels: MobileBarLabels; contactHref: string; hasWhatsApp: boolean }) {
  const pathname = usePathname() ?? ''
  const to = (path: string) => `/${lang}${path}`
  const enroll = { href: to('/programs/bootcamp#sessions'), label: labels.enroll }
  const support = { href: to('/donate'), label: labels.support }

  let actions = [enroll, support]
  if (pathname === to('/programs/bootcamp')) actions = [{ href: '#sessions', label: labels.sessions }, support]
  else if (pathname === to('/programs/schoollab')) actions = [{ href: '#request', label: labels.request }, support]
  else if (pathname === to('/programs/impact')) actions = [{ href: to(missionDonatePath), label: labels.supportChild }, enroll]
  else if (pathname === to(missionDonatePath)) actions = [{ href: '#give', label: labels.give }, enroll]

  return (
    <nav className="barre-mobile" aria-label={labels.quickActions}>
      <Link className="a1" href={actions[0].href}>{actions[0].label}</Link>
      <Link className="a2" href={actions[1].href}>{actions[1].label}</Link>
      <a className={hasWhatsApp ? 'a3' : 'a3 mail'} href={contactHref} aria-label={labels.contact}>{hasWhatsApp ? <WhatsAppIcon /> : <MailIcon />}</a>
    </nav>
  )
}
