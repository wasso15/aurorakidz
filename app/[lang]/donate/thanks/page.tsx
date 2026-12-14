import type { Metadata } from 'next'
import { cookies } from 'next/headers'
import { notFound } from 'next/navigation'
import { after } from 'next/server'
import { missionNumber } from '../../../components/MissionDetails'
import { Accent, ButtonLink, Eyebrow, plain } from '../../../components/ui'
import { currentMission } from '../../../content/tour'
import { isLocale } from '../../../i18n/config'
import { getDictionary } from '../../../i18n/dictionaries'
import { PixelDonation } from '../../../components/MetaPixel'
import { exchangeRate } from '../../../lib/currency'
import { checkoutDetails, checkoutStatus, donationCookie, donationKey, readDonationRef, saspayEnabled, verifyPayment } from '../../../lib/saspay'
import { settle } from '../../../lib/donations'
import { mayCheckPayment } from '../../../lib/rateLimit'
import { href, mailto, missionDonatePath, site, siteOpen } from '../../../lib/site'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  // a personal page: kept out of search engines
  return { title: plain(getDictionary(lang).missionDonate.thanks.paid.title), robots: { index: false, follow: false } }
}

type Outcome = 'paid' | 'pending' | 'failed' | 'unknown'

/** Where SasPay sends the donor after paying. The payment is checked with SasPay, never assumed. */
export default async function MissionThanksPage({ params }: Props) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = getDictionary(lang)
  const th = dict.missionDonate.thanks

  const ref = readDonationRef((await cookies()).get(donationCookie)?.value)
  let outcome: Outcome = 'unknown'
  let amount = ''
  let reference = ''
  // the amount paid, for the Meta Pixel
  let paid: { value: number; currency: string } | null = null
  // the mission the donation was made for (kept with the payment), else the current one
  const number = ref?.mission || currentMission().number
  const format = (value: string | undefined, currency: string | undefined) => value && currency
    ? new Intl.NumberFormat(lang, { style: 'currency', currency, minimumFractionDigits: 0, maximumFractionDigits: currency === 'CDF' ? 0 : 2 }).format(Number(value))
    : ''
  if (ref && saspayEnabled && !(await mayCheckPayment(ref.id))) {
    // refreshed too often: SasPay is not asked again for now
    outcome = 'pending'
  } else if (ref && saspayEnabled) {
    try {
      // paid only if SasPay's verification of the transaction says SUCCESS
      const verdict = (status: string) => (status === 'SUCCESS' ? 'paid' : status === 'PENDING' ? 'pending' : 'failed') as Outcome
      if (ref.kind === 'mobile') {
        const payment = await verifyPayment(ref.id)
        outcome = verdict(payment.status)
        reference = payment.reference ?? ''
        amount = format(payment.requested_amount, payment.currency)
        if (outcome === 'paid' && payment.requested_amount && payment.currency) paid = { value: Number(payment.requested_amount), currency: payment.currency }
        if (outcome === 'paid' || outcome === 'failed') after(() => settle(ref.id, outcome as 'paid' | 'failed', { reference }))
      } else {
        const [status, details] = await Promise.all([checkoutStatus(ref.id), checkoutDetails(ref.id)])
        if (status.transaction_id) {
          const payment = await verifyPayment(status.transaction_id)
          outcome = verdict(payment.status)
          reference = payment.reference || status.transaction_reference || ''
          const paymentId = status.transaction_id
          if (outcome === 'paid' || outcome === 'failed') after(() => settle(ref.id, outcome as 'paid' | 'failed', { reference, paymentId }))
        } else {
          // no transaction yet: the donor has not paid (or the page closed); "PAID" alone is not proof
          outcome = status.status === 'EXPIRED' || status.status === 'CANCELLED' ? 'failed' : 'pending'
          if (outcome === 'failed') after(() => settle(ref.id, 'failed'))
        }
        amount = format(details.amount, details.currency)
        if (outcome === 'paid') paid = { value: Number(details.amount), currency: details.currency }
      }
    } catch (error) {
      console.error('[mission donation thanks]', error instanceof Error ? error.message : error)
    }
  }

  // counted in dollars when the rate is known, like on the form
  const rate = paid?.currency === 'CDF' ? await exchangeRate() : null
  const pixel = ref && paid && Number.isFinite(paid.value) ? (rate ? { value: paid.value / rate.cdfPerUsd, currency: 'USD' } : paid) : null
  const n = missionNumber(number)
  const donate = href(lang, missionDonatePath)
  const block = th[outcome]

  return (
    <div className="hero-don retour">
      {pixel && ref ? <PixelDonation id={donationKey(ref.id)} value={pixel.value} currency={pixel.currency} /> : null}
      <div className="wrap">
        <div className="centre">
          <Eyebrow>{dict.missionDonate.eyebrow.replace('{n}', n)}</Eyebrow>
          <h1><Accent text={block.title} /></h1>
          <p className="lede">
            {block.text.replace('{amount}', amount || th.yourDonation).replace('{n}', n)}
            {outcome === 'unknown' ? <> <a href={mailto(dict.missionDonate.mailSubject.replace('{n}', n))}>{site.email}</a>.</> : null}
          </p>
          {reference && outcome !== 'unknown' ? <p className="reference">{th.reference} : <b>{reference}</b></p> : null}
          <div className="cta">
            {outcome === 'pending' ? <ButtonLink href={`${donate}/thanks`} variant="soleil">{th.pending.refresh}</ButtonLink> : null}
            {outcome === 'failed' ? <ButtonLink href={`${donate}#give`} variant="soleil">{th.failed.retry}</ButtonLink> : null}
            <ButtonLink href={siteOpen ? href(lang, '/programs/impact') : donate} variant={outcome === 'paid' || outcome === 'unknown' ? 'soleil' : 'ligne'}>{siteOpen ? th.back : th.backToPage}</ButtonLink>
          </div>
        </div>
      </div>
    </div>
  )
}
