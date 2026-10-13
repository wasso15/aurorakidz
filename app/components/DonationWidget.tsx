'use client'

import { useState } from 'react'
import { ArrowIcon } from './icons'

export type DonationLabels = {
  monthly: string; once: string; custom: string; submit: string; methodsSoon: string; methods: string[]
  note: string; mailBody: string; frequencyLabel: string; amountLabel: string
}

const AMOUNTS = [5, 15, 50, 100]

/**
 * Donation form. Online payment is not connected yet: the button opens an email to the
 * team with the chosen amount and frequency. `mailto` already carries the subject.
 */
export function DonationWidget({ labels, mailto, id }: { labels: DonationLabels; mailto: string; id?: string }) {
  const [monthly, setMonthly] = useState(true)
  const [amount, setAmount] = useState(15)
  const [custom, setCustom] = useState('')

  const chosen = custom ? Number(custom) : amount
  const body = labels.mailBody.replace('{amount}', String(chosen || amount)).replace('{frequency}', (monthly ? labels.monthly : labels.once).toLowerCase())

  return (
    <div className="guichet" id={id}>
      <div className="bascule" role="group" aria-label={labels.frequencyLabel}>
        <button type="button" className={monthly ? 'actif' : undefined} aria-pressed={monthly} onClick={() => setMonthly(true)}>{labels.monthly}</button>
        <button type="button" className={monthly ? undefined : 'actif'} aria-pressed={!monthly} onClick={() => setMonthly(false)}>{labels.once}</button>
      </div>
      <div className="montants" role="group" aria-label={labels.amountLabel}>
        {AMOUNTS.map((a) => {
          const active = !custom && amount === a
          return (
            <button key={a} type="button" className={active ? 'actif' : undefined} aria-pressed={active} onClick={() => { setAmount(a); setCustom('') }}>
              {a} $
            </button>
          )
        })}
      </div>
      <label className="libre">
        <input type="number" min={1} inputMode="numeric" placeholder={labels.custom} aria-label={labels.custom} value={custom} onChange={(e) => setCustom(e.target.value)} />
        <span>$</span>
      </label>
      <a className="btn btn-carmin" href={`${mailto}&body=${encodeURIComponent(body)}`}>
        {labels.submit} <span className="ar"><ArrowIcon /></span>
      </a>
      <div className="moyens">
        <span>{labels.methodsSoon}</span>
        {labels.methods.map((m) => <span key={m} className="puce">{m}</span>)}
      </div>
      <p className="note">{labels.note}</p>
    </div>
  )
}
