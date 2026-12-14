'use server'

import { randomUUID } from 'node:crypto'
import { after } from 'next/server'
import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { missionPage } from '../../content/missionPage'
import { currentMission, missionDonation, missionPaymentLabel, type PaymentMethod } from '../../content/tour'
import { isLocale } from '../../i18n/config'
import { getDictionary } from '../../i18n/dictionaries'
import { missionNumber } from '../../components/MissionDetails'
import {
  createCheckout, decimalAmount, donationCookie, donationKey, isUuid, pushMobilePayment, readDonationRef, SaspayError, saspayEnabled,
  verifyPayment, writeDonationRef, type DonationRef,
} from '../../lib/saspay'
import { recordStart, settle } from '../../lib/donations'
import { mayCheckPayment, mayStartPayment } from '../../lib/rateLimit'
import { missionDonatePath, site } from '../../lib/site'

export type DonationError = 'amount' | 'name' | 'email' | 'phone' | 'network' | 'unavailable' | 'busy' | 'limited' | 'failed'
/** `waiting`: the request is on the donor's phone; `attempt` tells one attempt from the next. */
export type DonationState = { error?: DonationError; waiting?: { attempt: string; instructions: string[] } }
export type PaymentCheck = 'paid' | 'pending' | 'failed' | 'unknown'
/** `key`: anonymous reference of the payment once it is paid (Meta Pixel, see components/MetaPixel.tsx). */
export type PaymentAnswer = { status: PaymentCheck; key?: string }

const text = (data: FormData, name: string) => String(data.get(name) ?? '').trim()

/** A DRC number in the international form SasPay expects (+243 and 9 digits), or null. */
function congoPhone(input: string) {
  const digits = input.replace(/[\s.()\- ]/g, '')
  const m = digits.match(/^(?:00243|\+?243|0)?([1-9]\d{8})$/)
  return m ? `+243${m[1]}` : null
}

function logError(error: unknown) {
  // the message names the HTTP status and SasPay's code; the donor's details are not logged
  console.error('[mission donation]', error instanceof Error ? error.message : error, error instanceof SaspayError ? error.code ?? '' : '')
}

async function remember(ref: DonationRef) {
  const h = await headers()
  const secure = (h.get('x-forwarded-proto') ?? '').startsWith('https') || !(h.get('host') ?? '').startsWith('localhost')
  const jar = await cookies()
  jar.set(donationCookie, writeDonationRef(ref), { httpOnly: true, secure, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 })
}

/**
 * Starts a donation to the current mission.
 * - Mobile money: SasPay pushes the request to the donor's phone; the form then waits for the
 *   confirmation (`checkMissionPayment`). If SasPay answers with a payment page instead, the donor
 *   is sent there.
 * - Card: a SasPay payment page, from which the donor comes back to /donate/thanks.
 */
export async function startMissionDonation(lang: string, _previous: DonationState, data: FormData): Promise<DonationState> {
  if (!isLocale(lang)) return { error: 'failed' }
  if (!saspayEnabled) return { error: 'unavailable' }

  const method: PaymentMethod = text(data, 'method') === 'card' ? 'card' : 'mobile'
  const rules = missionDonation[method]
  // CDF (mobile money) in whole francs, USD (card) to the cent; sent to SasPay as a decimal string
  const amount = decimalAmount(text(data, 'amount'), method === 'mobile' ? 0 : 2)
  if (!amount || Number(amount) < rules.min || Number(amount) > rules.max) return { error: 'amount' }

  const firstName = text(data, 'firstName').replace(/\s+/g, ' ')
  const lastName = text(data, 'lastName').replace(/\s+/g, ' ')
  if (firstName.length < 1 || lastName.length < 1 || firstName.length > 60 || lastName.length > 60) return { error: 'name' }
  // SasPay asks an email for every payment. By card the donor gives theirs (receipt, attempt limits);
  // by mobile money none is asked, and SASPAY_CUSTOMER_EMAIL (else the site's address) is sent in its place.
  const email = method === 'card' ? text(data, 'email') : process.env.SASPAY_CUSTOMER_EMAIL?.trim() || site.email
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return { error: 'email' }

  const mission = currentMission()
  // the page speaks of one mission: it never collects for another
  if (mission.number !== missionPage.mission) return { error: 'unavailable' }
  const cite = text(data, 'cite') === 'yes'
  // SasPay does not give metadata back: the donor's consent to be named is kept in the description
  const consent = cite ? (lang === 'fr' ? ' (nom à citer)' : ' (donor may be named)') : ''
  const metadata = { program: 'impact', mission: String(mission.number), method, lang, cite: cite ? 'yes' : 'no' }

  if (method === 'mobile') {
    const mobile = missionDonation.mobile
    const network = text(data, 'network')
    if (!mobile.networks.some((n) => n.code === network)) return { error: 'network' }
    const phone = congoPhone(text(data, 'phone'))
    if (!phone) return { error: 'phone' }
    // counted only once the form is right: a typing mistake uses no attempt
    const tooMany = await mayStartPayment('mobile', phone)
    if (tooMany) return { error: tooMany }
    // one key per attempt, made by the form: a repeated submission cannot charge twice
    const idempotencyKey = isUuid(text(data, 'attempt')) ? text(data, 'attempt') : randomUUID()

    let checkoutUrl = ''
    try {
      const payment = await pushMobilePayment({
        amount, currency: mobile.currency, country: mobile.country, network,
        description: missionPaymentLabel(mission.number) + consent,
        customer: { firstName, lastName, email, phone },
        metadata, idempotencyKey,
      })
      await remember({ kind: 'mobile', id: payment.id, mission: mission.number })
      // the team's record: pending until SasPay's verification says SUCCESS
      await recordStart({
        source: 'saspay', saspay_id: payment.id, mission: mission.number, method: 'mobile', network,
        amount, currency: 'CDF', first_name: firstName, last_name: lastName, phone, cite, lang,
      })
      if (!payment.checkoutUrl) return { waiting: { attempt: idempotencyKey, instructions: payment.instructions } }
      checkoutUrl = payment.checkoutUrl
    } catch (error) {
      logError(error)
      if (error instanceof SaspayError) {
        if (error.status === 429 || error.status === 409) return { error: 'busy' }
        if (error.code === 'invalid_customer') return { error: 'phone' }
        if (error.code === 'invalid_method' || error.code === 'no_route_available' || error.code === 'missing_method') return { error: 'network' }
      }
      return { error: 'failed' }
    }
    redirect(checkoutUrl)
  }

  const phone = text(data, 'phone') ? congoPhone(text(data, 'phone')) ?? text(data, 'phone').replace(/[\s.()-]/g, '') : ''
  if (phone && !/^\+?\d{8,15}$/.test(phone)) return { error: 'phone' }
  const tooMany = await mayStartPayment('card', email)
  if (tooMany) return { error: tooMany }

  // back to the address the donor is on (production, preview or local)
  const h = await headers()
  const host = h.get('x-forwarded-host') ?? h.get('host')
  const origin = `${h.get('x-forwarded-proto') ?? (host?.startsWith('localhost') ? 'http' : 'https')}://${host}`

  let checkoutUrl: string
  try {
    const checkout = await createCheckout({
      amount,
      currency: rules.currency,
      description: getDictionary(lang).missionDonate.paymentDescription.replace('{n}', missionNumber(mission.number)) + consent,
      customerName: `${firstName} ${lastName}`,
      customerEmail: email,
      customerPhone: phone || undefined,
      returnUrl: `${origin}/${lang}${missionDonatePath}/thanks`,
      metadata,
    })
    await remember({ kind: 'card', id: checkout.id, mission: mission.number })
    await recordStart({
      source: 'saspay', saspay_id: checkout.id, mission: mission.number, method: 'card',
      amount, currency: 'USD', first_name: firstName, last_name: lastName, email, phone: phone || null, cite, lang,
    })
    checkoutUrl = checkout.checkout_url
  } catch (error) {
    logError(error)
    return { error: error instanceof SaspayError && error.status === 429 ? 'busy' : 'failed' }
  }
  redirect(checkoutUrl)
}

/**
 * State of the donor's mobile money payment, asked by the waiting screen every few seconds.
 * The payment is the one in the donor's cookie, never an id sent by the browser.
 */
export async function checkMissionPayment(): Promise<PaymentAnswer> {
  const ref = readDonationRef((await cookies()).get(donationCookie)?.value)
  if (!ref || ref.kind !== 'mobile' || !saspayEnabled) return { status: 'unknown' }
  // too many checks: the screen asks again later, SasPay is not called
  if (!(await mayCheckPayment(ref.id))) return { status: 'pending' }
  try {
    const { status, reference } = await verifyPayment(ref.id)
    if (status !== 'PENDING') after(() => settle(ref.id, status === 'SUCCESS' ? 'paid' : 'failed', { reference }))
    return status === 'SUCCESS' ? { status: 'paid', key: donationKey(ref.id) } : { status: status === 'PENDING' ? 'pending' : 'failed' }
  } catch (error) {
    logError(error)
    if (error instanceof SaspayError && error.status === 404) return { status: 'unknown' }
    // a 429 or a network hiccup: the screen simply asks again a little later
    return { status: 'pending' }
  }
}
