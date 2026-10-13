'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useReveal } from './components/useReveal'

/* ─── Hero ─── */
function Hero() {
  return (
    <section className="hero-bg min-h-screen flex flex-col justify-center relative overflow-hidden">
      {/* Animated blobs */}
      <div className="hero-blob hero-blob-a z-0" />
      <div className="hero-blob hero-blob-b z-0" />
      <div className="hero-blob hero-blob-c z-0" />

      {/* Grid overlay */}
      <div className="hero-grid z-0" />

      {/* Floating particles */}
      {[
        { left: '10%', top: '70%', delay: '0s',  dur: '7s'  },
        { left: '20%', top: '60%', delay: '1.2s', dur: '9s'  },
        { left: '35%', top: '80%', delay: '2.4s', dur: '6s'  },
        { left: '50%', top: '75%', delay: '0.6s', dur: '8s'  },
        { left: '65%', top: '65%', delay: '3s',   dur: '10s' },
        { left: '75%', top: '72%', delay: '1.8s', dur: '7.5s'},
        { left: '85%', top: '68%', delay: '0.3s', dur: '8.5s'},
        { left: '55%', top: '82%', delay: '4s',   dur: '6.5s'},
      ].map((p, i) => (
        <div
          key={i}
          className="hero-particle z-0"
          style={{
            left: p.left,
            top: p.top,
            animationDelay: p.delay,
            animationDuration: p.dur,
            width: i % 3 === 0 ? 5 : 3,
            height: i % 3 === 0 ? 5 : 3,
            opacity: 0,
          }}
        />
      ))}

      {/* Background image overlay */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1687794504223-8bdc02e25ef6?w=1600&h=900&fit=crop&auto=format')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 30%',
          mixBlendMode: 'multiply',
          opacity: 0.28,
        }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 z-0"
        style={{ background: 'linear-gradient(110deg, rgba(100,0,0,0.88) 40%, rgba(196,18,48,0.55) 100%)' }} />

      <div className="max-w-7xl mx-auto px-6 pt-28 pb-20 w-full relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-14">

          {/* Left — text */}
          <div className="flex-1 text-white max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full"
              style={{ background: 'rgba(255,255,255,0.13)', border: '1px solid rgba(255,255,255,0.22)' }}>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-700 tracking-widest uppercase text-white/90">Kinshasa, RDC — Programmes 2025</span>
            </div>

            <h1
              className="text-5xl lg:text-6xl xl:text-7xl font-900 leading-tight mb-6"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Construire une{' '}
              <em className="not-italic" style={{ color: '#FFB3BE' }}>génération numérique</em>{' '}
              inclusive.
            </h1>

            <p className="text-lg text-white/78 mb-8 max-w-xl leading-relaxed">
              Nous formons les enfants, accompagnons les plus vulnérables et transformons les écoles par le numérique.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <Link href="/programmes" className="btn-primary" style={{ background: '#fff', color: 'var(--crimson)', fontWeight: 800 }}>
                Découvrir nos programmes
              </Link>
              <Link href="/#donate" className="btn-outline">
                Soutenir notre mission →
              </Link>
            </div>

            {/* Trust */}
            <div className="flex flex-wrap gap-6 text-sm text-white/68">
              {[
                { icon: '🇨🇩', label: 'Basé à Kinshasa, RDC' },
                { icon: '🔒', label: 'Environnement sécurisé' },
                { icon: '🌍', label: 'Inclusion numérique' },
              ].map(b => (
                <div key={b.label} className="flex items-center gap-2">
                  <span>{b.icon}</span>
                  <span className="font-600">{b.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — image card grid */}
          <div className="flex-shrink-0 hidden lg:grid grid-cols-2 gap-3 w-80">
            <div className="col-span-2 rounded-2xl overflow-hidden float-2"
              style={{ height: 200, boxShadow: '0 24px 60px rgba(0,0,0,0.35)' }}>
              <img
                src="https://images.unsplash.com/photo-1771185716663-eac54b89b002?w=640&h=400&fit=crop&auto=format"
                alt="Enfant qui apprend avec une tablette numérique"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden float-1"
              style={{ height: 140, boxShadow: '0 16px 40px rgba(0,0,0,0.3)' }}>
              <img
                src="https://images.unsplash.com/photo-1680853718771-fbed72657f86?w=320&h=280&fit=crop&auto=format"
                alt="Jeune apprenant avec tablette"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden float-3"
              style={{ height: 140, boxShadow: '0 16px 40px rgba(0,0,0,0.3)' }}>
              <img
                src="https://images.unsplash.com/photo-1632932693914-89b90ae3d16d?w=320&h=280&fit=crop&auto=format"
                alt="Groupe d'enfants en atelier"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Wave */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80L1440 80L1440 40C1200 80 960 0 720 20C480 40 240 80 0 40Z" fill="white"/>
        </svg>
      </div>
    </section>
  )
}

/* ─── Stats ─── */
function Stats() {
  const stats = [
    { value: '+XXX', label: 'Enfants formés' },
    { value: '+XX', label: 'Écoles accompagnées' },
    { value: '+XXX', label: 'Enseignants formés' },
    { value: '+XXX', label: 'Ateliers organisés' },
  ]
  return (
    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={s.label} className={`reveal delay-${i * 100} text-center`}>
              <div className="stat-number text-4xl lg:text-5xl font-900 mb-1">{s.value}</div>
              <div className="text-sm text-gray-500 font-600">{s.label}</div>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-gray-400 mt-6 reveal">
          Chaque chiffre représente une opportunité créée. — données à compléter avec les chiffres réels
        </p>
      </div>
    </section>
  )
}

/* ─── Mission ─── */
function Mission() {
  return (
    <section className="py-24 overflow-hidden" style={{ background: 'var(--cream)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">

          {/* Left — image */}
          <div className="flex-1 reveal-left">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden"
                style={{ height: 420, boxShadow: '0 32px 80px rgba(208,2,27,0.18)' }}>
                <img
                  src="https://images.unsplash.com/photo-1525829528215-ffae12a76ac8?w=700&h=840&fit=crop&auto=format"
                  alt="Enfant apprenant le numérique"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 rounded-3xl"
                  style={{ background: 'linear-gradient(to top, rgba(139,0,0,0.4) 0%, transparent 50%)' }} />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl px-5 py-4 shadow-xl"
                style={{ border: '1px solid rgba(0,0,0,0.06)' }}>
                <div className="flex items-center gap-3">
                  <div className="text-3xl">🌍</div>
                  <div>
                    <div className="text-sm font-800 text-gray-900">Kinshasa, RDC</div>
                    <div className="text-xs text-gray-400">Depuis 2022</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right — text */}
          <div className="flex-1 reveal-right">
            <div className="pill mb-5">✦ Notre mission</div>
            <h2
              className="text-4xl lg:text-5xl font-900 leading-tight mb-5"
              style={{ fontFamily: 'var(--font-display)', color: '#1a1a1a' }}
            >
              Le numérique ne doit pas être{' '}
              <span style={{ color: 'var(--crimson)' }}>un privilège.</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-10 text-base">
              Chez Aurora Kidz, nous croyons que chaque enfant devrait pouvoir découvrir, comprendre et utiliser le numérique pour apprendre, créer et préparer son avenir — quelle que soit sa situation.
            </p>

            <div className="flex flex-col gap-6">
              {[
                {
                  icon: '🔓',
                  title: 'Accessibilité',
                  desc: 'Rendre les compétences et opportunités numériques accessibles au plus grand nombre.',
                },
                {
                  icon: '📚',
                  title: 'Éducation',
                  desc: 'Développer les compétences numériques des enfants et des enseignants.',
                },
                {
                  icon: '🤝',
                  title: 'Inclusion',
                  desc: 'Réduire les inégalités numériques qui touchent les enfants et les communautés vulnérables.',
                },
              ].map(f => (
                <div key={f.title} className="flex gap-4 items-start">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                    style={{ background: 'rgba(208,2,27,0.08)' }}>
                    {f.icon}
                  </div>
                  <div>
                    <div className="font-800 text-gray-900 mb-1">{f.title}</div>
                    <div className="text-sm text-gray-500 leading-relaxed">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Programs ─── */
function Programs() {
  const programs = [
    {
      tag: 'Bootcamp',
      name: 'Aurora Kidz Bootcamp',
      sub: 'Apprendre. Créer. Explorer.',
      desc: 'Des vacances pour apprendre autrement : programmation, créativité numérique, intelligence artificielle, robotique, culture numérique et résolution de problèmes.',
      audience: '👶 Enfants',
      model: 'Programme payant',
      features: ['Programmation & IA', 'Robotique & créativité', 'Projets concrets', 'Calendrier vacances'],
      cta: 'Découvrir le Bootcamp',
      href: '/programmes/bootcamp',
      featured: true,
      color: '#C41230',
      emoji: '💻',
    },
    {
      tag: 'Impact',
      name: 'Aurora Kidz Impact',
      sub: 'Le numérique comme opportunité, pas comme privilège.',
      desc: "Aurora Kidz Impact permet aux enfants défavorisés et aux orphelins d'accéder à des formations et opportunités numériques auxquelles ils n'auraient pas accès autrement.",
      audience: '🤲 Enfants vulnérables',
      model: 'Financé par les dons',
      features: ['Accès gratuit', 'Encadrement bienveillant', 'Suivi individuel', 'Partenariats ONG'],
      cta: 'Soutenir un enfant',
      href: '/programmes/impact',
      featured: false,
      color: '#8B0000',
      emoji: '🌟',
    },
    {
      tag: 'SchoolLab',
      name: 'Aurora SchoolLab',
      sub: 'Transformer l\'école par le numérique.',
      desc: "Aurora SchoolLab accompagne les établissements scolaires dans leur transformation numérique en formant les élèves, en renforçant les compétences des enseignants et en intégrant le numérique durablement.",
      audience: '🏫 Écoles & enseignants',
      model: 'Programme institutionnel',
      features: ['Diagnostic numérique', 'Formation enseignants', 'Ateliers élèves', 'Accompagnement continu'],
      cta: 'Transformer mon école',
      href: '/programmes/schoollab',
      featured: false,
      color: '#D0021B',
      emoji: '🏫',
    },
  ]

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14 reveal">
          <div className="pill mx-auto mb-4">✦ Nos programmes</div>
          <h2
            className="text-4xl lg:text-5xl font-900 leading-tight"
            style={{ fontFamily: 'var(--font-display)', color: '#1a1a1a' }}
          >
            Trois programmes,{' '}
            <span style={{ color: 'var(--crimson)' }}>une même conviction.</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto leading-relaxed">
            Chaque programme répond à un besoin précis — former, inclure, transformer. Ensemble, ils construisent une génération numérique inclusive.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {programs.map((p, i) => (
            <div
              key={p.name}
              className={`program-card reveal delay-${i * 100} flex flex-col`}
              style={{
                background: p.featured ? `linear-gradient(145deg, ${p.color}, #8B0000)` : '#fff',
                border: p.featured ? 'none' : '1.5px solid #f0f0f0',
                color: p.featured ? '#fff' : '#1a1a1a',
                padding: '1.75rem',
                boxShadow: p.featured ? '0 20px 60px rgba(208,2,27,0.28)' : '0 4px 20px rgba(0,0,0,0.04)',
              }}
            >
              {/* Image */}
              <div className="rounded-xl mb-4 overflow-hidden" style={{ height: 148 }}>
                {i === 0 ? (
                  <img
                    src="https://images.unsplash.com/photo-1620969910995-4bbe4eaa32c1?w=480&h=296&fit=crop&auto=format"
                    alt="Enfant qui apprend à programmer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="h-full flex items-center justify-center"
                    style={{ background: p.featured ? 'rgba(255,255,255,0.1)' : 'linear-gradient(135deg,#fef2f2,#fee2e2)' }}>
                    <span className="text-5xl">{p.emoji}</span>
                  </div>
                )}
              </div>

              <div className="inline-flex items-center gap-2 mb-2">
                <span className="text-xs font-700 tracking-widest uppercase"
                  style={{ color: p.featured ? 'rgba(255,255,255,0.6)' : 'var(--crimson)' }}>
                  {p.audience}
                </span>
              </div>
              <h3 className="text-xl font-800 mb-1" style={{ fontFamily: 'var(--font-display)' }}>{p.name}</h3>
              <div className="text-xs font-700 italic mb-3"
                style={{ color: p.featured ? 'rgba(255,255,255,0.7)' : '#999' }}>
                {p.sub}
              </div>
              <p className="text-sm leading-relaxed mb-5 flex-1"
                style={{ color: p.featured ? 'rgba(255,255,255,0.75)' : '#666' }}>
                {p.desc}
              </p>

              <ul className="flex flex-col gap-2 mb-6">
                {p.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm font-600">
                    <span style={{ color: p.featured ? '#FFB3BE' : 'var(--crimson)' }}>✓</span>
                    <span style={{ color: p.featured ? 'rgba(255,255,255,0.85)' : '#555' }}>{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={p.href}
                className="rounded-full py-2.5 text-sm font-700 transition-all text-center"
                style={{
                  background: p.featured ? '#fff' : 'transparent',
                  color: p.featured ? 'var(--crimson)' : 'var(--crimson)',
                  border: p.featured ? 'none' : '2px solid var(--crimson)',
                }}
              >
                {p.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Impact section ─── */
function Impact() {
  return (
    <section className="py-24" style={{ background: 'var(--cream)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 reveal-left">
            <div className="pill mb-5">✦ Notre impact</div>
            <h2
              className="text-4xl lg:text-5xl font-900 leading-tight mb-5"
              style={{ fontFamily: 'var(--font-display)', color: '#1a1a1a' }}
            >
              Mesurer notre impact,{' '}
              <span style={{ color: 'var(--crimson)' }}>raconter les progrès.</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              Chaque chiffre représente une opportunité créée, une barrière franchie, un avenir éclairé par le numérique.
            </p>
            <Link href="/impact" className="btn-primary">Voir notre rapport d'impact</Link>
          </div>

          <div className="flex-1 grid grid-cols-2 gap-5">
            {[
              { value: '+XXX', label: 'Enfants formés', icon: '👧' },
              { value: '+XX', label: 'Enfants accompagnés via Impact', icon: '🤲' },
              { value: '+XX', label: 'Écoles partenaires', icon: '🏫' },
              { value: '+XXX', label: 'Enseignants formés', icon: '👨‍🏫' },
              { value: '+XXX', label: 'Ateliers organisés', icon: '🎯' },
              { value: '+XXX', label: 'Heures de formation', icon: '⏱️' },
            ].map((s, i) => (
              <div
                key={s.label}
                className={`reveal delay-${i * 100} rounded-2xl p-5 flex flex-col gap-2`}
                style={{ background: '#fff', border: '1.5px solid #f0f0f0' }}
              >
                <span className="text-2xl">{s.icon}</span>
                <div className="stat-number text-3xl font-900">{s.value}</div>
                <div className="text-xs text-gray-500 font-600 leading-tight">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── SchoolLab steps ─── */
function SchoolLab() {
  const steps = [
    { n: '01', title: 'Diagnostic', desc: 'Évaluer les besoins numériques de l\'établissement.' },
    { n: '02', title: 'Formation des enseignants', desc: 'Renforcer leurs compétences numériques et pédagogiques.' },
    { n: '03', title: 'Formation des élèves', desc: 'Développer leur culture et leurs compétences numériques.' },
    { n: '04', title: 'Accompagnement', desc: 'Assurer un suivi pour favoriser une transformation durable.' },
  ]

  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14 reveal">
          <div className="pill mx-auto mb-4">✦ Aurora SchoolLab</div>
          <h2
            className="text-4xl lg:text-5xl font-900"
            style={{ fontFamily: 'var(--font-display)', color: '#1a1a1a' }}
          >
            Votre école est-elle prête{' '}
            <span style={{ color: 'var(--crimson)' }}>pour l'avenir numérique&nbsp;?</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-lg mx-auto">
            Un parcours en quatre étapes pour transformer durablement votre établissement scolaire.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-start gap-10">
          {/* Steps */}
          <div className="flex-1 flex flex-col gap-5">
            {steps.map((s, i) => (
              <div
                key={s.n}
                className={`reveal delay-${i * 100} flex gap-5 items-start p-5 rounded-2xl transition-shadow`}
                style={{ background: '#fff', border: '1.5px solid #f0f0f0' }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-900 flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, var(--crimson), #8B0000)', color: '#fff' }}
                >
                  {s.n}
                </div>
                <div>
                  <div className="font-800 text-gray-900 mb-1">{s.title}</div>
                  <div className="text-sm text-gray-500">{s.desc}</div>
                </div>
              </div>
            ))}
            <Link href="/ecoles" className="btn-primary w-full mt-2 reveal text-center">Transformer mon école</Link>
          </div>

          {/* Visual */}
          <div className="flex-1 reveal-right">
            <div className="rounded-3xl overflow-hidden"
              style={{ height: 380, boxShadow: '0 24px 60px rgba(0,0,0,0.12)' }}>
              <img
                src="https://images.unsplash.com/photo-1599666527768-e8cf85741436?w=700&h=760&fit=crop&auto=format"
                alt="Salle de classe avec tablettes numériques"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 rounded-3xl"
                style={{ background: 'linear-gradient(to top, rgba(139,0,0,0.3) 0%, transparent 60%)' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Journey photos ─── */
function Journey() {
  const photos = [
    {
      url: 'https://images.unsplash.com/photo-1771185716663-eac54b89b002?w=400&h=520&fit=crop&auto=format',
      alt: 'Enfant souriant avec sa tablette',
      label: '8h30 — Accueil & Warm-up',
    },
    {
      url: 'https://images.unsplash.com/photo-1680853718771-fbed72657f86?w=400&h=520&fit=crop&auto=format',
      alt: 'Jeune apprenant sur tablette',
      label: '10h — Atelier numérique',
    },
    {
      url: 'https://images.unsplash.com/photo-1632932693914-89b90ae3d16d?w=400&h=520&fit=crop&auto=format',
      alt: 'Groupe d\'enfants en atelier',
      label: '14h — Session en équipe',
    },
    {
      url: 'https://images.unsplash.com/photo-1525829528215-ffae12a76ac8?w=400&h=520&fit=crop&auto=format',
      alt: 'Enfant concentré sur son projet',
      label: '16h — Présentation des projets',
    },
  ]

  return (
    <section className="py-24 overflow-hidden" style={{ background: 'var(--cream)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14 reveal">
          <div className="pill mx-auto mb-4">✦ Une journée type</div>
          <h2
            className="text-4xl lg:text-5xl font-900"
            style={{ fontFamily: 'var(--font-display)', color: '#1a1a1a' }}
          >
            Une journée chez{' '}
            <span style={{ color: 'var(--crimson)' }}>Aurora Kidz.</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-lg mx-auto">
            Chaque heure est pensée pour équilibrer apprentissage, créativité et plaisir d'être ensemble.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {photos.map((p, i) => (
            <div key={p.url} className={`journey-img reveal delay-${i * 100} relative group`}>
              <img
                src={p.url}
                alt={p.alt}
                className="w-full h-64 lg:h-80 object-cover rounded-2xl"
                loading="lazy"
              />
              <div
                className="absolute inset-0 rounded-2xl flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(to top, rgba(139,0,0,0.85) 0%, transparent 60%)' }}
              >
                <div className="text-white text-xs font-700">{p.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Testimonials ─── */
function Testimonials() {
  const reviews = [
    {
      name: 'Maman de Yasmine, 11 ans',
      role: 'Parent — Aurora Kidz Bootcamp',
      text: 'Ma fille a transformé sa relation à l\'écran. Elle crée maintenant de petites animations avec ses amis et sa confiance en elle a décollé.',
      stars: 5,
      avatar: 'MY',
    },
    {
      name: 'Directeur, École primaire de Ngaliema',
      role: 'Partenaire Aurora SchoolLab',
      text: 'Le programme a transformé notre approche pédagogique. Les enseignants sont plus équipés, les élèves plus engagés. Un vrai changement de culture.',
      stars: 5,
      avatar: 'NG',
    },
    {
      name: 'ONG partenaire internationale',
      role: 'Partenaire Aurora Kidz Impact',
      text: 'L\'impact sur les enfants vulnérables est remarquable. La dignité et la bienveillance avec lesquelles Aurora Kidz travaille font la différence.',
      stars: 5,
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
          <h2 className="text-4xl lg:text-5xl font-900 text-white"
            style={{ fontFamily: 'var(--font-display)' }}>
            Aimé des enfants.{' '}
            <em className="not-italic" style={{ color: '#FFB3BE' }}>Approuvé par les familles.</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {reviews.map((r, i) => (
            <div key={r.name} className={`testimonial-card reveal delay-${i * 100} p-7`}
              style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 20 }}>
              <div className="flex gap-1 mb-4">
                {Array.from({ length: r.stars }).map((_, j) => (
                  <span key={j} className="text-yellow-300 text-sm">★</span>
                ))}
              </div>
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

/* ─── Donation section ─── */
function Donate() {
  const [selected, setSelected] = useState(15)
  const [type, setType] = useState<'ponctuel' | 'mensuel'>('ponctuel')
  const amounts = [5, 15, 50, 100]

  return (
    <section id="donate" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-14">
          {/* Left */}
          <div className="flex-1 reveal-left">
            <div className="pill mb-5">✦ Nous soutenir</div>
            <h2 className="text-4xl lg:text-5xl font-900 leading-tight mb-5"
              style={{ fontFamily: 'var(--font-display)', color: '#1a1a1a' }}>
              Donner accès{' '}
              <span style={{ color: 'var(--crimson)' }}>au numérique.</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Un enfant peut avoir du talent sans avoir accès aux opportunités. Aurora Kidz Impact existe pour réduire cette inégalité.
            </p>
            <p className="text-sm text-gray-500 leading-relaxed">
              Votre contribution peut participer au financement de la formation, du matériel pédagogique, de la connectivité, de l'accompagnement et des activités numériques destinées aux bénéficiaires.
            </p>
          </div>

          {/* Right — donation widget */}
          <div className="flex-1 reveal-right w-full">
            <div className="rounded-3xl p-7" style={{ background: 'var(--cream)', border: '1.5px solid #f0e8e8' }}>
              {/* Toggle */}
              <div className="flex gap-2 p-1 rounded-full mb-6"
                style={{ background: '#f5e8e8' }}>
                {(['ponctuel', 'mensuel'] as const).map(t => (
                  <button key={t} onClick={() => setType(t)}
                    className="flex-1 rounded-full py-2 text-sm font-700 transition-all capitalize"
                    style={{
                      background: type === t ? 'var(--crimson)' : 'transparent',
                      color: type === t ? '#fff' : '#888',
                    }}>
                    Don {t}
                  </button>
                ))}
              </div>

              {/* Amounts */}
              <div className="grid grid-cols-4 gap-2 mb-4">
                {amounts.map(a => (
                  <button key={a} onClick={() => setSelected(a)}
                    className="rounded-xl py-3 text-sm font-800 transition-all"
                    style={{
                      background: selected === a ? 'var(--crimson)' : '#fff',
                      color: selected === a ? '#fff' : '#333',
                      border: selected === a ? 'none' : '1.5px solid #e5e5e5',
                      boxShadow: selected === a ? '0 8px 20px rgba(208,2,27,0.25)' : 'none',
                    }}>
                    {a} $
                  </button>
                ))}
              </div>
              <div className="relative mb-6">
                <input
                  type="number"
                  placeholder="Montant libre"
                  className="w-full rounded-xl px-4 py-3 text-sm font-600 outline-none"
                  style={{ border: '1.5px solid #e5e5e5', background: '#fff' }}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400 font-700">$</span>
              </div>
              <button className="btn-primary w-full text-base" style={{ padding: '1rem' }}>
                Je soutiens Aurora Kidz →
              </button>
              <p className="text-center text-xs text-gray-400 mt-3">🔒 Paiement sécurisé — Merci pour votre générosité</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── CTA Banner ─── */
function CTABanner() {
  return (
    <section className="py-20" style={{ background: 'var(--cream)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div
          className="reveal rounded-3xl overflow-hidden relative"
          style={{
            background: 'linear-gradient(135deg, #8B0000 0%, #C41230 50%, #D0021B 100%)',
            padding: '4rem 3rem',
          }}
        >
          <div className="absolute inset-0 stripe-pattern" />
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full opacity-10"
            style={{ background: 'radial-gradient(circle, #fff 0%, transparent 70%)' }} />

          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="text-3xl lg:text-4xl font-900 text-white mb-3"
                style={{ fontFamily: 'var(--font-display)' }}>
                Construisons ensemble une génération numérique inclusive.
              </h2>
              <p className="text-white/72 leading-relaxed">
                Que vous soyez parent, école, entreprise ou donateur — rejoignez Aurora Kidz et agissez pour réduire la fracture numérique en RDC.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
              <Link
                href="/programmes/bootcamp"
                className="rounded-full px-7 py-3.5 font-700 text-sm transition-all hover:-translate-y-1 text-center"
                style={{ background: '#fff', color: 'var(--crimson)', boxShadow: '0 8px 24px rgba(0,0,0,0.2)' }}>
                Inscrire mon enfant
              </Link>
              <Link
                href="/a-propos#partenaires"
                className="rounded-full px-7 py-3.5 font-700 text-sm transition-all text-center"
                style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', border: '1px solid rgba(255,255,255,0.35)' }}>
                Devenir partenaire
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Root ─── */
export default function Page() {
  useReveal()

  return (
    <div className="min-h-screen">
      <Hero />
      <Stats />
      <Mission />
      <Programs />
      <Impact />
      <SchoolLab />
      <Journey />
      <Testimonials />
      <Donate />
      <CTABanner />
    </div>
  )
}
