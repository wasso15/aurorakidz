'use client'

import { useActionState } from 'react'
import { Message, none } from '../AdminForms'
import { addDonation, deleteDonation, syncDonations } from './actions'

export function SyncButton({ mission }: { mission: number }) {
  const [state, action, pending] = useActionState(syncDonations, none)
  return (
    <form action={action} className="ad-sync">
      <input type="hidden" name="mission" value={mission} />
      <button type="submit" className="ad-bouton ad-ligne" disabled={pending}>{pending ? 'Synchronisation…' : 'Synchroniser avec SasPay'}</button>
      <Message state={state} />
    </form>
  )
}

export function DeleteButton({ id, label }: { id: string; label: string }) {
  return (
    <form action={deleteDonation} onSubmit={(e) => { if (!window.confirm(`Supprimer ce don (${label}) ?`)) e.preventDefault() }}>
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="ad-suppr" aria-label={`Supprimer le don ${label}`}>Supprimer</button>
    </form>
  )
}

const methods = [
  ['cash', 'Espèces'],
  ['transfer', 'Virement bancaire'],
  ['mobile', 'Mobile money (hors site)'],
  ['card', 'Carte (hors site)'],
  ['other', 'Autre'],
]

export function ManualForm({ mission, missions, today }: { mission: number; missions: number[]; today: string }) {
  const [state, action, pending] = useActionState(addDonation, none)
  const v = state.values ?? {}
  return (
    // a new key after each answer: the fields start again from what the answer gives back
    <form action={action} className="ad-carte ad-ajout" key={state.at ?? JSON.stringify(state.values ?? {})}>
      <h2>Ajouter un don reçu hors du site</h2>
      <p className="ad-aide">Espèces, virement, mobile money reçu directement… Il s’ajoute au montant collecté affiché sur la page de don.</p>
      <div className="ad-grille">
        <label>
          Montant
          <input name="amount" inputMode="decimal" required defaultValue={v.amount} placeholder="Ex. 100 ou 50000" />
        </label>
        <label>
          Devise
          <select name="currency" defaultValue={v.currency ?? 'USD'}>
            <option value="USD">USD</option>
            <option value="CDF">CDF</option>
          </select>
        </label>
        <label>
          Moyen
          <select name="method" defaultValue={v.method ?? 'cash'}>
            {methods.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <label>
          Reçu le
          <input type="date" name="receivedOn" required defaultValue={v.receivedOn ?? today} max={today} />
        </label>
        <label>
          Mission
          <select name="mission" defaultValue={v.mission ?? String(mission)}>
            {missions.map((n) => <option key={n} value={n}>Mission {String(n).padStart(2, '0')}</option>)}
          </select>
        </label>
        <label>
          Référence <span>(facultatif)</span>
          <input name="reference" maxLength={120} defaultValue={v.reference} placeholder="N° de reçu, de virement…" />
        </label>
        <label>
          Prénom <span>(facultatif)</span>
          <input name="firstName" maxLength={60} defaultValue={v.firstName} autoComplete="off" />
        </label>
        <label>
          Nom <span>(facultatif)</span>
          <input name="lastName" maxLength={60} defaultValue={v.lastName} autoComplete="off" />
        </label>
        <label>
          Téléphone <span>(facultatif)</span>
          <input name="phone" type="tel" maxLength={30} defaultValue={v.phone} autoComplete="off" />
        </label>
        <label>
          Email <span>(facultatif)</span>
          <input name="email" type="email" maxLength={254} defaultValue={v.email} autoComplete="off" />
        </label>
        <label className="ad-large">
          Note <span>(facultatif)</span>
          <textarea name="note" rows={2} maxLength={1000} defaultValue={v.note} />
        </label>
        <label className="ad-case ad-large">
          <input type="checkbox" name="cite" value="yes" defaultChecked={v.cite === 'yes'} />
          Le donateur accepte d’être cité parmi les donateurs
        </label>
      </div>
      <Message state={state} />
      <button type="submit" className="ad-bouton" disabled={pending}>{pending ? 'Enregistrement…' : 'Ajouter le don'}</button>
    </form>
  )
}
