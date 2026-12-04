import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { NewsList } from '../../components/NewsList'
import { PageHero } from '../../components/sections'
import { JsonLd } from '../../components/ui'
import { isLocale } from '../../i18n/config'
import { getDictionary } from '../../i18n/dictionaries'
import { breadcrumbJsonLd, pageMetadata } from '../../lib/seo'

type Props = { params: Promise<{ lang: string }> }
const path = '/news'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  return isLocale(lang) ? pageMetadata(lang, path, getDictionary(lang).meta.pages.news) : {}
}

export default async function NewsPage({ params }: Props) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = getDictionary(lang)
  const n = dict.news
  const categories = Object.entries(n.categories).map(([value, label]) => ({ value, label }))
  const labelOf = (category: string) => categories.find((c) => c.value === category)?.label ?? ''

  return (
    <>
      <PageHero eyebrow={n.eyebrow} title={n.title} lede={n.lede} />
      <section className="wrap" style={{ paddingTop: 48 }}>
        <NewsList
          articles={n.articles.map((a) => ({ ...a, categoryLabel: labelOf(a.category) }))}
          categories={categories}
          labels={{ filterLabel: n.filterLabel, all: n.all, soon: dict.common.soon, note: n.note }}
        />
      </section>
      <JsonLd data={breadcrumbJsonLd(lang, [[dict.nav.news, path]])} />
    </>
  )
}
