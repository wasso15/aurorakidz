'use client'

import Image from 'next/image'
import { startTransition, useActionState, useEffect, useRef, useState, type ReactNode } from 'react'
import { checkMissionPayment, startMissionDonation, type DonationError, type DonationState, type PaymentCheck } from '../[lang]/donate/actions'
import { trackDonation, trackPixel } from './MetaPixel'
import type { missionDonation as Config, PaymentMethod } from '../content/tour'
import type { MissionPageTexts } from '../i18n/fr-mission'
import type { FeeTier } from '../lib/saspay'

type Labels = MissionPageTexts['form']
type Networks = readonly { code: string; name: string }[]
type Rules = Omit<(typeof Config)['mobile'], 'networks'> & { networks: Networks }
type Step = 'amount' | 'phone' | 'person'

/** Seconds between two checks of the payment, and how long the screen keeps checking. */
const pollEvery = 4
const pollFor = 180

/** First two digits of the numbers of each network, and its logo (public/mission). */
const brands: Record<string, { logo: string; prefixes: string[] }> = {
  airtel_cd: { logo: '/mission/airtel.png', prefixes: ['97', '98', '99'] },
  orange_cd: { logo: '/mission/orange.png', prefixes: ['84', '85', '89'] },
  vodacom_cd: { logo: '/mission/mpesa.png', prefixes: ['81', '82', '83'] },
  afrimoney_cd: { logo: '/mission/afrimoney.png', prefixes: ['90'] },
}

/** A network's logo; its name is always written next to it, so the picture says nothing more. */
const Logo = ({ code, size }: { code: string; size: number }) => (brands[code] ? <Image className="fd-logo" src={brands[code].logo} alt="" width={size} height={size} /> : null)

const showPhone = (d: string) => [d.slice(0, 2), d.slice(2, 5), d.slice(5, 9)].filter(Boolean).join(' ')
const stepOf: Partial<Record<DonationError, Step>> = { amount: 'amount', phone: 'phone', network: 'phone', name: 'person', email: 'person' }

const Icon = ({ d, size = 18 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
)
const phoneIcon = 'M8.5 2.5h7a2.5 2.5 0 0 1 2.5 2.5v14a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 6 19V5a2.5 2.5 0 0 1 2.5-2.5zM10.5 18.5h3'
const cardIcon = 'M5 5h14a2.5 2.5 0 0 1 2.5 2.5v9A2.5 2.5 0 0 1 19 19H5a2.5 2.5 0 0 1-2.5-2.5v-9A2.5 2.5 0 0 1 5 5zM2.5 10h19'

/**
 * Donation to the mission, in three steps (two by card). Mobile money (Congolese francs): the request
 * arrives on the donor's phone and the form waits for the confirmation. Card (US dollars): the server
 * opens the SasPay payment page. Each step is checked here, and everything again on the server.
 */
export function MissionDonationForm({ lang, labels: t, config, enabled, sandbox, mailto, thanksHref, fees, cdfPerUsd = null }: {
  lang: string; labels: Labels; config: { mobile: Rules; card: (typeof Config)['card'] }
  enabled: boolean; sandbox: boolean; mailto: string; thanksHref: string; fees: Record<string, FeeTier[]> | null
  /** Francs for one dollar: amounts in francs also show their value in dollars. Display only. */
  cdfPerUsd?: number | null
}) {
  const [state, send, pending] = useActionState<DonationState, FormData>(startMissionDonation.bind(null, lang), {})
  const [method, setMethod] = useState<PaymentMethod>('mobile')
  const [index, setIndex] = useState(0)
  const [amount, setAmount] = useState<number>(config.mobile.amounts[1])
  const [custom, setCustom] = useState('')
  const [phone, setPhone] = useState('')
  const [picked, setPicked] = useState('')
  const [first, setFirst] = useState('')
  const [last, setLast] = useState('')
  const [email, setEmail] = useState('')
  const [cite, setCite] = useState(false)
  const [error, setError] = useState<DonationError | ''>('')
  const [closed, setClosed] = useState('')
  // a second press before the answer is ignored; each new attempt has its own key (Idempotency-Key)
  const busy = useRef(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)
  // the side the next step comes from: forward from the right, back from the left
  const [way, setWay] = useState<'' | 'avance' | 'recule'>('')

  const mobile = method === 'mobile'
  const steps: Step[] = mobile ? ['amount', 'phone', 'person'] : ['amount', 'person']
  const step = steps[Math.min(index, steps.length - 1)]

  // the server's answer: back to the step that holds the mistake
  const [seen, setSeen] = useState(state)
  if (seen !== state) {
    setSeen(state)
    setError(state.error ?? '')
    const at = state.error ? steps.indexOf(stepOf[state.error] ?? step) : -1
    if (at >= 0) setIndex(at)
  }
  useEffect(() => { busy.current = false }, [state])
  useEffect(() => { if (moved.current) heading.current?.focus() }, [index])

  const rules = config[method]
  // ≈ value in dollars of an amount in francs, rounded to the dollar from 10 $ up
  const inUsd = (n: number) => mobile && cdfPerUsd && n > 0
    ? '≈ ' + new Intl.NumberFormat(lang, { style: 'currency', currency: 'USD', maximumFractionDigits: n / cdfPerUsd < 10 ? 2 : 0, minimumFractionDigits: 0 }).format(n / cdfPerUsd)
    : ''
  const money = (n: number) => new Intl.NumberFormat(lang, { style: 'currency', currency: rules.currency, minimumFractionDigits: 0, maximumFractionDigits: mobile ? 0 : 2 }).format(n)
  const chosen = custom ? Number(custom) : amount
  const networks = config.mobile.networks
  const found = networks.find((n) => brands[n.code]?.prefixes.includes(phone.slice(0, 2)))
  const network = networks.find((n) => n.code === picked) ?? found
  const tier = network ? fees?.[network.code]?.find((f) => chosen >= f.min && (f.max === null || chosen <= f.max)) : undefined
  const fee = tier ? Math.ceil(Math.max(chosen * tier.percent / 100 + tier.fixed, tier.minFee)) : null
  const amountText = chosen ? money(chosen) : '—'
  // for Meta: in dollars when the rate is known, so that every donation is counted in one currency
  const pixelValue = mobile && cdfPerUsd ? { value: chosen / cdfPerUsd, currency: 'USD' } : { value: chosen, currency: rules.currency }
  const name = network?.name ?? ''

  if (!enabled) {
    return (
      <div className="fd" id="give">
        <p className="fd-txt">{t.closed}</p>
        <a className="m-btn m-carmin fd-large" href={mailto}>{t.contact}</a>
      </div>
    )
  }

  if (state.waiting && state.waiting.attempt !== closed) {
    return (
      <Waiting
        key={state.waiting.attempt}
        t={t}
        text={t.waitText.replace('{amount}', amountText).replace('{phone}', `+243 ${showPhone(phone)}`).replace('{network}', name)}
        paid={`${t.paidText.replace('{amount}', amountText)} ${cite ? t.cited : t.anonymous}`}
        name={first.trim()}
        instructions={state.waiting.instructions}
        thanksHref={thanksHref}
        onClose={() => setClosed(state.waiting!.attempt)}
        onPaid={(key) => trackDonation(key, pixelValue.value, pixelValue.currency)}
      />
    )
  }

  function check(): DonationError | '' {
    if (step === 'amount') return chosen >= rules.min && chosen <= rules.max ? '' : 'amount'
    if (step === 'phone') return !/^[1-9]\d{8}$/.test(phone) ? 'phone' : network ? '' : 'network'
    if (!first.trim() || !last.trim()) return 'name'
    // by mobile money no email is asked (see actions.ts)
    return mobile || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? '' : 'email'
  }

  function forward() {
    const wrong = check()
    setError(wrong)
    if (wrong) return
    moved.current = true
    setWay('avance')
    if (index < steps.length - 1) return setIndex(index + 1)
    if (busy.current) return
    busy.current = true
    const data = new FormData()
    const values = { method, amount: String(chosen), firstName: first, lastName: last, email: mobile ? '' : email, cite: cite ? 'yes' : 'no', attempt: crypto.randomUUID(), ...(mobile ? { phone: `+243${phone}`, network: network?.code ?? '' } : {}) }
    for (const [key, value] of Object.entries(values)) data.set(key, value)
    trackPixel('InitiateCheckout', { value: Math.round(pixelValue.value * 100) / 100, currency: pixelValue.currency })
    startTransition(() => send(data))
  }

  function pick(next: PaymentMethod) {
    setMethod(next)
    setAmount(config[next].amounts[1])
    setCustom('')
    setError('')
  }

  function typePhone(value: string) {
    let d = value.replace(/\D/g, '')
    if (d.startsWith('00243')) d = d.slice(5)
    else if (d.startsWith('243')) d = d.slice(3)
    if (d.startsWith('0')) d = d.slice(1)
    setPhone(d.slice(0, 9))
    if (error === 'phone' || error === 'network') setError('')
  }

  const bad = (...ids: DonationError[]) => (error && ids.includes(error) ? true : undefined)
  const badFirst = error === 'name' && !first.trim() ? true : undefined
  const badLast = error === 'name' && !last.trim() ? true : undefined
  const final = index >= steps.length - 1
  const note = final ? (mobile ? t.noteMobile : t.noteCard) : step === 'amount' ? t.noteAmount.replace('{amount}', amountText) : t.notePhone
  const label = pending ? (mobile ? t.sending : t.opening) : !final ? t.next : mobile ? t.submit.replace('{amount}', amountText) : t.submitCard

  return (
    <form className="fd" id="give" noValidate onSubmit={(e) => { e.preventDefault(); forward() }}>
      <div className="fd-tete">
        <h3 ref={heading} tabIndex={-1}>{t.titles[step]}</h3>
        <span>{t.step.replace('{n}', String(index + 1)).replace('{total}', String(steps.length))}</span>
      </div>
      <div className="fd-barre" aria-hidden="true">{steps.map((s, i) => <i key={s} className={i <= index ? 'fait' : undefined} />)}</div>

      <div key={step} className={`fd-pas ${way}`}>
      {step === 'amount' ? (
        <>
          <div className="fd-moyen" role="group" aria-label={t.method}>
            <button type="button" aria-pressed={mobile} onClick={() => pick('mobile')}><Icon d={phoneIcon} />{t.mobile}</button>
            <button type="button" aria-pressed={!mobile} onClick={() => pick('card')}><Icon d={cardIcon} />{t.card}</button>
          </div>
          <p className="fd-aide centre-txt">{mobile ? t.mobileHint : t.cardHint}</p>
          <div className="fd-quatre" role="group" aria-label={t.amount}>
            {rules.amounts.map((a) => (
              <button key={a} type="button" className="fd-montant" aria-pressed={!custom && amount === a} onClick={() => { setAmount(a); setCustom(''); setError('') }}>{money(a)}{inUsd(a) ? <small>{inUsd(a)}</small> : null}</button>
            ))}
          </div>
          <label className="fd-libre">
            <input inputMode="numeric" autoComplete="off" aria-label={t.custom} placeholder={t.custom} aria-invalid={bad('amount')} aria-describedby={error ? 'fd-erreur' : undefined} value={custom ? new Intl.NumberFormat(lang).format(Number(custom)) : ''} onChange={(e) => { setCustom(e.target.value.replace(/\D/g, '').slice(0, 9)); setError('') }} />
            <b>{rules.currency}</b>
          </label>
          {custom && inUsd(Number(custom)) ? <p className="fd-aide centre-txt fd-usd">{inUsd(Number(custom))}</p> : null}
        </>
      ) : step === 'phone' ? (
        <>
          <label className="fd-label" htmlFor="fd-tel">{t.phone}</label>
          <div className="fd-tel">
            <span>+243</span>
            <input id="fd-tel" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="81 234 5678" aria-invalid={bad('phone')} aria-describedby={error ? 'fd-erreur' : undefined} value={showPhone(phone)} onChange={(e) => typePhone(e.target.value)} />
            {network ? <em><Logo code={network.code} size={28} />{name}</em> : null}
          </div>
          <p className="fd-aide" aria-live="polite">{(picked && network ? t.netChosen : network ? t.netFound : t.netAsk).replace('{network}', name)}</p>
          <div className="fd-quatre" role="group" aria-label={t.network}>
            {networks.map((n) => (
              <button key={n.code} type="button" className="fd-reseau" aria-pressed={network?.code === n.code} onClick={() => { setPicked(n.code); if (error === 'network') setError('') }}>
                <Logo code={n.code} size={40} />{n.name}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="fd-deux">
            <label className="fd-champ"><span>{t.firstName}</span><input autoComplete="given-name" maxLength={60} aria-invalid={badFirst} aria-describedby={error ? 'fd-erreur' : undefined} value={first} onChange={(e) => { setFirst(e.target.value); setError('') }} /></label>
            <label className="fd-champ"><span>{t.lastName}</span><input autoComplete="family-name" maxLength={60} aria-invalid={badLast} aria-describedby={error ? 'fd-erreur' : undefined} value={last} onChange={(e) => { setLast(e.target.value); setError('') }} /></label>
            {mobile ? null : <label className="fd-champ large"><span>{t.email}</span><input type="email" autoComplete="email" maxLength={254} aria-invalid={bad('email')} aria-describedby={error ? 'fd-erreur' : undefined} value={email} onChange={(e) => { setEmail(e.target.value); setError('') }} /></label>}
          </div>
          <button type="button" role="switch" aria-checked={cite} className="fd-citer" onClick={() => setCite(!cite)}><span><b>{t.cite}</b>{t.citeNote}</span><i aria-hidden="true" /></button>
          <div className="fd-recap">
            <p><span>{t.yourGift}</span><b>{amountText}</b></p>
            {mobile && fee !== null && tier ? (
              <>
                <p><span>{t.fees.replace('{network}', name).replace('{percent}', new Intl.NumberFormat(lang).format(tier.percent))}</span><span>+ {money(fee)}</span></p>
                <p className="total"><b>{t.debited}</b><b>{money(chosen + fee)}</b></p>
              </>
            ) : mobile ? <p><span>{t.feesUnknown}</span></p> : null}
          </div>
        </>
      )}

      </div>

      {error ? <p className="fd-erreur" id="fd-erreur" role="alert">{t.errors[error].replace('{min}', money(rules.min)).replace('{max}', money(rules.max))}</p> : null}

      <div className="fd-actions">
        {index > 0 ? <button type="button" className="fd-retour" aria-label={t.back} disabled={pending} onClick={() => { moved.current = true; setWay('recule'); setIndex(index - 1); setError('') }}><Icon size={20} d="M19 12H5M11 6l-6 6 6 6" /></button> : null}
        <button type="submit" className="m-btn m-carmin fd-large" disabled={pending} aria-busy={pending}>{label}<Icon d="M5 12h14M13 6l6 6-6 6" /></button>
      </div>
      <p className="fd-aide centre-txt">{note}</p>
      {sandbox ? <p className="fd-aide centre-txt fd-test">{t.sandbox}</p> : null}
    </form>
  )
}

/** The request is on the donor's phone: checks every few seconds until the operator answers. */
function Waiting({ t, text, paid, name, instructions, thanksHref, onClose, onPaid }: {
  t: Labels; text: string; paid: string; name: string; instructions: string[]; thanksHref: string; onClose: () => void
  /** Once the payment is confirmed, with its anonymous reference (Meta Pixel). */
  onPaid: (key: string) => void
}) {
  const [status, setStatus] = useState<PaymentCheck | 'slow'>('pending')
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => title.current?.focus(), [status])

  useEffect(() => {
    let stopped = false
    let timer: ReturnType<typeof setTimeout>
    const started = Date.now()
    async function tick() {
      // a hidden tab does not ask: it checks again as soon as it is visible
      const hidden = document.visibilityState === 'hidden'
      const answer = hidden ? { status: 'pending' as const } : await checkMissionPayment().catch(() => ({ status: 'pending' as const }))
      if (stopped) return
      const result = answer.status
      if (result === 'paid' && 'key' in answer && answer.key) onPaid(answer.key)
      if (result === 'paid' || result === 'failed') setStatus(result)
      else if (result === 'unknown' || (!hidden && Date.now() - started > pollFor * 1000)) setStatus('slow')
      else timer = setTimeout(tick, pollEvery * 1000)
    }
    timer = setTimeout(tick, pollEvery * 1000)
    return () => { stopped = true; clearTimeout(timer) }
  }, [])

  const content: Record<string, { title: string; body: ReactNode; icon: string }> = {
    pending: {
      title: t.waitTitle, icon: phoneIcon,
      body: (
        <>
          <p>{text}</p>
          {instructions.length ? <ul>{instructions.map((i) => <li key={i}>{i}</li>)}</ul> : null}
          <div className="fd-attente" aria-hidden="true"><i /></div>
          <p className="fd-aide">{t.waiting}</p>
        </>
      ),
    },
    paid: { title: t.paidTitle.replace('{name}', name), icon: 'M5 12.5l4.5 4.5L19 7.5', body: <><p>{paid}</p><a className="m-btn m-carmin fd-large" href={thanksHref}>{t.receipt}</a></> },
    failed: { title: t.failedTitle, icon: 'M7 7l10 10M17 7L7 17', body: <><p>{t.failedText}</p><button type="button" className="m-btn m-carmin fd-large" onClick={onClose}>{t.retry}</button></> },
    slow: { title: t.slowTitle, icon: phoneIcon, body: <><p>{t.slowText}</p><a className="m-btn m-carmin fd-large" href={thanksHref}>{t.follow}</a></> },
  }
  const c = content[status] ?? content.slow

  return (
    <div className={`fd fd-etat ${status}`} id="give">
      <span key={status} className="fd-rond"><Icon size={34} d={c.icon} /></span>
      <h3 ref={title} tabIndex={-1}>{c.title}</h3>
      <div role="status">{c.body}</div>
      {status === 'pending' ? <button type="button" className="fd-lien" onClick={onClose}>{t.change}</button> : null}
    </div>
  )
}
