import { requireAdmin } from '../../lib/adminAuth'
import { exchangeRate, liveRate } from '../../lib/currency'
import { getSetting } from '../../lib/settings'
import { dbEnabled } from '../../lib/supabase'
import { RateForm } from '../AdminForms'
import { AdminShell, Setup } from '../AdminShell'

const rate = (n: number) => new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 }).format(n)
const day = (iso?: string) => (iso ? new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso)) : '')

/** Settings of the whole site. First one: the exchange rate used to show francs in dollars. */
export default async function SettingsPage() {
  await requireAdmin()
  if (!dbEnabled) return <Setup missing={['SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY']} />
  const [setting, live, used] = await Promise.all([getSetting('exchange_rate'), liveRate(), exchangeRate()])

  return (
    <AdminShell current="/admin/settings">
      <header className="ad-tete">
        <div>
          <p className="ad-sur">Réglages</p>
          <h1>Réglages du site</h1>
        </div>
      </header>
      <section className="ad-chiffres ad-deux" aria-label="Taux">
        <div className="ad-carte ad-total">
          <h2>Taux utilisé sur le site</h2>
          <p className="ad-somme"><span>{used ? `1 $ = ${rate(used.cdfPerUsd)} FC` : '—'}</span></p>
          <p className="ad-aide">{used ? (used.source === 'manual' ? 'Taux fixe choisi ici' : used.source === 'auto' ? 'Taux du jour' : 'Taux du fichier missionPage.ts (aucune source en ligne ne répond)') : 'Aucun taux : les montants restent dans leur devise'}</p>
        </div>
        <div className="ad-carte">
          <h2>Taux du jour</h2>
          <p className="ad-somme"><span>{live ? `1 $ = ${rate(live.cdfPerUsd)} FC` : '—'}</span></p>
          <p className="ad-aide">{live ? `Source publique gratuite${live.date ? `, ${day(live.date)}` : ''}. Relu toutes les 6 heures.` : 'Aucune source ne répond pour le moment.'}</p>
        </div>
      </section>
      <RateForm mode={setting?.mode ?? 'auto'} cdfPerUsd={setting?.cdfPerUsd ?? null} />
    </AdminShell>
  )
}
