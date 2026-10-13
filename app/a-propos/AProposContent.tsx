'use client'

import { useReveal } from '../components/useReveal'
import { PageHero } from '../components/PageHero'

/* ─── Pourquoi Aurora Kidz ─── */
function Why() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6 reveal">
        <div className="pill mb-5">✦ Pourquoi Aurora Kidz ?</div>
        <h2 className="text-3xl lg:text-4xl font-900 leading-tight mb-6" style={{ fontFamily: 'var(--font-display)', color: '#1a1a1a' }}>
          Une fracture numérique qui commence dès l'enfance.
        </h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          En République démocratique du Congo, l'accès aux outils numériques et aux compétences qui vont avec reste très inégal. Selon le quartier, l'école ou le foyer où ils grandissent, les enfants n'ont pas les mêmes chances de découvrir la programmation, la robotique ou la culture numérique — des compétences pourtant de plus en plus déterminantes pour leur avenir scolaire et professionnel.
        </p>
        <p className="text-gray-600 leading-relaxed">
          Aurora Kidz est née de la conviction que cette inégalité n'est pas une fatalité. En formant les enfants, en donnant une chance aux plus vulnérables et en accompagnant les écoles, nous voulons faire du numérique un levier d'inclusion plutôt qu'un nouveau privilège réservé à quelques-uns.
        </p>
      </div>
    </section>
  )
}

/* ─── Histoire / Vision / Mission ─── */
function StoryVisionMission() {
  const cards = [
    {
      icon: '📖',
      title: 'Notre histoire',
      text: "Aurora Kidz est née à Kinshasa d'une volonté simple : donner aux enfants les clés du numérique, quel que soit leur point de départ. Depuis 2022, l'organisation construit progressivement ses programmes aux côtés des familles, des écoles et de ses premiers partenaires.",
    },
    {
      icon: '🔭',
      title: 'Notre vision',
      text: "Une République démocratique du Congo où chaque enfant, quel que soit son milieu, grandit avec les compétences numériques nécessaires pour apprendre, créer et construire son avenir.",
    },
    {
      icon: '🎯',
      title: 'Notre mission',
      text: "Former les enfants au numérique, donner une chance concrète aux enfants défavorisés, et accompagner les écoles dans une transformation numérique durable.",
    },
  ]
  return (
    <section className="py-24" style={{ background: 'var(--cream)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((c, i) => (
            <div key={c.title} className={`reveal delay-${i * 100} rounded-2xl p-7`} style={{ background: '#fff', border: '1.5px solid #f0f0f0' }}>
              <div className="text-3xl mb-4">{c.icon}</div>
              <div className="font-800 text-gray-900 mb-2 text-lg" style={{ fontFamily: 'var(--font-display)' }}>{c.title}</div>
              <p className="text-sm text-gray-500 leading-relaxed">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Valeurs ─── */
function Values() {
  const values = [
    { icon: '🔓', title: 'Accessibilité', desc: 'Rendre les compétences et opportunités numériques accessibles au plus grand nombre.' },
    { icon: '📚', title: 'Éducation', desc: 'Développer les compétences numériques des enfants et des enseignants.' },
    { icon: '🤝', title: 'Inclusion', desc: 'Réduire les inégalités numériques qui touchent les enfants et les communautés vulnérables.' },
  ]
  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14 reveal">
          <h2 className="text-3xl lg:text-4xl font-900" style={{ fontFamily: 'var(--font-display)', color: '#1a1a1a' }}>
            Nos <span style={{ color: 'var(--crimson)' }}>valeurs.</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {values.map((v, i) => (
            <div key={v.title} className={`reveal delay-${i * 100} text-center px-4`}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4"
                style={{ background: 'rgba(208,2,27,0.08)' }}>
                {v.icon}
              </div>
              <div className="font-800 text-gray-900 mb-2">{v.title}</div>
              <div className="text-sm text-gray-500 leading-relaxed">{v.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Approche pédagogique ─── */
function Pedagogy() {
  return (
    <section className="py-24" style={{ background: 'var(--cream)' }}>
      <div className="max-w-4xl mx-auto px-6 text-center reveal">
        <div className="pill mx-auto mb-5">✦ Notre approche pédagogique</div>
        <h2 className="text-3xl lg:text-4xl font-900 leading-tight mb-5" style={{ fontFamily: 'var(--font-display)', color: '#1a1a1a' }}>
          Apprendre en créant, pas seulement en écoutant.
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Nos ateliers privilégient la pratique : projets concrets, travail en équipe et résolution de problèmes réels. Les enfants ne consomment pas seulement du numérique, ils apprennent à le comprendre et à le créer — à leur rythme, dans un environnement bienveillant et sécurisé.
        </p>
      </div>
    </section>
  )
}

/* ─── Équipe ─── */
function Team() {
  const members = [
    { role: 'Direction & fondation', name: 'Équipe fondatrice' },
    { role: 'Responsable pédagogique', name: 'À compléter' },
    { role: 'Coordination programmes', name: 'À compléter' },
  ]
  return (
    <section id="equipe" className="py-24 bg-white scroll-mt-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14 reveal">
          <div className="pill mx-auto mb-4">✦ Notre équipe</div>
          <h2 className="text-3xl lg:text-4xl font-900" style={{ fontFamily: 'var(--font-display)', color: '#1a1a1a' }}>
            Les personnes derrière Aurora Kidz.
          </h2>
          <p className="text-gray-500 mt-3 max-w-lg mx-auto">Présentations complètes à venir.</p>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {members.map((m, i) => (
            <div key={m.role} className={`reveal delay-${i * 100} rounded-2xl p-6 text-center`} style={{ background: 'var(--cream)', border: '1px solid #f0e8e8' }}>
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-4"
                style={{ background: 'rgba(208,2,27,0.1)' }}>
                👤
              </div>
              <div className="font-800 text-gray-900">{m.name}</div>
              <div className="text-xs text-gray-500 mt-1">{m.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Partenaires ─── */
function Partners() {
  return (
    <section id="partenaires" className="py-24 scroll-mt-24" style={{ background: 'var(--cream)' }}>
      <div className="max-w-4xl mx-auto px-6 text-center reveal">
        <div className="pill mx-auto mb-4">✦ Nos partenaires</div>
        <h2 className="text-3xl lg:text-4xl font-900 mb-4" style={{ fontFamily: 'var(--font-display)', color: '#1a1a1a' }}>
          Ils nous rejoignent progressivement.
        </h2>
        <p className="text-gray-500 leading-relaxed max-w-xl mx-auto">
          Écoles, ONG, entreprises et institutions partenaires seront présentées ici au fil de nos collaborations.
        </p>
      </div>
    </section>
  )
}

export function AProposContent() {
  useReveal()

  return (
    <div>
      <PageHero
        pill="✦ À propos"
        title="Construire une génération numérique inclusive, ensemble."
        subtitle="Aurora Kidz forme les enfants, accompagne les plus vulnérables et transforme les écoles par le numérique à Kinshasa, RDC."
      />
      <Why />
      <StoryVisionMission />
      <Values />
      <Pedagogy />
      <Team />
      <Partners />
    </div>
  )
}
