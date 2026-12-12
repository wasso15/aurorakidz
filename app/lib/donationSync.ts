import 'server-only'
import { missionDonation, missionPaymentPattern } from '../content/tour'
import { donationsEnabled, importPaid, pendingOnline, settle, settleListed, type NewDonation } from './donations'
import { checkoutStatus, missionPayments, saspayEnabled, SaspayError, verifyPayment } from './saspay'

/**
 * Keeps the team's record (app/lib/donations.ts) in step with SasPay. A donation is marked paid
 * only when GET /payments/{id}/verify/ answers SUCCESS (or when SasPay itself lists the payment as
 * successful, in the sync).
 */

/** Asks SasPay where one recorded online donation stands and writes the answer. */
export async function refresh(saspayId: string, method: string) {
  if (method === 'card') {
    const status = await checkoutStatus(saspayId)
    if (status.transaction_id) {
      const payment = await verifyPayment(status.transaction_id)
      if (payment.status === 'SUCCESS') return settle(saspayId, 'paid', { reference: payment.reference || status.transaction_reference || '', paymentId: status.transaction_id })
      if (payment.status !== 'PENDING') return settle(saspayId, 'failed', { paymentId: status.transaction_id })
    } else if (status.status === 'EXPIRED' || status.status === 'CANCELLED') {
      return settle(saspayId, 'failed')
    }
    return
  }
  const payment = await verifyPayment(saspayId)
  if (payment.status === 'SUCCESS') return settle(saspayId, 'paid', { reference: payment.reference ?? '' })
  if (payment.status !== 'PENDING') return settle(saspayId, 'failed')
}

/** Asks SasPay again about the donations still pending (the webhook and the admin sync). */
export async function refreshPending(limit = 40) {
  if (!donationsEnabled || !saspayEnabled) return 0
  let done = 0
  for (const row of await pendingOnline(limit)) {
    if (!row.saspay_id) continue
    try {
      await refresh(row.saspay_id, row.method)
      done++
    } catch (error) {
      // a 429: stop here, the next sync takes the rest
      if (error instanceof SaspayError && error.status === 429) break
      console.error('[donations] refresh:', error instanceof Error ? error.message : error)
    }
  }
  return done
}

/**
 * The admin's "sync" button: brings in the paid donations of a mission that SasPay knows and the
 * record does not (made before the record existed, or while Supabase was unreachable), then asks
 * again about the pending ones. Throws when SasPay or Supabase cannot be reached.
 */
export async function syncMission(mission: number) {
  const { cards, mobiles } = await missionPayments({
    metadata: { program: 'impact', mission: String(mission) },
    description: missionPaymentPattern(mission),
    cardCurrency: missionDonation.card.currency,
    mobileCurrency: missionDonation.mobile.currency,
  })
  const name = (full = '') => {
    const parts = full.trim().split(/\s+/)
    return { first_name: parts[0] || null, last_name: parts.slice(1).join(' ') || null }
  }
  const rows: (NewDonation & { saspay_id: string })[] = [
    ...cards.map((s) => ({
      source: 'saspay' as const, mission, method: 'card' as const, amount: s.amount, currency: 'USD' as const,
      saspay_id: s.id, payment_id: s.transaction ?? null, ...name(s.customer_name),
      email: s.customer_email || null, phone: s.customer_phone || null,
      cite: String(s.metadata?.cite ?? '') === 'yes', lang: typeof s.metadata?.lang === 'string' ? s.metadata.lang : null,
      created_at: s.created_at, paid_at: s.paid_at ?? s.created_at ?? null,
    })),
    ...mobiles.map((t) => ({
      source: 'saspay' as const, mission, method: 'mobile' as const, amount: t.requested_amount ?? '0', currency: 'CDF' as const,
      saspay_id: t.id, reference: t.reference ?? null,
      // the consent to be named travels in the description (actions.ts)
      cite: /\((nom à citer|donor may be named)\)/.test(t.description ?? ''),
      created_at: t.created_at, paid_at: t.created_at ?? null,
    })),
  ]
  const added = await importPaid(rows)
  // the ones recorded at the start of the payment and still pending are marked paid here
  await settleListed(rows.map((r) => r.saspay_id))
  const refreshed = await refreshPending()
  return { listed: rows.length, added, refreshed }
}
