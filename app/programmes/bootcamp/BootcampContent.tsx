'use client'

import Link from 'next/link'
import { useReveal } from '../../components/useReveal'
import { PageHero } from '../../components/PageHero'

/* ─── Meta info card ─── */
function MetaCard({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="rounded-2xl p-5" style={{ background: '#fff', border: '1.5px solid #f0f0f0' }}>
      <div className="text-2xl mb-2">{icon}</div>
      <div className="text-xs font-700 uppercase tracking-widest mb-1" style={{ color: 'var(--crimson)' }}>{label}</div>
      <div className="text-sm text-gray-600 leading-relaxed">{value}</div>
    </div>
  )
}

/* ─── FAQ item ─── */
function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <details className="group rounded-2xl p-5" style={{ background: '#fff', border: '1.5px solid #f0f0f0' }}>
      <summary className="flex items-center justify-between cursor-pointer font-700 text-gray-900 list-none">
        {q}
        <span className="text-xl transition-transform group-open:rotate-45" style={{ color: 'var(--crimson)' }}>+</span>
      </summary>
      <p className="text-sm text-gray-500 leading-relaxed mt-3">{a}</p>
    </details>
  )
}

export function BootcampContent() {
  useReveal()

  return (
    <div>
      <PageHero
        pill="💻 Aurora Kidz Bootcamp"
        title="Apprendre. Créer. Explorer."
        subtitle="Des vacances pour apprendre autrement : programmation, créativité numérique, intelligence artificielle, robotique, culture numérique et résolution de problèmes."
      >
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <a href="mailto:hello@aurorakidz.cd?subject=Inscription%20Aurora%20Kidz%20Bootcamp" className="btn-primary" style={{ background: '#fff', color: 'var(--crimson)', fontWeight: 800 }}>
            Inscrire mon enfant
          </a>
          <Link href="/programmes" className="btn-outline">
            Voir les autres programmes
          </Link>
        </div>
      </PageHero>

      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-start gap-14 mb-16">
            <div className="flex-1 reveal-left">
              <div className="rounded-3xl overflow-hidden" style={{ height: 380, boxShadow: '0 24px 60px rgba(0,0,0,0.12)' }}>
                <img
                  src="https://images.unsplash.com/photo-1620969910995-4bbe4eaa32c1?w=800&h=640&fit=crop&auto=format"
                  alt="Enfant qui apprend à programmer au Bootcamp Aurora Kidz"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="flex-1 reveal-right">
              <div className="pill mb-5">✦ Le programme</div>
              <h2 className="text-3xl lg:text-4xl font-900 leading-tight mb-4" style={{ fontFamily: 'var(--font-display)', color: '#1a1a1a' }}>
                Une expérience de vacances{' '}
                <span style={{ color: 'var(--crimson)' }}>100% pratique.</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Pendant le Bootcamp, les enfants ne se contentent pas d'écouter : ils codent, construisent, expérimentent et présentent leurs propres projets, en équipe, dans un cadre bienveillant et sécurisé.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="text-xs font-700 tracking-widest uppercase px-3 py-1.5 rounded-full" style={{ background: 'rgba(208,2,27,0.08)', color: 'var(--crimson)' }}>
                  👶 Enfants
                </span>
                <span className="text-xs font-700 tracking-widest uppercase px-3 py-1.5 rounded-full" style={{ background: '#f5f5f5', color: '#666' }}>
                  Programme payant
                </span>
              </div>
            </div>
          </div>

          {/* Meta grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-14 reveal">
            <MetaCard icon="🎂" label="Âge des participants" value="Informations à venir — le Bootcamp s'adresse aux enfants et pré-adolescents." />
            <MetaCard icon="🧩" label="Contenu des formations" value="Programmation, IA, robotique, créativité numérique, culture numérique et résolution de problèmes." />
            <MetaCard icon="📅" label="Calendrier" value="Sessions organisées pendant les périodes de vacances scolaires — dates à venir." />
            <MetaCard icon="📍" label="Lieu" value="Kinshasa, RDC — lieu exact à confirmer selon la session." />
            <MetaCard icon="💳" label="Tarifs" value="Tarifs à venir. Contactez-nous pour connaître les modalités de la prochaine session." />
            <MetaCard icon="👥" label="Format" value="Petits groupes encadrés par une équipe pédagogique dédiée au numérique." />
          </div>

          {/* FAQ */}
          <div id="faq" className="mb-16 scroll-mt-24">
            <h3 className="text-2xl font-800 mb-5 reveal" style={{ fontFamily: 'var(--font-display)', color: '#1a1a1a' }}>
              Questions fréquentes
            </h3>
            <div className="flex flex-col gap-3">
              <FaqItem q="À partir de quel âge peut-on participer ?" a="Le Bootcamp est conçu pour les enfants et pré-adolescents. Les tranches d'âge précises par session seront communiquées prochainement." />
              <FaqItem q="Faut-il déjà savoir utiliser un ordinateur ?" a="Non, aucun prérequis n'est nécessaire. Les ateliers sont adaptés au niveau de chaque enfant." />
              <FaqItem q="Le matériel informatique est-il fourni ?" a="Les détails sur le matériel mis à disposition seront précisés lors de l'inscription." />
              <FaqItem q="Combien coûte le Bootcamp ?" a="Les tarifs seront communiqués prochainement. Contactez-nous pour être informé dès l'ouverture des inscriptions." />
            </div>
          </div>

          {/* Testimonial */}
          <div className="testimonial-card reveal p-7 max-w-2xl mx-auto text-center" style={{ background: 'var(--cream)', border: '1px solid #f0e8e8' }}>
            <div className="flex justify-center gap-1 mb-3">
              {Array.from({ length: 5 }).map((_, j) => <span key={j} className="text-yellow-500 text-sm">★</span>)}
            </div>
            <p className="text-gray-700 text-sm leading-relaxed italic mb-4">
              "Ma fille a transformé sa relation à l'écran. Elle crée maintenant de petites animations avec ses amis et sa confiance en elle a décollé."
            </p>
            <div className="text-sm font-700 text-gray-900">Maman de Yasmine, 11 ans</div>
            <div className="text-xs text-gray-400">Parent — Aurora Kidz Bootcamp</div>
          </div>

          <div className="text-center mt-14">
            <a href="mailto:hello@aurorakidz.cd?subject=Inscription%20Aurora%20Kidz%20Bootcamp" className="btn-primary">
              Inscrire mon enfant
            </a>
            <p className="text-xs text-gray-400 mt-3">
              Formulaire d'inscription en ligne à venir — contactez-nous par email en attendant.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
