import 'server-only'
import { createHash } from 'node:crypto'

/**
 * SasPay client (https://docs.saspay.me), server side only: the secret key gives full access
 * to the account and must never reach the browser.
 *
 * Set SASPAY_SECRET_KEY in the environment (Vercel → Settings → Environment Variables, or
 * .env.local in development). Never log it or commit it.
 *
 * SasPay picks the environment from the host that is called, not from the key prefix: an
 * `sk_test_` key sent to api.saspay.me would move real money. So the host follows the key here:
 * `sk_test_…` → sandbox-api.saspay.me (no real money), `sk_live_…` → api.saspay.me. Without a
 * key, online payment is off and the donation form says so.
 *
 * Only endpoints of the OpenAPI spec (https://docs.saspay.me/api-reference/openapi.json) are used:
 * mobile money pushed to the donor's phone (/payments/softpay/), hosted payment pages for cards
 * (/checkout-sessions/), /payments/{id}/verify/, /networks/ and /transactions/. A donation counts
 * as paid only once /verify/ answers SUCCESS.
 */

const key = process.env.SASPAY_SECRET_KEY?.trim() ?? ''
const sandbox = key.startsWith('sk_test_')
const baseUrl = sandbox ? 'https://sandbox-api.saspay.me/api/v1' : 'https://api.saspay.me/api/v1'

export const saspayEnabled = key.startsWith('sk_test_') || key.startsWith('sk_live_')
export const saspaySandbox = sandbox

/** Cache tag of the amount collected, refreshed by the SasPay webhook (app/api/saspay/webhook). */
export const totalsTag = 'saspay-totals'

export type CheckoutStatus = 'PENDING' | 'PAID' | 'EXPIRED' | 'CANCELLED'

/** Transaction states, as listed in the spec. */
export type PaymentStatus = 'PENDING' | 'SUCCESS' | 'FAILED' | 'CANCELLED'

type ApiError = { message?: string; code?: string }
type Envelope<T> = { success: boolean; data?: T; error?: ApiError | Record<string, unknown>; code?: number }

/** What each HTTP status means for us, for the logs (never the key, never the request body). */
const meaning: Record<number, string> = {
  400: 'invalid request body',
  401: 'API key missing, invalid or expired (check SASPAY_SECRET_KEY)',
  403: 'forbidden: key without the PAYIN scope, resource of another account, or account suspended',
  404: 'not found',
  409: 'conflict: idempotency key reused with another body, or first call still running',
  410: 'expired',
  422: 'valid request that SasPay cannot carry out',
  429: 'rate limit reached (300 calls per minute): calls must be spaced out',
}

class SaspayError extends Error {
  /** SasPay's own error code, e.g. `api_key_scope_forbidden`, when it gives one. */
  readonly code?: string
  constructor(message: string, readonly status: number, readonly detail: unknown) {
    super(message)
    const code = (detail as ApiError | null)?.code
    if (typeof code === 'string') this.code = code
  }
}

type CallInit = RequestInit & { next?: { revalidate: number; tags?: string[] } }

async function call<T>(path: string, init: CallInit = {}): Promise<T> {
  if (!saspayEnabled) throw new SaspayError('SASPAY_SECRET_KEY is missing or invalid', 0, null)
  const response = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Accept: 'application/json', ...init.headers },
  })
  const body = (await response.json().catch(() => null)) as Envelope<T> | T | null
  // answers come wrapped in { success, data, code }; a bare object is accepted too
  const wrapped = body !== null && typeof body === 'object' && 'success' in body
  const data = wrapped ? (body as Envelope<T>).data : (body as T | null)
  if (!response.ok || (wrapped && !(body as Envelope<T>).success) || data === undefined || data === null) {
    const detail = wrapped ? (body as Envelope<T>).error ?? body : body
    const label = meaning[response.status] ?? 'unexpected answer'
    const message = (detail as ApiError | null)?.message
    throw new SaspayError(
      `SasPay ${init.method ?? 'GET'} ${path} failed (${response.status}: ${label})${message ? ` – ${message}` : ''}`,
      response.status,
      detail,
    )
  }
  return data
}

/** A `next` link of a paginated answer, as a path for `call`, if it points to the same API. */
function nextPath(next: string | null | undefined) {
  if (!next) return null
  try {
    const url = new URL(next, baseUrl)
    const base = new URL(baseUrl)
    if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return null
    return url.pathname.slice(base.pathname.length) + url.search
  } catch {
    return null
  }
}

/**
 * Turns what the donor typed ("25", "25,5", "10 000") into SasPay's decimal string ("25.50"),
 * without going through a float. `decimals` is 0 for CDF, 2 for USD. Returns null if invalid.
 */
export function decimalAmount(input: string, decimals: 0 | 2): string | null {
  const m = input.replace(/[\s  ]/g, '').replace(',', '.').match(/^(\d{1,12})(?:\.(\d+))?$/)
  if (!m) return null
  const units = m[1].replace(/^0+(?=\d)/, '')
  const cents = (m[2] ?? '').replace(/0+$/, '')
  if (cents.length > decimals) return null
  return `${units}.${cents.padEnd(2, '0')}`
}

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
export const isUuid = (value: string) => uuid.test(value)

/* ----------------------------------------------------------------------------------------------
 * Mobile money: the request is pushed to the donor's phone, who confirms with their PIN.
 * -------------------------------------------------------------------------------------------- */

export type MobilePayment = {
  /** Decimal string, see `decimalAmount`. */
  amount: string
  currency: string
  /** ISO country of the network, e.g. CD. */
  country: string
  /** Network code from GET /networks/, e.g. airtel_cd. */
  network: string
  description: string
  customer: { firstName: string; lastName: string; email: string; phone: string }
  metadata: Record<string, string>
  /** Same key for the same donation attempt: a repeated call does not charge twice. */
  idempotencyKey: string
}

/**
 * POST /payments/softpay/. SasPay either pushes the request to the phone (`checkout_url` empty:
 * wait for the donor to confirm, then /verify/) or answers with a `checkout_url` to send them to.
 */
export async function pushMobilePayment(p: MobilePayment) {
  const payment = await call<{ id: string; status?: PaymentStatus; checkout_url?: string | null; instructions?: unknown }>('/payments/softpay/', {
    method: 'POST',
    cache: 'no-store',
    headers: { 'Idempotency-Key': p.idempotencyKey },
    body: JSON.stringify({
      amount: p.amount,
      currency: p.currency,
      country: p.country,
      network: p.network,
      description: p.description,
      customer: { first_name: p.customer.firstName, last_name: p.customer.lastName, email: p.customer.email, phone: p.customer.phone },
      // fees are added to the donation (the form announces them), whatever the account default
      fee_charge_mode: 'ADD_ON',
      metadata: p.metadata,
    }),
  })
  if (typeof payment.id !== 'string' || !isUuid(payment.id)) throw new SaspayError('SasPay returned no payment id', 201, payment)
  const checkoutUrl = payment.checkout_url?.trim() ?? ''
  if (checkoutUrl && !checkoutUrl.startsWith('https://')) throw new SaspayError('SasPay returned an unexpected checkout_url', 201, payment)
  // the docs do not describe `instructions` further: only plain sentences are kept for the donor
  const instructions = Array.isArray(payment.instructions)
    ? payment.instructions.filter((i): i is string => typeof i === 'string' && i.trim() !== '').slice(0, 5)
    : []
  return { id: payment.id, checkoutUrl, instructions }
}

/**
 * The real state of a payment (SasPay asks the operator again while it is PENDING). This is the
 * only answer that makes a donation count as paid: status SUCCESS.
 */
export async function verifyPayment(paymentId: string) {
  return call<{ id: string; status: PaymentStatus; reference?: string; requested_amount?: string; currency?: string; description?: string }>(
    `/payments/${encodeURIComponent(paymentId)}/verify/`,
    { cache: 'no-store' },
  )
}

/**
 * Codes of the networks SasPay has active right now (cached one hour), or null when SasPay cannot
 * be reached: the form then offers every network and SasPay refuses an inactive one (422).
 */
export async function activeNetworks(): Promise<Set<string> | null> {
  if (!saspayEnabled) return null
  const codes = new Set<string>()
  try {
    let path: string | null = '/networks/?page_size=100&page=1'
    for (let i = 0; path && i < 10; i++) {
      const data: { next?: string | null; results?: { code?: string; is_active?: boolean }[] } =
        await call(path, { next: { revalidate: 3600 } })
      for (const n of data.results ?? []) if (n.is_active && n.code) codes.add(n.code)
      path = nextPath(data.next)
    }
  } catch (error) {
    console.error('[saspay networks]', error instanceof Error ? error.message : error)
    return null
  }
  return codes
}

/** A fee tier of a network, as GET /pricing/my-rates/ gives it for payments received. */
export type FeeTier = { min: number; max: number | null; percent: number; fixed: number; minFee: number }

/**
 * Fees of this account per network of `country` for payments received (cached one hour), or null
 * when SasPay cannot be reached. A network SasPay marks unavailable for payments is left out.
 */
export async function payinFees(country: string): Promise<Map<string, FeeTier[]> | null> {
  if (!saspayEnabled) return null
  type Rate = {
    country_code?: string; network_code?: string
    payin?: { available?: boolean; tiers?: { min_amount?: number | string; max_amount?: number | string; percent?: number | string; fixed?: number | string; min_fee?: number | string }[] }
  }
  try {
    const rates = await call<Rate[]>('/pricing/my-rates/', { next: { revalidate: 3600 } })
    const fees = new Map<string, FeeTier[]>()
    const num = (v: unknown) => (Number.isFinite(Number(v)) ? Number(v) : 0)
    for (const r of Array.isArray(rates) ? rates : []) {
      if (r.country_code !== country || !r.network_code || !r.payin?.available) continue
      fees.set(r.network_code, (r.payin.tiers ?? []).map((t) => ({
        min: num(t.min_amount), max: num(t.max_amount) || null, percent: num(t.percent), fixed: num(t.fixed), minFee: num(t.min_fee),
      })))
    }
    return fees
  } catch (error) {
    console.error('[saspay rates]', error instanceof Error ? error.message : error)
    return null
  }
}

/* ----------------------------------------------------------------------------------------------
 * Cards: a payment page hosted by SasPay (mandatory for cards), the donor comes back afterwards.
 * -------------------------------------------------------------------------------------------- */

export type NewCheckout = {
  /** Decimal string, see `decimalAmount`. */
  amount: string
  currency: string
  description: string
  customerName: string
  customerEmail: string
  customerPhone?: string
  /** ISO country pre-selected on the payment page. */
  country?: string
  /** Where the donor lands after paying. */
  returnUrl: string
  metadata: Record<string, string>
}

/** POST /checkout-sessions/. The donor is then sent to `checkout_url`. */
export async function createCheckout(c: NewCheckout) {
  const session = await call<{ id: string; checkout_url: string; status: CheckoutStatus }>('/checkout-sessions/', {
    method: 'POST',
    cache: 'no-store',
    body: JSON.stringify({
      amount: c.amount,
      currency: c.currency,
      description: c.description,
      customer_name: c.customerName,
      customer_email: c.customerEmail,
      ...(c.customerPhone ? { customer_phone: c.customerPhone } : {}),
      ...(c.country ? { country: c.country } : {}),
      return_url: c.returnUrl,
      metadata: c.metadata,
    }),
  })
  if (!/^https:\/\//.test(session.checkout_url ?? '')) throw new SaspayError('SasPay returned no checkout_url', 201, session)
  return session
}

/** State of a payment page, re-checked by SasPay with the operator before answering. */
export async function checkoutStatus(id: string) {
  return call<{ id: string; status: CheckoutStatus; transaction_id?: string | null; transaction_status?: PaymentStatus | null; transaction_reference?: string | null }>(
    `/checkout-sessions/${encodeURIComponent(id)}/status/`,
    { cache: 'no-store' },
  )
}

/** Details of a payment page (amount, currency, the metadata given at creation). */
export async function checkoutDetails(id: string) {
  return call<{ id: string; amount: string; currency: string; status: CheckoutStatus; metadata?: Record<string, unknown> | null }>(`/checkout-sessions/${encodeURIComponent(id)}/`, { cache: 'no-store' })
}

/* ----------------------------------------------------------------------------------------------
 * Amount collected.
 * -------------------------------------------------------------------------------------------- */

type SessionSummary = {
  id: string; amount: string; currency: string; status: CheckoutStatus; metadata?: Record<string, unknown> | null
  customer_name?: string; customer_email?: string; customer_phone?: string; paid_at?: string | null; created_at?: string; transaction?: string | null
}
type Transaction = {
  id: string; reference?: string; requested_amount?: string; currency?: string; status?: PaymentStatus; description?: string | null; created_at?: string
}

export type MissionFilter = { metadata: Record<string, string>; description: RegExp; cardCurrency: string; mobileCurrency: string }

/**
 * Every paid donation of one mission, as SasPay lists them:
 * - `cards` (`cardCurrency`, USD): paid payment pages whose metadata match `metadata`.
 * - `mobiles` (`mobileCurrency`, CDF): successful incoming transactions whose description matches
 *   `description`. SasPay does not give the metadata of a transaction back, so the description
 *   (which names the mission) is what ties them to it.
 * A paid page also creates a transaction, but in the card currency: nothing is listed twice.
 * Throws when SasPay cannot be reached.
 */
export async function missionPayments({ metadata, description, cardCurrency, mobileCurrency }: MissionFilter, cache: CallInit = { cache: 'no-store' }) {
  const cards: SessionSummary[] = []
  const mobiles: Transaction[] = []
  for (let page = 1; page <= 20; page++) {
    const data = await call<{ results?: SessionSummary[]; next?: string | null } | SessionSummary[]>(
      `/checkout-sessions/?status=PAID&currency=${encodeURIComponent(cardCurrency)}&page_size=100&page=${page}`, cache)
    const results = Array.isArray(data) ? data : data.results ?? []
    for (const s of results) {
      if (s.status !== 'PAID' || s.currency !== cardCurrency) continue
      if (!Object.entries(metadata).every(([k, v]) => String(s.metadata?.[k] ?? '') === v)) continue
      cards.push(s)
    }
    if (Array.isArray(data) || !data.next || results.length === 0) break
  }

  let path: string | null = `/transactions/?status=SUCCESS&flow_direction=INBOUND&currency=${encodeURIComponent(mobileCurrency)}&page_size=200`
  for (let i = 0; path && i < 20; i++) {
    const data: { results?: Transaction[]; next?: string | null } = await call(path, cache)
    for (const t of data.results ?? []) {
      if (t.status !== 'SUCCESS' || t.currency !== mobileCurrency || !t.requested_amount || !description.test(t.description ?? '')) continue
      mobiles.push(t)
    }
    path = nextPath(data.next)
  }
  return { cards, mobiles }
}

/**
 * Money collected online for one mission, per currency, cached for `revalidate` seconds (and
 * refreshed by the webhook). Returns null when SasPay cannot be reached.
 */
export async function missionTotals(filter: MissionFilter, revalidate = 300) {
  if (!saspayEnabled) return null
  const cents: Record<string, number> = {}
  // summed in cents so that decimals do not drift
  const add = (currency: string, amount: string) => { cents[currency] = (cents[currency] ?? 0) + Math.round(Number(amount) * 100) }
  let count = 0
  try {
    const { cards, mobiles } = await missionPayments(filter, { next: { revalidate, tags: [totalsTag] } })
    for (const s of cards) add(s.currency, s.amount)
    for (const t of mobiles) add(filter.mobileCurrency, t.requested_amount ?? '0')
    count = cards.length + mobiles.length
  } catch (error) {
    // 429 included: no retry here, the cache above already spaces the calls out
    console.error('[saspay totals]', error instanceof Error ? error.message : error)
    return null
  }
  const totals: Record<string, number> = {}
  for (const currency in cents) totals[currency] = cents[currency] / 100
  return { totals, count }
}

/* ----------------------------------------------------------------------------------------------
 * The donor's last payment, remembered in an httpOnly cookie for the waiting screen and the
 * thank-you page. Only this cookie decides which payment a visitor may look at.
 * -------------------------------------------------------------------------------------------- */

export const donationCookie = 'ak_mission_payment'

export type DonationRef = { kind: 'mobile' | 'card'; id: string; mission: number }

/** An anonymous reference of a payment, for the Meta Pixel (one Donate per payment): not the SasPay id. */
export const donationKey = (id: string) => createHash('sha256').update(`aurora-kidz-pixel:${id}`).digest('hex').slice(0, 20)

export const writeDonationRef = (r: DonationRef) => `${r.kind === 'mobile' ? 'p' : 'c'}.${r.id}.${r.mission}`

export function readDonationRef(value: string | undefined): DonationRef | null {
  const m = value?.match(/^([pc])\.([0-9a-f-]{36})\.(\d{1,4})$/i)
  if (!m || !isUuid(m[2])) return null
  return { kind: m[1] === 'p' ? 'mobile' : 'card', id: m[2], mission: Number(m[3]) }
}

export { SaspayError }
