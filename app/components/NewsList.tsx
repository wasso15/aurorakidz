'use client'

import { useState } from 'react'

export type NewsArticle = { category: string; categoryLabel: string; title: string; excerpt: string }
type Props = {
  articles: NewsArticle[]
  categories: { value: string; label: string }[]
  labels: { filterLabel: string; all: string; soon: string; note: string }
}

/** Resource cards with a topic filter. Articles are announced, not yet published. */
export function NewsList({ articles, categories, labels }: Props) {
  const [active, setActive] = useState('all')
  const shown = active === 'all' ? articles : articles.filter((a) => a.category === active)

  return (
    <>
      <div className="filtres" role="group" aria-label={labels.filterLabel} style={{ marginBottom: 30 }}>
        {[{ value: 'all', label: labels.all }, ...categories].map((c) => (
          <button key={c.value} className="filtre" type="button" aria-pressed={active === c.value} onClick={() => setActive(c.value)}>{c.label}</button>
        ))}
      </div>
      <div className="fiches">
        {shown.map((a) => (
          <article key={a.title} className="fiche-article">
            <div className="haut"><span className="theme">{a.categoryLabel}</span><span className="bientot">{labels.soon}</span></div>
            <h3>{a.title}</h3>
            <p>{a.excerpt}</p>
          </article>
        ))}
      </div>
      <p className="note-bas">{labels.note}</p>
    </>
  )
}
