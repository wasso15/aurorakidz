import Link from 'next/link'
import { missionPage } from '../../content/missionPage'
import { missionDonation, missionPaymentPattern, missions } from '../../content/tour'
import { requireAdmin } from '../../lib/adminAuth'
import { exchangeRate, type ExchangeRate } from '../../lib/currency'
import { donationsEnabled, listDonations, type Donation } from '../../lib/donations'
import { missionTotals, saspayEnabled } from '../../lib/saspay'
import { AdminShell, Setup } from '../AdminShell'
import { DeleteButton, ManualForm, SyncButton } from './DonationForms'

type Props = { searchParams: Promise<{ mission?: string; statut?: string }> }

const networkNames: Record<string, string> = Object.fromEntries(missionDonation.mobile.networks.map((n) => [n.code, n.name]))
const methodNames: Record<string, string> = { mobile: 'Mobile money', card: 'Carte', cash: 'Espèces', transfer: 'Virement', other: 'Autre' }
const statusNames: Record<string, string> = { paid: 'Payé', pending: 'En attente', failed: 'Échoué' }
const filters = [['', 'Tous'], ['paid', 'Payés'], ['pending', 'En attente'], ['failed', 'Échoués']] as const

const money = (amount: number, currency: string) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency, maximumFractionDigits: currency === 'CDF' ? 0 : 2 }).format(amount)
const date = (iso: string | null) => (iso ? new Intl.DateTimeFormat('fr-FR', { dateStyle: 'short', timeStyle: 'short', timeZone: 'Africa/Kinshasa' }).format(new Date(iso)) : '')
const day = (iso: string | null) => (iso ? new Intl.DateTimeFormat('fr-FR', { dateStyle: 'short', timeZone: 'UTC' }).format(new Date(iso)) : '')

/** Per currency, summed in cents. */
function sum(rows: Donation[]) {
  const cents: Record<string, number> = {}
  for (const r of rows) cents[r.currency] = (cents[r.currency] ?? 0) + Math.round(Number(r.amount) * 100)
  return { CDF: (cents.CDF ?? 0) / 100, USD: (cents.USD ?? 0) / 100 }
}

/** Both currencies, then everything in dollars at the display rate. */
function Amounts({ totals, rate }: { totals: { CDF: number; USD: number } | null; rate: ExchangeRate | null }) {
  if (!totals) return <p className="ad-somme">—</p>
  return (
    <p className="ad-somme">
      <span>{money(totals.CDF, 'CDF')}</span>
      <span>{money(totals.USD, 'USD')}</span>
      {rate ? <em>≈ {money(totals.USD + totals.CDF / rate.cdfPerUsd, 'USD')} en tout</em> : null}
    </p>
  )
}

/** The team's view of every donation: online ones (SasPay) and the ones received outside the site. */
export default async function DonationsPage({ searchParams }: Props) {
  await requireAdmin()
  if (!donationsEnabled) return <Setup missing={['SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY']} />

  const params = await searchParams
  const numbers = missions.map((m) => m.number)
  const mission = numbers.includes(Number(params.mission)) ? Number(params.mission) : missionPage.mission
  const statut = filters.some(([f]) => f === params.statut) ? params.statut ?? '' : ''

  const [all, online, rate] = await Promise.all([
    listDonations().catch((error) => {
      console.error('[admin] list:', error instanceof Error ? error.message : error)
      return null
    }),
    missionTotals({
      metadata: { program: 'impact', mission: String(mission) },
      description: missionPaymentPattern(mission),
      cardCurrency: missionDonation.card.currency,
      mobileCurrency: missionDonation.mobile.currency,
    }),
    exchangeRate(),
  ])

  const ofMission = (all ?? []).filter((d) => d.mission === mission)
  const manual = sum(ofMission.filter((d) => d.source === 'manual' && d.status === 'paid'))
  const onlineTotals = online ? { CDF: online.totals.CDF ?? 0, USD: online.totals.USD ?? 0 } : null
  const shown = onlineTotals ? { CDF: onlineTotals.CDF + manual.CDF, USD: onlineTotals.USD + manual.USD + (mission === missionPage.mission ? missionPage.offlineUsd : 0) } : null
  const pending = ofMission.filter((d) => d.status === 'pending').length
  const rows = statut ? ofMission.filter((d) => d.status === statut) : ofMission
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Kinshasa' })
  const link = (changes: Record<string, string>) => {
    const q = new URLSearchParams({ mission: String(mission), ...(statut ? { statut } : {}), ...changes })
    for (const [k, v] of [...q.entries()]) if (!v) q.delete(k)
    return `/admin/donations?${q}`
  }

  return (
    <AdminShell current="/admin/donations">
      <header className="ad-tete">
        <div>
          <p className="ad-sur">Dons</p>
          <h1>Mission {String(mission).padStart(2, '0')}</h1>
        </div>
        <nav className="ad-missions" aria-label="Missions">
          {numbers.map((n) => <Link key={n} href={`/admin/donations?mission=${n}`} className={n === mission ? 'actif' : ''} aria-current={n === mission ? 'page' : undefined}>Mission {String(n).padStart(2, '0')}</Link>)}
        </nav>
      </header>

      {all === null ? <p className="ad-msg ad-erreur">Supabase ne répond pas : la liste n’a pas pu être chargée. Vérifiez SUPABASE_URL, la clé et que la table existe.</p> : null}

      <section className="ad-chiffres" aria-label="Montants">
        <div className="ad-carte">
          <h2>En ligne (SasPay)</h2>
          <Amounts totals={onlineTotals} rate={rate} />
          <p className="ad-aide">{saspayEnabled ? (online ? `${online.count} paiement${online.count > 1 ? 's' : ''} réussi${online.count > 1 ? 's' : ''}, selon SasPay` : 'SasPay ne répond pas pour le moment') : 'SasPay n’est pas configuré'}</p>
        </div>
        <div className="ad-carte">
          <h2>Hors du site</h2>
          <Amounts totals={manual} rate={rate} />
          <p className="ad-aide">Dons ajoutés ici à la main</p>
        </div>
        <div className="ad-carte ad-total">
          <h2>Affiché sur la page de don</h2>
          <Amounts totals={shown} rate={rate} />
          <p className="ad-aide">{pending ? `${pending} don${pending > 1 ? 's' : ''} en ligne en attente de confirmation (non comptés)` : 'Aucun don en attente'}</p>
        </div>
      </section>

      <section className="ad-outils">
        <SyncButton mission={mission} />
        <a className="ad-bouton ad-ligne" href={`/admin/donations/export?mission=${mission}`} download>Exporter en CSV</a>
      </section>

      <ManualForm mission={mission} missions={numbers} today={today} />

      <section className="ad-carte ad-liste">
        <div className="ad-liste-tete">
          <h2>Dons enregistrés <span>({rows.length})</span></h2>
          <nav className="ad-filtres" aria-label="Filtrer par statut">
            {filters.map(([f, label]) => <Link key={f} href={link({ statut: f })} className={f === statut ? 'actif' : ''}>{label}</Link>)}
          </nav>
        </div>
        {rows.length === 0 ? (
          <p className="ad-vide">Aucun don pour l’instant. Les dons en ligne s’enregistrent dès qu’ils commencent ; « Synchroniser avec SasPay » rapatrie ceux d’avant.</p>
        ) : (
          <div className="ad-tableau">
            <table>
              <thead>
                <tr><th>Date</th><th>Donateur</th><th>Moyen</th><th className="ad-num">Montant</th><th>Statut</th><th>Référence / note</th><th><span className="ad-cache">Actions</span></th></tr>
              </thead>
              <tbody>
                {rows.map((d) => {
                  const who = [d.first_name, d.last_name].filter(Boolean).join(' ')
                  const amount = money(Number(d.amount), d.currency)
                  return (
                    <tr key={d.id} className={`st-${d.status}`}>
                      <td>{d.source === 'manual' ? day(d.received_on ?? d.paid_at) : date(d.created_at)}</td>
                      <td>
                        {who || <span className="ad-gris">Anonyme</span>}
                        {d.cite ? <span className="ad-pastille" title="Accepte d’être cité">cité</span> : null}
                        {d.phone || d.email ? <small>{[d.phone, d.email].filter(Boolean).join(' · ')}</small> : null}
                      </td>
                      <td>
                        {methodNames[d.method] ?? d.method}{d.network ? ` · ${networkNames[d.network] ?? d.network}` : ''}
                        <small>{d.source === 'manual' ? 'Hors du site' : 'En ligne'}</small>
                      </td>
                      <td className="ad-num">{amount}{d.currency === 'CDF' && rate ? <small>≈ {money(Number(d.amount) / rate.cdfPerUsd, 'USD')}</small> : null}</td>
                      <td><span className={`ad-statut ${d.status}`}>{statusNames[d.status]}</span></td>
                      <td className="ad-ref">{d.reference}{d.note ? <small>{d.note}</small> : null}</td>
                      <td>{d.source === 'manual' ? <DeleteButton id={d.id} label={`${amount}${who ? `, ${who}` : ''}`} /> : null}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <p className="ad-aide">{rate ? `Conversion en dollars : 1 $ = ${new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 }).format(rate.cdfPerUsd)} FC (${rate.source === 'manual' ? 'taux fixe' : rate.source === 'auto' ? `taux du jour${rate.date ? ` du ${day(rate.date)}` : ''}` : 'taux du fichier missionPage.ts'}). ` : 'Aucun taux de change disponible : les montants restent dans leur devise. '}<Link href="/admin/settings">Modifier dans Réglages</Link></p>
    </AdminShell>
  )
}
