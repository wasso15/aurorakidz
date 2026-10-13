'use client'

import { useState, type FormEvent } from 'react'
import { ArrowIcon } from './icons'

export type SchoolFormLabels = {
  school: string; contact: string; email: string; phone: string; city: string; students: string; message: string
  optional: string; submit: string; sentTitle: string; sentText: string; again: string
}

/**
 * Support request from a school. There is no server behind the site yet: on submit, the
 * visitor's email app opens with the request written out, addressed to the team.
 */
export function SchoolForm({ labels, mailto, email }: { labels: SchoolFormLabels; mailto: string; email: string }) {
  const [sent, setSent] = useState(false)

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const line = (name: keyof SchoolFormLabels) => `${labels[name]} : ${String(data.get(name) ?? '').trim() || '—'}`
    const body = (['school', 'contact', 'email', 'phone', 'city', 'students', 'message'] as const).map(line).join('\n')
    window.location.href = `${mailto}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  if (sent) {
    return (
      <div className="merci" role="status">
        <h3>{labels.sentTitle}</h3>
        <p>{labels.sentText} <a href={`mailto:${email}`}>{email}</a>.</p>
        <button className="btn btn-ligne btn-sm" type="button" onClick={() => setSent(false)}>{labels.again}</button>
      </div>
    )
  }

  const optional = <small>({labels.optional})</small>
  return (
    <form className="champs" onSubmit={submit}>
      <label className="champ large">{labels.school}<input name="school" required autoComplete="organization" /></label>
      <label className="champ">{labels.contact}<input name="contact" required autoComplete="name" /></label>
      <label className="champ">{labels.email}<input name="email" type="email" required autoComplete="email" /></label>
      <label className="champ">{labels.phone}<input name="phone" type="tel" required autoComplete="tel" /></label>
      <label className="champ">{labels.city}<input name="city" required autoComplete="address-level2" /></label>
      <label className="champ large"><span>{labels.students} {optional}</span><input name="students" type="number" min={0} inputMode="numeric" /></label>
      <label className="champ large"><span>{labels.message} {optional}</span><textarea name="message" rows={4} /></label>
      <button className="btn btn-carmin" type="submit">{labels.submit} <span className="ar"><ArrowIcon /></span></button>
    </form>
  )
}
