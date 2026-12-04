import { notFound } from 'next/navigation'
import { constructionMetadata, UnderConstruction } from '../components/UnderConstruction'
import { isLocale } from '../i18n/config'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props) {
  const { lang } = await params
  return isLocale(lang) ? constructionMetadata(lang) : {}
}

// the real home page waits in page.hidden.tsx
export default async function HomePage({ params }: Props) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  return <UnderConstruction lang={lang} path="" />
}
