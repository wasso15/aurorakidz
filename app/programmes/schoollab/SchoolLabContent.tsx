'use client'

import Link from 'next/link'
import { useReveal } from '../../components/useReveal'
import { PageHero } from '../../components/PageHero'

export function SchoolLabContent() {
  useReveal()

  const steps = [
    { n: '01', title: 'Diagnostic', desc: 'Évaluer les besoins numériques de l\'établissement.' },
    { n: '02', title: 'Formation des enseignants', desc: 'Renforcer leurs compétences numériques et pédagogiques.' },
    { n: '03', title: 'Formation des élèves', desc: 'Développer leur culture et leurs compétences numériques.' },
    { n: '04', title: 'Accompagnement', desc: 'Assurer un suivi pour favoriser une transformation durable.' },
  ]

  return (
    <div>
      <PageHero
        pill="🏫 Aurora SchoolLab"
        title="Transformer l'école par le numérique."
        subtitle="Aurora SchoolLab accompagne les établissements scolaires dans leur transformation numérique en formant les élèves, en renforçant les compétences des enseignants et en intégrant le numérique durablement."
      >
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <Link href="/ecoles" className="btn-primary" style={{ background: '#fff', color: 'var(--crimson)', fontWeight: 800 }}>
            Transformer mon école
          </Link>
          <Link href="/programmes" className="btn-outline">
            Voir les autres programmes
          </Link>
        </div>
      </PageHero>

      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14 reveal">
            <div className="pill mx-auto mb-4">✦ Le parcours</div>
            <h2 className="text-3xl lg:text-4xl font-900" style={{ fontFamily: 'var(--font-display)', color: '#1a1a1a' }}>
              Un parcours en quatre étapes.
            </h2>
            <p className="text-gray-500 mt-3 max-w-lg mx-auto">
              Public : écoles, directions et enseignants.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
            {steps.map((s, i) => (
              <div key={s.n} className={`reveal delay-${i * 100} rounded-2xl p-6`} style={{ background: '#fff', border: '1.5px solid #f0f0f0' }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-900 mb-4"
                  style={{ background: 'linear-gradient(135deg, var(--crimson), #8B0000)', color: '#fff' }}>
                  {s.n}
                </div>
                <div className="font-800 text-gray-900 mb-1">{s.title}</div>
                <div className="text-sm text-gray-500 leading-relaxed">{s.desc}</div>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div className="testimonial-card reveal p-7 max-w-2xl mx-auto text-center mb-14" style={{ background: 'var(--cream)', border: '1px solid #f0e8e8' }}>
            <p className="text-gray-700 text-sm leading-relaxed italic mb-4">
              "Le programme a transformé notre approche pédagogique. Les enseignants sont plus équipés, les élèves plus engagés. Un vrai changement de culture."
            </p>
            <div className="text-sm font-700 text-gray-900">Directeur, École primaire de Ngaliema</div>
            <div className="text-xs text-gray-400">Partenaire Aurora SchoolLab</div>
          </div>

          <div className="text-center">
            <Link href="/ecoles" className="btn-primary">Transformer mon école</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
