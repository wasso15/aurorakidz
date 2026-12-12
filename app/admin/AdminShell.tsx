import Link from 'next/link'
import type { ReactNode } from 'react'
import { logout } from './actions'

/** The sections of the back-office. A new section of the site gets its line here. */
const sections = [
  { href: '/admin/donations', label: 'Dons' },
  { href: '/admin/settings', label: 'Réglages' },
]

/** Frame of every admin page once signed in: the sections, then the page. */
export function AdminShell({ current, children }: { current: string; children: ReactNode }) {
  return (
    <>
      <header className="ad-barre">
        <div className="ad-barre-in">
          <Link href="/admin" className="ad-marque">Aurora Kidz <span>Administration</span></Link>
          <nav aria-label="Sections">
            {sections.map((s) => <Link key={s.href} href={s.href} className={s.href === current ? 'actif' : ''} aria-current={s.href === current ? 'page' : undefined}>{s.label}</Link>)}
          </nav>
          <form action={logout}><button type="submit" className="ad-lien">Se déconnecter</button></form>
        </div>
      </header>
      <main className="ad-page">{children}</main>
    </>
  )
}

/** Shown when a variable is missing. */
export function Setup({ missing }: { missing: string[] }) {
  return (
    <main className="ad-page ad-etroit">
      <div className="ad-carte">
        <h1>Administration : à configurer</h1>
        <p>Ajoutez ces variables d’environnement (Vercel → Settings → Environment Variables, ou <code>.env.local</code>), puis redéployez :</p>
        <ul>{missing.map((m) => <li key={m}><code>{m}</code></li>)}</ul>
        <p className="ad-aide">Le mot de passe doit faire au moins 12 caractères. Les tables se créent avec les fichiers de <code>supabase/migrations/</code>, dans l’ordre.</p>
      </div>
    </main>
  )
}
