import { createHmac, timingSafeEqual } from 'node:crypto'
import { revalidateTag } from 'next/cache'
import { after } from 'next/server'
import { refreshPending } from '../../../lib/donationSync'
import { totalsTag } from '../../../lib/saspay'

/**
 * Receives SasPay webhooks (https://docs.saspay.me/api-reference/webhooks). Its only job is to
 * refresh the "amount collected" of the donation page as soon as a payment settles, and to have the
 * team's record (app/lib/donations.ts) ask SasPay again about its pending donations. It never marks
 * a donation as paid itself: that only comes from GET /payments/{id}/verify/.
 *
 * Set up in app.saspay.me → Webhooks: URL https://<site>/api/saspay/webhook, events
 * transaction.success, transaction.failed, transaction.cancelled. Put the signing secret shown
 * at creation in SASPAY_WEBHOOK_SECRET (never commit or log it).
 */

/** Oldest delivery accepted, as the docs ask: 5 minutes either way. */
const toleranceSeconds = 300
const refreshOn = new Set(['transaction.success', 'transaction.failed', 'transaction.cancelled'])

export async function POST(request: Request) {
  const secret = process.env.SASPAY_WEBHOOK_SECRET?.trim()
  if (!secret) return new Response('Webhook not configured', { status: 503 })

  // the signature covers the exact bytes received: read the raw body, never a re-serialized JSON
  const raw = await request.text()
  const timestamp = request.headers.get('x-webhook-timestamp') ?? ''
  const signature = (request.headers.get('x-webhook-signature') ?? '').trim().toLowerCase()

  const sentAt = /^\d{1,12}$/.test(timestamp) ? Number(timestamp) : NaN
  if (!Number.isFinite(sentAt) || Math.abs(Date.now() / 1000 - sentAt) > toleranceSeconds) {
    return new Response('Stale or missing timestamp', { status: 403 })
  }

  // HMAC-SHA256 of "<timestamp>.<raw body>", lowercase hex, compared in constant time
  const expected = createHmac('sha256', secret).update(`${timestamp}.${raw}`).digest('hex')
  const valid = /^[0-9a-f]{64}$/.test(signature) && timingSafeEqual(Buffer.from(signature, 'hex'), Buffer.from(expected, 'hex'))
  if (!valid) return new Response('Invalid signature', { status: 403 })

  let event = ''
  try {
    event = String((JSON.parse(raw) as { event?: unknown }).event ?? '')
  } catch {
    return new Response('Invalid JSON', { status: 400 })
  }

  if (refreshOn.has(event)) {
    revalidateTag(totalsTag, 'max')
    // after the answer: SasPay is not kept waiting
    after(() => refreshPending(10).catch((error) => console.error('[donations] webhook refresh:', error instanceof Error ? error.message : error)))
  }
  // every authentic delivery (webhook.test included) is acknowledged, or SasPay sends it again
  return new Response(null, { status: 200 })
}
