import 'server-only'
import { missionPage } from '../content/missionPage'
import { getSetting } from './settings'

/**
 * Exchange rate for display: amounts in Congolese francs (mobile money) are also shown in US
 * dollars. Display only: a donation is always paid, sent to SasPay and recorded in its own currency.
 *
 * Where the rate comes from, in order:
 * 1. /admin → Réglages, when the team set a fixed rate ("manual");
 * 2. the day's rate, from a free public source (no key), refreshed every 6 hours;
 * 3. `cdfPerUsd` in app/content/missionPage.ts;
 * otherwise none: amounts stay in their own currency.
 */

export type ExchangeRate = { cdfPerUsd: number; source: 'manual' | 'auto' | 'file'; date?: string }

/** A Congolese franc rate that makes sense: anything outside is a broken answer, not a rate. */
export const plausibleRate = (n: unknown): n is number => typeof n === 'number' && Number.isFinite(n) && n > 300 && n < 50_000

// The same free data (daily rates, no key) from two hosts, then a second source
const sources: { url: string; read: (body: unknown) => { rate: unknown; date?: string } }[] = [
  { url: 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json', read: (b) => { const j = b as { date?: string; usd?: { cdf?: unknown } }; return { rate: j.usd?.cdf, date: j.date } } },
  { url: 'https://latest.currency-api.pages.dev/v1/currencies/usd.json', read: (b) => { const j = b as { date?: string; usd?: { cdf?: unknown } }; return { rate: j.usd?.cdf, date: j.date } } },
  { url: 'https://open.er-api.com/v6/latest/USD', read: (b) => { const j = b as { time_last_update_unix?: number; rates?: { CDF?: unknown } }; return { rate: j.rates?.CDF, date: j.time_last_update_unix ? new Date(j.time_last_update_unix * 1000).toISOString().slice(0, 10) : undefined } } },
]

/** The day's rate from the public sources, or null when none answers. Cached 6 hours. */
export async function liveRate(): Promise<{ cdfPerUsd: number; date?: string } | null> {
  for (const source of sources) {
    try {
      const response = await fetch(source.url, { next: { revalidate: 6 * 3600, tags: ['exchange-rate'] }, signal: AbortSignal.timeout(4000) })
      if (!response.ok) continue
      const { rate, date } = source.read(await response.json())
      if (plausibleRate(rate)) return { cdfPerUsd: rate, date }
    } catch {
      // next source
    }
  }
  console.error('[currency] no exchange rate source answered')
  return null
}

/** The rate to display amounts with, or null when there is none. */
export async function exchangeRate(): Promise<ExchangeRate | null> {
  const setting = await getSetting('exchange_rate')
  if (setting?.mode === 'manual' && plausibleRate(setting.cdfPerUsd)) return { cdfPerUsd: setting.cdfPerUsd, source: 'manual' }
  const live = await liveRate()
  if (live) return { ...live, source: 'auto' }
  if (plausibleRate(missionPage.cdfPerUsd)) return { cdfPerUsd: missionPage.cdfPerUsd, source: 'file' }
  return null
}

/** Dollars for an amount in francs (null without a rate). */
export const cdfToUsd = (cdf: number, rate: ExchangeRate | null) => (rate ? cdf / rate.cdfPerUsd : null)
