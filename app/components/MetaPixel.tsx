'use client'

import { usePathname } from 'next/navigation'
import Script from 'next/script'
import { useEffect } from 'react'
import { site } from '../lib/site'

/**
 * Meta Pixel (site.metaPixelId), on the public pages only: /admin has its own layout without it.
 * Sends PageView on every page, InitiateCheckout when a donation is sent and Donate once a payment
 * is confirmed (see `trackDonation`). No name, phone or email is ever sent to Meta.
 */

type Fbq = (command: 'init' | 'track', name: string, params?: Record<string, unknown>, options?: { eventID?: string }) => void
const fbq = (): Fbq | undefined => (typeof window === 'undefined' ? undefined : (window as unknown as { fbq?: Fbq }).fbq)

export function trackPixel(event: string, params?: Record<string, unknown>, eventID?: string) {
  fbq()?.('track', event, params, eventID ? { eventID } : undefined)
}

/**
 * A confirmed donation, counted once per payment: `key` is the same anonymous reference on the
 * waiting screen and on the thank-you page, so a donor who sees both counts once.
 */
export function trackDonation(key: string, value: number, currency: string) {
  try {
    const seen = `ak_px_donate_${key}`
    if (localStorage.getItem(seen)) return
    localStorage.setItem(seen, '1')
  } catch {
    // private browsing without storage: sent anyway, Meta drops a repeated eventID
  }
  trackPixel('Donate', { value: Math.round(value * 100) / 100, currency }, `donate-${key}`)
}

/** On the thank-you page, when the payment is confirmed. */
export function PixelDonation({ id, value, currency }: { id: string; value: number; currency: string }) {
  useEffect(() => {
    // the pixel loads after the page: wait for it a moment
    let tries = 0
    const timer = setInterval(() => {
      if (fbq() || ++tries > 20) {
        clearInterval(timer)
        trackDonation(id, value, currency)
      }
    }, 250)
    return () => clearInterval(timer)
  }, [id, value, currency])
  return null
}

export function MetaPixel() {
  const pathname = usePathname()
  const id = site.metaPixelId

  // one PageView per page, the first one included (moving between pages does not reload the script)
  useEffect(() => {
    if (!id) return
    let tries = 0
    const timer = setInterval(() => {
      if (fbq() || ++tries > 20) {
        clearInterval(timer)
        trackPixel('PageView')
      }
    }, 100)
    return () => clearInterval(timer)
  }, [id, pathname])

  if (!/^\d{6,20}$/.test(id)) return null
  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${id}');`}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img height="1" width="1" style={{ display: 'none' }} alt="" src={`https://www.facebook.com/tr?id=${id}&ev=PageView&noscript=1`} />
      </noscript>
    </>
  )
}
