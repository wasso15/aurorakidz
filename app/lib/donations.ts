import 'server-only'
import { exchangeRate } from './currency'
import { totalsTag } from './saspay'
import { db as rest, dbEnabled, isUuid } from './supabase'

/**
 * The team's own record of every donation, in the site's database (table `donations`).
 * Server side only.
 *
 * - Online donations (source `saspay`) are written when the payment starts (`pending`) and marked
 *   `paid` only after SasPay's /verify/ answered SUCCESS (app/lib/donationSync.ts).
 * - Donations received outside the site (source `manual`: cash, transfers…) are typed in /admin.
 *   They are added to the amount shown on the donation page.
 *
 * Without SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY nothing is stored and donations still work.
 * The table comes from supabase/migrations/001_donations.sql; the client is app/lib/supabase.ts.
 */

export const donationsEnabled = dbEnabled

export type DonationSource = 'saspay' | 'manual'
export type DonationMethod = 'mobile' | 'card' | 'cash' | 'transfer' | 'other'
export type DonationStatus = 'pending' | 'paid' | 'failed'
export type DonationCurrency = 'CDF' | 'USD'

export type Donation = {
  id: string
  source: DonationSource
  mission: number
  method: DonationMethod
  network: string | null
  amount: number | string
  currency: DonationCurrency
  status: DonationStatus
  first_name: string | null
  last_name: string | null
  email: string | null
  phone: string | null
  cite: boolean
  saspay_id: string | null
  payment_id: string | null
  reference: string | null
  note: string | null
  lang: string | null
  received_on: string | null
  /** Francs for one dollar on the day the donation was recorded (app/lib/currency.ts), for the books. */
  cdf_per_usd: number | string | null
  created_at: string
  paid_at: string | null
}

export type NewDonation = Partial<Omit<Donation, 'id'>> & Pick<Donation, 'source' | 'mission' | 'method' | 'amount' | 'currency'>

/** The day's rate, kept with each new donation (null when there is none). */
const todaysRate = async () => (await exchangeRate().catch(() => null))?.cdfPerUsd ?? null

function logError(where: string, error: unknown) {
  console.error(`[donations] ${where}:`, error instanceof Error ? error.message : error)
}

/** An online donation that has just started. A second call for the same payment changes nothing. */
export async function recordStart(donation: NewDonation & { saspay_id: string }) {
  if (!donationsEnabled) return
  try {
    await rest('donations?on_conflict=saspay_id', { method: 'POST', body: JSON.stringify({ cdf_per_usd: await todaysRate(), ...donation, status: 'pending' }) }, 'resolution=ignore-duplicates,return=minimal')
  } catch (error) {
    // the donation goes on: the admin sync can bring it back from SasPay later
    logError('record start', error)
  }
}

/**
 * Online donations SasPay lists as paid, brought in by the admin sync. The ones already
 * recorded keep their row (marked paid by `settle`); returns how many were new.
 */
export async function importPaid(donations: (NewDonation & { saspay_id: string })[]) {
  if (!donationsEnabled || donations.length === 0) return 0
  // one insert per 200 rows; every row carries the same columns, as a bulk insert requires
  const columns = ['source', 'mission', 'method', 'network', 'amount', 'currency', 'first_name', 'last_name', 'email', 'phone', 'cite', 'saspay_id', 'payment_id', 'reference', 'lang', 'created_at', 'paid_at'] as const
  const now = new Date().toISOString()
  let added = 0
  for (let i = 0; i < donations.length; i += 200) {
    const batch = donations.slice(i, i + 200).map((d) => ({
      ...Object.fromEntries(columns.map((c) => [c, d[c] ?? null])),
      cite: Boolean(d.cite), created_at: d.created_at || now, paid_at: d.paid_at || d.created_at || now, status: 'paid',
    }))
    const created = await rest<{ id: string }[]>('donations?on_conflict=saspay_id&select=id', { method: 'POST', body: JSON.stringify(batch) }, 'resolution=ignore-duplicates,return=representation')
    added += created?.length ?? 0
  }
  return added
}

/** Marks paid, in one call per 100, the recorded donations SasPay lists as successful. */
export async function settleListed(saspayIds: string[]) {
  const ids = saspayIds.filter((id) => isUuid(id))
  for (let i = 0; i < ids.length; i += 100) {
    await rest(`donations?saspay_id=in.(${ids.slice(i, i + 100).join(',')})&status=neq.paid`, {
      method: 'PATCH', body: JSON.stringify({ status: 'paid', paid_at: new Date().toISOString() }),
    }, 'return=minimal')
  }
}

/**
 * Final state of an online donation, as SasPay's verification gave it. A paid donation is never
 * put back: only a row that is not paid yet changes.
 */
export async function settle(saspayId: string, status: 'paid' | 'failed', details: { reference?: string; paymentId?: string } = {}) {
  if (!donationsEnabled || !isUuid(saspayId)) return
  const patch: Record<string, unknown> = { status }
  if (status === 'paid') patch.paid_at = new Date().toISOString()
  if (details.reference) patch.reference = details.reference.slice(0, 120)
  if (details.paymentId && isUuid(details.paymentId)) patch.payment_id = details.paymentId
  try {
    await rest(`donations?saspay_id=eq.${saspayId}&status=neq.paid`, { method: 'PATCH', body: JSON.stringify(patch) }, 'return=minimal')
  } catch (error) {
    logError('settle', error)
  }
}

/** Online donations still waiting for an answer, oldest first, for the sync. */
export async function pendingOnline(limit = 40) {
  return rest<Pick<Donation, 'saspay_id' | 'method' | 'created_at'>[]>(
    `donations?select=saspay_id,method,created_at&source=eq.saspay&status=eq.pending&saspay_id=not.is.null&order=created_at.asc&limit=${limit}`)
}

/**
 * Donations received outside the site for one mission, per currency, cached like the online
 * amount (and refreshed when one is added or removed). Null when Supabase cannot be reached.
 */
export async function manualTotals(mission: number, revalidate = 300): Promise<Record<string, number> | null> {
  if (!donationsEnabled) return {}
  try {
    const rows = await rest<Pick<Donation, 'amount' | 'currency'>[]>(
      `donations?select=amount,currency&source=eq.manual&status=eq.paid&mission=eq.${Math.trunc(mission)}`,
      { next: { revalidate, tags: [totalsTag] } })
    const cents: Record<string, number> = {}
    for (const r of rows) cents[r.currency] = (cents[r.currency] ?? 0) + Math.round(Number(r.amount) * 100)
    return Object.fromEntries(Object.entries(cents).map(([c, v]) => [c, v / 100]))
  } catch (error) {
    logError('manual totals', error)
    return null
  }
}

/** Every donation, newest first (for /admin and its export). */
export async function listDonations(limit = 2000) {
  return rest<Donation[]>(`donations?select=*&order=created_at.desc&limit=${limit}`)
}

export async function addManual(donation: NewDonation) {
  await rest('donations', { method: 'POST', body: JSON.stringify({ cdf_per_usd: await todaysRate(), ...donation, source: 'manual', status: 'paid' }) }, 'return=minimal')
}

/** Removes a donation typed in /admin. Online donations cannot be removed. */
export async function removeManual(id: string) {
  if (!isUuid(id)) return
  await rest(`donations?id=eq.${id}&source=eq.manual`, { method: 'DELETE' }, 'return=minimal')
}
