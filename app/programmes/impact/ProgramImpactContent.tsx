'use client'

import Link from 'next/link'
import { useReveal } from '../../components/useReveal'
import { PageHero } from '../../components/PageHero'

export function ProgramImpactContent() {
  useReveal()

  return (
    <div>
      <PageHero
        pill="🌟 Aurora Kidz Impact"
        title="Le numérique comme opportunité, pas comme privilège."
        subtitle="Aurora Kidz Impact permet aux enfants défavorisés et aux orphelins d'accéder à des formations et opportunités numériques auxquelles ils n'auraient pas nécessairement accès."
      >
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <Link href="/#donate" className="btn-primary" style={{ background: '#fff', color: 'var(--crimson)', fontWeight: 800 }}>
            Soutenir un enfant
          </Link>
          <Link href="/impact" className="btn-outline">
            Voir nos indicateurs d'impact
          </Link>
        </div>
      </PageHero>

      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6 mb-14">
            {[
              { icon: '🎯', title: 'Le problème', desc: 'Beaucoup d\'enfants ont du talent mais pas les moyens ni l\'accès aux outils numériques pour le développer.' },
              { icon: '🧭', title: 'Notre mission', desc: 'Offrir gratuitement des formations et un accompagnement numérique aux enfants vulnérables, avec dignité.' },
              { icon: '🤝', title: 'Les bénéficiaires', desc: 'Enfants défavorisés et orphelins accompagnés grâce aux dons, partenaires, sponsors et subventions.' },
            ].map((f, i) => (
              <div key={f.title} className={`rounded-2xl p-6 reveal delay-${i * 100}`} style={{ background: 'var(--cream)', border: '1.5px solid #f0e8e8' }}>
                <div className="text-3xl mb-3">{f.icon}</div>
                <div className="font-800 text-gray-900 mb-2">{f.title}</div>
                <div className="text-sm text-gray-500 leading-relaxed">{f.desc}</div>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center mb-14">
            <div className="reveal-left">
              <h2 className="text-2xl lg:text-3xl font-800 mb-3" style={{ fontFamily: 'var(--font-display)', color: '#1a1a1a' }}>
                Activités & besoins
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Les enfants accompagnés par Aurora Kidz Impact participent aux mêmes ateliers numériques que les autres programmes : initiation à la programmation, culture numérique, créativité et robotique — avec un encadrement individualisé.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Pour grandir, le programme a besoin de matériel informatique, de connectivité, de formateurs et de partenaires engagés à nos côtés.
              </p>
            </div>
            <div className="reveal-right">
              <div className="rounded-2xl p-6" style={{ background: '#fff', border: '1.5px solid #f0f0f0' }}>
                <div className="font-700 text-gray-900 mb-3">Partenaires & résultats</div>
                <p className="text-sm text-gray-500 leading-relaxed mb-3">
                  Les organisations et ONG partenaires du programme seront présentées ici au fur et à mesure des collaborations.
                </p>
                <Link href="/impact" className="text-sm font-700" style={{ color: 'var(--crimson)' }}>
                  Voir nos indicateurs d'impact →
                </Link>
              </div>
            </div>
          </div>

          {/* Testimonial */}
          <div className="testimonial-card reveal p-7 max-w-2xl mx-auto text-center mb-14" style={{ background: 'var(--cream)', border: '1px solid #f0e8e8' }}>
            <p className="text-gray-700 text-sm leading-relaxed italic mb-4">
              "L'impact sur les enfants vulnérables est remarquable. La dignité et la bienveillance avec lesquelles Aurora Kidz travaille font la différence."
            </p>
            <div className="text-sm font-700 text-gray-900">ONG partenaire internationale</div>
            <div className="text-xs text-gray-400">Partenaire Aurora Kidz Impact</div>
          </div>

          <div className="text-center">
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/#donate" className="btn-primary">Soutenir un enfant</Link>
              <Link href="/programmes" className="btn-outline" style={{ color: 'var(--crimson)', borderColor: 'var(--crimson)' }}>
                Voir les autres programmes
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
