'use client'

import Link from 'next/link'
import { useReveal } from '../components/useReveal'
import { PageHero } from '../components/PageHero'

const programs = [
  {
    href: '/programmes/bootcamp',
    tag: 'Bootcamp',
    name: 'Aurora Kidz Bootcamp',
    sub: 'Apprendre. Créer. Explorer.',
    desc: 'Des vacances pour apprendre autrement : programmation, créativité numérique, intelligence artificielle, robotique, culture numérique et résolution de problèmes.',
    audience: '👶 Enfants',
    model: 'Programme payant',
    cta: 'Voir les sessions',
    featured: true,
    color: '#C41230',
    emoji: '💻',
    image: 'https://images.unsplash.com/photo-1620969910995-4bbe4eaa32c1?w=480&h=296&fit=crop&auto=format',
  },
  {
    href: '/programmes/impact',
    tag: 'Impact',
    name: 'Aurora Kidz Impact',
    sub: 'Le numérique comme opportunité, pas comme privilège.',
    desc: "Aurora Kidz Impact permet aux enfants défavorisés et aux orphelins d'accéder à des formations et opportunités numériques auxquelles ils n'auraient pas accès autrement.",
    audience: '🤲 Enfants vulnérables',
    model: 'Financé par les dons',
    cta: 'Soutenir un enfant',
    featured: false,
    color: '#8B0000',
    emoji: '🌟',
  },
  {
    href: '/programmes/schoollab',
    tag: 'SchoolLab',
    name: 'Aurora SchoolLab',
    sub: "Transformer l'école par le numérique.",
    desc: "Aurora SchoolLab accompagne les établissements scolaires dans leur transformation numérique en formant les élèves, en renforçant les compétences des enseignants et en intégrant le numérique durablement.",
    audience: '🏫 Écoles & enseignants',
    model: 'Programme institutionnel',
    cta: 'Transformer mon école',
    featured: false,
    color: '#D0021B',
    emoji: '🏫',
  },
]

export function ProgrammesContent() {
  useReveal()

  return (
    <div>
      <PageHero
        pill="✦ Nos programmes"
        title="Trois programmes, une même conviction."
        subtitle="Chaque programme répond à un besoin précis — former, inclure, transformer. Ensemble, ils construisent une génération numérique inclusive."
      />

      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {programs.map((p, i) => (
              <Link
                key={p.name}
                href={p.href}
                className={`program-card reveal delay-${i * 100} flex flex-col`}
                style={{
                  background: p.featured ? `linear-gradient(145deg, ${p.color}, #8B0000)` : '#fff',
                  border: p.featured ? 'none' : '1.5px solid #f0f0f0',
                  color: p.featured ? '#fff' : '#1a1a1a',
                  padding: '1.75rem',
                  boxShadow: p.featured ? '0 20px 60px rgba(208,2,27,0.28)' : '0 4px 20px rgba(0,0,0,0.04)',
                }}
              >
                <div className="rounded-xl mb-4 overflow-hidden" style={{ height: 148 }}>
                  {p.image ? (
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="h-full flex items-center justify-center"
                      style={{ background: p.featured ? 'rgba(255,255,255,0.1)' : 'linear-gradient(135deg,#fef2f2,#fee2e2)' }}>
                      <span className="text-5xl">{p.emoji}</span>
                    </div>
                  )}
                </div>

                <span className="text-xs font-700 tracking-widest uppercase mb-2"
                  style={{ color: p.featured ? 'rgba(255,255,255,0.6)' : 'var(--crimson)' }}>
                  {p.audience}
                </span>
                <h3 className="text-xl font-800 mb-1" style={{ fontFamily: 'var(--font-display)' }}>{p.name}</h3>
                <div className="text-xs font-700 italic mb-3"
                  style={{ color: p.featured ? 'rgba(255,255,255,0.7)' : '#999' }}>
                  {p.sub}
                </div>
                <p className="text-sm leading-relaxed mb-5 flex-1"
                  style={{ color: p.featured ? 'rgba(255,255,255,0.75)' : '#666' }}>
                  {p.desc}
                </p>
                <span className="text-xs font-700 tracking-widest uppercase mb-5"
                  style={{ color: p.featured ? 'rgba(255,255,255,0.6)' : '#999' }}>
                  {p.model}
                </span>

                <span
                  className="rounded-full py-2.5 text-sm font-700 transition-all text-center"
                  style={{
                    background: p.featured ? '#fff' : 'transparent',
                    color: 'var(--crimson)',
                    border: p.featured ? 'none' : '2px solid var(--crimson)',
                  }}
                >
                  {p.cta} →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
