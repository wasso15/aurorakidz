'use client'

import type { FormEvent } from 'react'

type Props = { label: string; cta: string; mailto: string; body: string }

/**
 * Newsletter sign-up. Until a mailing service is connected, it opens the visitor's
 * email app with a ready-made subscription request.
 */
export function Newsletter({ label, cta, mailto, body }: Props) {
  function subscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const email = String(new FormData(e.currentTarget).get('email') ?? '')
    window.location.href = `${mailto}&body=${encodeURIComponent(body.replace('{email}', email))}`
  }
  return (
    <form className="lettre" onSubmit={subscribe}>
      <input type="email" name="email" required autoComplete="email" placeholder={label} aria-label={label} />
      <button className="btn btn-soleil btn-sm" type="submit">{cta}</button>
    </form>
  )
}
