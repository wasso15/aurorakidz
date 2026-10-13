'use client'

import { useMemo, useState } from 'react'
import { useReveal } from '../components/useReveal'
import { PageHero } from '../components/PageHero'

const categories = [
  'Actualités Aurora Kidz',
  "Histoires d'impact",
  'Conseils pour les parents',
  'Éducation numérique',
  'Intelligence artificielle et enfants',
  'Programmation et robotique',
  'Transformation numérique des écoles',
] as const

const articles: { category: (typeof categories)[number]; title: string; excerpt: string; icon: string }[] = [
  { category: 'Actualités Aurora Kidz', icon: '📰', title: "Les nouveautés Aurora Kidz", excerpt: "Retrouvez ici les prochaines annonces de l'organisation : nouvelles sessions, partenariats et étapes clés." },
  { category: "Histoires d'impact", icon: '🌟', title: "Des parcours d'enfants à découvrir", excerpt: "Des histoires vécues par les enfants accompagnés par Aurora Kidz, racontées avec leur accord et dans le respect de leur dignité." },
  { category: 'Conseils pour les parents', icon: '👨‍👩‍👧', title: "Accompagner son enfant face aux écrans", excerpt: "Des conseils pratiques pour aider les parents à encadrer un usage sain et créatif du numérique à la maison." },
  { category: 'Éducation numérique', icon: '💡', title: "Pourquoi la culture numérique compte dès le plus jeune âge", excerpt: "Comprendre les enjeux de l'éducation numérique pour préparer les enfants au monde de demain." },
  { category: 'Intelligence artificielle et enfants', icon: '🤖', title: "Initier les enfants à l'intelligence artificielle", excerpt: "Un aperçu de la façon dont Aurora Kidz aborde l'IA de manière ludique et adaptée aux enfants." },
  { category: 'Programmation et robotique', icon: '🦾', title: "Premiers pas en programmation et en robotique", excerpt: "Comment nos ateliers initient les enfants aux bases du code et de la robotique à travers des projets concrets." },
  { category: 'Transformation numérique des écoles', icon: '🏫', title: "Accompagner une école dans sa transformation numérique", excerpt: "Ce que change concrètement le programme Aurora SchoolLab dans le quotidien d'un établissement scolaire." },
]

function ArticleCard({ article }: { article: (typeof articles)[number] }) {
  return (
    <div className="program-card flex flex-col p-6" style={{ background: '#fff', border: '1.5px solid #f0f0f0' }}>
      <div className="flex items-center justify-between mb-4">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl" style={{ background: 'rgba(208,2,27,0.08)' }}>
          {article.icon}
        </div>
        <span className="text-xs font-700 tracking-widest uppercase px-3 py-1 rounded-full" style={{ background: '#f5f5f5', color: '#999' }}>
          Bientôt
        </span>
      </div>
      <div className="text-xs font-700 tracking-widest uppercase mb-2" style={{ color: 'var(--crimson)' }}>
        {article.category}
      </div>
      <h3 className="text-lg font-800 text-gray-900 mb-2" style={{ fontFamily: 'var(--font-display)' }}>{article.title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed flex-1">{article.excerpt}</p>
    </div>
  )
}

export function ActualitesContent() {
  useReveal()
  const [active, setActive] = useState<'Toutes' | (typeof categories)[number]>('Toutes')

  const filtered = useMemo(
    () => (active === 'Toutes' ? articles : articles.filter(a => a.category === active)),
    [active]
  )

  return (
    <div>
      <PageHero
        pill="✦ Actualités"
        title="Actualités & ressources"
        subtitle="Actualités Aurora Kidz, histoires d'impact, conseils pour les parents et ressources sur l'éducation numérique. Notre centre de ressources s'enrichit progressivement."
      />

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-12 reveal">
            {(['Toutes', ...categories] as const).map(c => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className="text-xs sm:text-sm font-700 rounded-full px-4 py-2 transition-all"
                style={{
                  background: active === c ? 'var(--crimson)' : 'transparent',
                  color: active === c ? '#fff' : '#666',
                  border: active === c ? 'none' : '1.5px solid #e5e5e5',
                }}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((a, i) => (
              <div key={a.title} className={`reveal delay-${(i % 5) * 100}`}>
                <ArticleCard article={a} />
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-gray-400 mt-12 reveal">
            Nos premiers articles complets arrivent bientôt. Revenez régulièrement pour les découvrir.
          </p>
        </div>
      </section>
    </div>
  )
}
