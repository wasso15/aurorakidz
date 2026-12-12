import { NextResponse, type NextRequest } from 'next/server'
import { defaultLocale, isLocale, locales } from './app/i18n/config'

/** Language the visitor's browser asks for, among the ones the site offers. */
function preferredLocale(request: NextRequest) {
  const wanted = (request.headers.get('accept-language') ?? '')
    .split(',')
    .map((part) => {
      const [tag, q] = part.trim().split(';q=')
      return { lang: tag.slice(0, 2).toLowerCase(), weight: q ? Number(q) : 1 }
    })
    .sort((a, b) => b.weight - a.weight)
  return wanted.find((w) => isLocale(w.lang))?.lang ?? defaultLocale
}

/** Addresses without a language (/, /about…) are sent to the same page in the visitor's language. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return

  request.nextUrl.pathname = `/${preferredLocale(request)}${pathname === '/' ? '' : pathname}`
  return NextResponse.redirect(request.nextUrl)
}

export const config = {
  // pages only: skip Next.js internals, API routes (SasPay webhook), /admin (no language) and files (icon.svg, robots.txt, images…)
  matcher: ['/((?!_next|api/|admin(?:/|$)|.*\\..*).*)'],
}
