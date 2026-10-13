import Link from 'next/link'

const cols: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: 'Programmes',
    links: [
      { label: 'Aurora Kidz Bootcamp', href: '/programmes/bootcamp' },
      { label: 'Aurora Kidz Impact', href: '/programmes/impact' },
      { label: 'Aurora SchoolLab', href: '/programmes/schoollab' },
      { label: 'Partenaires', href: '/a-propos#partenaires' },
    ],
  },
  {
    title: 'Organisation',
    links: [
      { label: 'À propos', href: '/a-propos' },
      { label: 'Notre impact', href: '/impact' },
      { label: 'Actualités', href: '/actualites' },
      { label: 'Notre équipe', href: '/a-propos#equipe' },
    ],
  },
  {
    title: 'Agir',
    links: [
      { label: 'Inscrire mon enfant', href: '/programmes/bootcamp' },
      { label: 'Soutenir un enfant', href: '/#donate' },
      { label: 'Transformer mon école', href: '/ecoles' },
      { label: 'Devenir partenaire', href: '/a-propos#partenaires' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'Nous contacter', href: '/ecoles#formulaire' },
      { label: 'FAQ', href: '/programmes/bootcamp#faq' },
      { label: 'Newsletter', href: '#newsletter' },
      { label: 'Politique de confidentialité', href: '#' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="bg-gray-950 text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-900 text-sm"
                style={{ background: 'var(--crimson)' }}>A</div>
              <span className="font-900 text-xl text-white" style={{ fontFamily: 'var(--font-display)' }}>
                Aurora Kidz
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Construire une génération numérique inclusive. Kinshasa, République démocratique du Congo.
            </p>
            <div className="text-sm text-gray-500">
              <div className="font-600 text-gray-300 mb-2">Contact</div>
              <div className="mb-1">hello@aurorakidz.cd</div>
              <div>Kinshasa, RDC</div>
            </div>
          </div>

          {/* Nav columns */}
          {cols.map(col => (
            <div key={col.title}>
              <div className="font-700 text-white text-sm mb-5 tracking-wide">{col.title}</div>
              <ul className="flex flex-col gap-3">
                {col.links.map(link => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div id="newsletter" className="py-8 border-y mb-8" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
          <div className="flex flex-col sm:flex-row items-center gap-4 max-w-md">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="flex-1 rounded-full px-5 py-2.5 text-sm bg-white/8 border border-white/12 text-white placeholder-gray-500 outline-none focus:border-red-500 w-full"
            />
            <button className="btn-primary text-sm flex-shrink-0" style={{ padding: '0.6rem 1.5rem' }}>
              S'inscrire
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600">
          <span>© 2025 Aurora Kidz — Tous droits réservés. Kinshasa, RDC.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-300 transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
