'use client'

import { type FormEvent, useState } from 'react'
import Link from 'next/link'
import { useReveal } from '../components/useReveal'
import { PageHero } from '../components/PageHero'

/* ─── Offer grid ─── */
function Offer() {
  const items = [
    { icon: '🔍', title: 'Diagnostic numérique', desc: 'Évaluer le niveau d\'équipement, les usages et les besoins numériques de l\'établissement.' },
    { icon: '👨‍🏫', title: 'Formation des enseignants', desc: 'Renforcer leurs compétences numériques et pédagogiques pour intégrer le numérique en classe.' },
    { icon: '🎓', title: 'Formation des élèves', desc: 'Développer la culture numérique, la programmation et la créativité des élèves.' },
    { icon: '🧪', title: 'Ateliers pratiques', desc: 'Des sessions concrètes et progressives, adaptées au rythme de chaque établissement.' },
    { icon: '🤝', title: 'Accompagnement', desc: 'Un suivi dans la durée pour ancrer des changements réels, pas ponctuels.' },
    { icon: '📈', title: 'Évaluation des progrès', desc: 'Mesurer les avancées de l\'établissement tout au long du parcours SchoolLab.' },
  ]
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14 reveal">
          <div className="pill mx-auto mb-4">✦ L'offre SchoolLab</div>
          <h2 className="text-4xl lg:text-5xl font-900" style={{ fontFamily: 'var(--font-display)', color: '#1a1a1a' }}>
            Un accompagnement{' '}
            <span style={{ color: 'var(--crimson)' }}>complet et concret.</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((f, i) => (
            <div key={f.title} className={`program-card reveal delay-${i * 100} p-6`} style={{ border: '1.5px solid #f0f0f0' }}>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-4"
                style={{ background: 'rgba(208,2,27,0.08)' }}>
                {f.icon}
              </div>
              <div className="font-800 text-gray-900 mb-2">{f.title}</div>
              <div className="text-sm text-gray-500 leading-relaxed">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── 4-step process ─── */
function Process() {
  const steps = [
    { n: '01', title: 'Diagnostic', desc: 'Évaluer les besoins numériques de l\'établissement.' },
    { n: '02', title: 'Formation des enseignants', desc: 'Renforcer leurs compétences numériques et pédagogiques.' },
    { n: '03', title: 'Formation des élèves', desc: 'Développer leur culture et leurs compétences numériques.' },
    { n: '04', title: 'Accompagnement', desc: 'Assurer un suivi pour favoriser une transformation durable.' },
  ]
  return (
    <section className="py-24" style={{ background: 'var(--cream)' }}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14 reveal">
          <h2 className="text-3xl lg:text-4xl font-900" style={{ fontFamily: 'var(--font-display)', color: '#1a1a1a' }}>
            Un parcours en quatre étapes.
          </h2>
        </div>
        <div className="flex flex-col gap-5">
          {steps.map((s, i) => (
            <div key={s.n} className={`reveal delay-${i * 100} flex gap-5 items-start p-5 rounded-2xl`}
              style={{ background: '#fff', border: '1.5px solid #f0f0f0' }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-900 flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, var(--crimson), #8B0000)', color: '#fff' }}>
                {s.n}
              </div>
              <div>
                <div className="font-800 text-gray-900 mb-1">{s.title}</div>
                <div className="text-sm text-gray-500">{s.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Contact form ─── */
function ContactForm() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="formulaire" className="py-24 bg-white scroll-mt-24">
      <div className="max-w-2xl mx-auto px-6">
        <div className="text-center mb-10 reveal">
          <div className="pill mx-auto mb-4">✦ Demander un accompagnement</div>
          <h2 className="text-3xl lg:text-4xl font-900" style={{ fontFamily: 'var(--font-display)', color: '#1a1a1a' }}>
            Parlons de votre établissement.
          </h2>
          <p className="text-gray-500 mt-3">Notre équipe reviendra vers vous pour organiser un premier échange.</p>
        </div>

        {sent ? (
          <div className="rounded-3xl p-10 text-center reveal" style={{ background: 'var(--cream)', border: '1.5px solid #f0e8e8' }}>
            <div className="text-4xl mb-4">✅</div>
            <h3 className="text-2xl font-800 mb-2" style={{ fontFamily: 'var(--font-display)', color: '#1a1a1a' }}>
              Merci !
            </h3>
            <p className="text-gray-600">Notre équipe va prendre contact avec votre établissement.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="reveal flex flex-col gap-4 rounded-3xl p-7"
            style={{ background: 'var(--cream)', border: '1.5px solid #f0e8e8' }}>
            <div className="grid sm:grid-cols-2 gap-4">
              <input required name="ecole" placeholder="Nom de l'école" className="rounded-xl px-4 py-3 text-sm outline-none" style={{ border: '1.5px solid #e5e5e5', background: '#fff' }} />
              <input required name="responsable" placeholder="Nom du responsable" className="rounded-xl px-4 py-3 text-sm outline-none" style={{ border: '1.5px solid #e5e5e5', background: '#fff' }} />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <input required type="email" name="email" placeholder="Email" className="rounded-xl px-4 py-3 text-sm outline-none" style={{ border: '1.5px solid #e5e5e5', background: '#fff' }} />
              <input required type="tel" name="telephone" placeholder="Téléphone" className="rounded-xl px-4 py-3 text-sm outline-none" style={{ border: '1.5px solid #e5e5e5', background: '#fff' }} />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <input required name="ville" placeholder="Ville" className="rounded-xl px-4 py-3 text-sm outline-none" style={{ border: '1.5px solid #e5e5e5', background: '#fff' }} />
              <input name="eleves" type="number" min={0} placeholder="Nombre d'élèves" className="rounded-xl px-4 py-3 text-sm outline-none" style={{ border: '1.5px solid #e5e5e5', background: '#fff' }} />
            </div>
            <textarea name="message" placeholder="Message" rows={4}
              className="rounded-xl px-4 py-3 text-sm outline-none resize-none" style={{ border: '1.5px solid #e5e5e5', background: '#fff' }} />
            <button type="submit" className="btn-primary w-full text-base mt-2" style={{ padding: '1rem' }}>
              Demander un accompagnement
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

export function EcolesContent() {
  useReveal()

  return (
    <div>
      <PageHero
        pill="✦ Pour les écoles"
        title="Votre école est-elle prête pour l'avenir numérique ?"
        subtitle="Aurora SchoolLab accompagne les établissements scolaires dans leur transformation numérique — élèves, enseignants et direction."
      >
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <a href="#formulaire" className="btn-primary" style={{ background: '#fff', color: 'var(--crimson)', fontWeight: 800 }}>
            Demander un accompagnement
          </a>
          <Link href="/programmes/schoollab" className="btn-outline">
            Découvrir SchoolLab
          </Link>
        </div>
      </PageHero>
      <Offer />
      <Process />
      <ContactForm />
    </div>
  )
}
