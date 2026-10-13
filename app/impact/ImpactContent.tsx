'use client'

import Link from 'next/link'
import { useReveal } from '../components/useReveal'
import { PageHero } from '../components/PageHero'

/* ─── Stats grid ─── */
function StatsGrid() {
  const stats = [
    { value: '+XXX', label: 'Enfants formés', icon: '👧' },
    { value: '+XX', label: 'Enfants accompagnés grâce à Impact', icon: '🤲' },
    { value: '+XX', label: 'Écoles partenaires', icon: '🏫' },
    { value: '+XXX', label: 'Enseignants formés', icon: '👨‍🏫' },
    { value: '+XXX', label: 'Ateliers organisés', icon: '🎯' },
    { value: '+XXX', label: 'Heures de formation', icon: '⏱️' },
  ]
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
          {stats.map((s, i) => (
            <div key={s.label} className={`reveal delay-${i * 100} rounded-2xl p-6`} style={{ background: '#fff', border: '1.5px solid #f0f0f0' }}>
              <span className="text-3xl">{s.icon}</span>
              <div className="stat-number text-4xl font-900 mt-3">{s.value}</div>
              <div className="text-sm text-gray-500 font-600 leading-tight mt-1">{s.label}</div>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-gray-400 reveal">
          Chiffres placeholders — remplacés par nos données réelles dès qu'elles seront disponibles.
        </p>
      </div>
    </section>
  )
}

/* ─── Message ─── */
function EveryNumber() {
  return (
    <section className="py-20" style={{ background: 'var(--cream)' }}>
      <div className="max-w-3xl mx-auto px-6 text-center reveal">
        <h2 className="text-3xl lg:text-4xl font-900 leading-tight mb-5" style={{ fontFamily: 'var(--font-display)', color: '#1a1a1a' }}>
          Chaque chiffre représente{' '}
          <span style={{ color: 'var(--crimson)' }}>une opportunité créée.</span>
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Derrière chaque statistique se trouve un enfant qui a découvert le code, un enseignant plus outillé, une école qui avance. Nous travaillons à documenter et partager ces progrès de façon transparente et vérifiable.
        </p>
      </div>
    </section>
  )
}

/* ─── Testimonials ─── */
function ImpactTestimonials() {
  const reviews = [
    {
      name: 'Maman de Yasmine, 11 ans',
      role: 'Parent — Aurora Kidz Bootcamp',
      text: 'Ma fille a transformé sa relation à l\'écran. Elle crée maintenant de petites animations avec ses amis et sa confiance en elle a décollé.',
      avatar: 'MY',
    },
    {
      name: 'Directeur, École primaire de Ngaliema',
      role: 'Partenaire Aurora SchoolLab',
      text: 'Le programme a transformé notre approche pédagogique. Les enseignants sont plus équipés, les élèves plus engagés.',
      avatar: 'NG',
    },
    {
      name: 'ONG partenaire internationale',
      role: 'Partenaire Aurora Kidz Impact',
      text: 'L\'impact sur les enfants vulnérables est remarquable. La dignité avec laquelle Aurora Kidz travaille fait la différence.',
      avatar: 'OP',
    },
  ]

  return (
    <section className="py-24" style={{ background: 'linear-gradient(180deg, #8B0000 0%, #C41230 100%)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14 reveal">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full text-xs font-700 tracking-widest uppercase"
            style={{ background: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.9)' }}>
            ✦ Témoignages
          </div>
          <h2 className="text-4xl lg:text-5xl font-900 text-white" style={{ fontFamily: 'var(--font-display)' }}>
            Des progrès racontés{' '}
            <em className="not-italic" style={{ color: '#FFB3BE' }}>par ceux qui les vivent.</em>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div key={r.name} className={`testimonial-card reveal delay-${i * 100} p-7`}
              style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 20 }}>
              <p className="text-white/85 text-sm leading-relaxed mb-6 italic">"{r.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-800 flex-shrink-0"
                  style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}>
                  {r.avatar}
                </div>
                <div>
                  <div className="text-white text-sm font-700">{r.name}</div>
                  <div className="text-white/50 text-xs">{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── CTA ─── */
function ImpactCTA() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center reveal">
        <h2 className="text-3xl lg:text-4xl font-900 leading-tight mb-4" style={{ fontFamily: 'var(--font-display)', color: '#1a1a1a' }}>
          Aidez-nous à faire grandir ces chiffres.
        </h2>
        <p className="text-gray-600 leading-relaxed mb-8 max-w-xl mx-auto">
          Chaque contribution, chaque partenariat et chaque école qui rejoint Aurora Kidz nous rapproche d'une génération numérique réellement inclusive.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/#donate" className="btn-primary">Soutenir un enfant</Link>
          <Link href="/programmes" className="btn-outline" style={{ color: 'var(--crimson)', borderColor: 'var(--crimson)' }}>
            Découvrir nos programmes
          </Link>
        </div>
      </div>
    </section>
  )
}

export function ImpactContent() {
  useReveal()

  return (
    <div>
      <PageHero
        pill="✦ Notre impact"
        title="Mesurer notre impact, raconter les progrès."
        subtitle="Chaque chiffre représente une opportunité créée, une barrière franchie, un avenir éclairé par le numérique."
      />
      <StatsGrid />
      <EveryNumber />
      <ImpactTestimonials />
      <ImpactCTA />
    </div>
  )
}
