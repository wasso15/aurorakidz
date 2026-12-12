'use client'

import { useActionState } from 'react'
import { login, saveExchangeRate } from './actions'
import type { AdminState } from './form'

export const none: AdminState = {}

export function Message({ state }: { state: AdminState }) {
  if (state.error) return <p className="ad-msg ad-erreur" role="alert">{state.error}</p>
  if (state.done) return <p className="ad-msg ad-ok" role="status">{state.done}</p>
  return null
}

export function LoginForm() {
  const [state, action, pending] = useActionState(login, none)
  return (
    <form action={action} className="ad-carte ad-login">
      <h1>Espace dons</h1>
      <p>Réservé à l’équipe Aurora Kidz.</p>
      <label>
        Mot de passe
        <input type="password" name="password" required autoComplete="current-password" autoFocus />
      </label>
      <Message state={state} />
      <button type="submit" className="ad-bouton" disabled={pending}>{pending ? 'Vérification…' : 'Entrer'}</button>
    </form>
  )
}

export function RateForm({ mode, cdfPerUsd }: { mode: 'auto' | 'manual'; cdfPerUsd: number | null }) {
  const [state, action, pending] = useActionState(saveExchangeRate, none)
  const v = state.values ?? {}
  return (
    <form action={action} className="ad-carte ad-ajout" key={state.at ?? 'taux'}>
      <h2>Taux de change</h2>
      <p className="ad-aide">Sert à afficher en dollars les montants en francs congolais (montant collecté, montants du formulaire). Les dons restent payés et enregistrés dans leur devise.</p>
      <label className="ad-case">
        <input type="radio" name="mode" value="auto" defaultChecked={(v.mode ?? mode) === 'auto'} />
        Suivre le taux du jour (mis à jour automatiquement)
      </label>
      <label className="ad-case">
        <input type="radio" name="mode" value="manual" defaultChecked={(v.mode ?? mode) === 'manual'} />
        Utiliser un taux fixe
      </label>
      <label className="ad-taux">
        Francs congolais pour 1 $ <span>(taux fixe)</span>
        <input name="cdfPerUsd" inputMode="decimal" defaultValue={v.cdfPerUsd ?? (cdfPerUsd ? String(cdfPerUsd) : '')} placeholder="Ex. 2850" />
      </label>
      <Message state={state} />
      <button type="submit" className="ad-bouton" disabled={pending}>{pending ? 'Enregistrement…' : 'Enregistrer'}</button>
    </form>
  )
}
