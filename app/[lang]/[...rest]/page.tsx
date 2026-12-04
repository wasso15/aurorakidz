import { notFound } from 'next/navigation'
import { constructionMetadata, UnderConstruction } from '../../components/UnderConstruction'
import { isLocale } from '../../i18n/config'
import { missionDonatePath, routes, siteOpen } from '../../lib/site'

type Props = { params: Promise<{ lang: string; rest: string[] }> }

// Any address that matches no page ends here: a page of the site that is not open yet shows "under
// construction", the others show the 404 page in the site's language.
export const dynamicParams = true
export const generateStaticParams = () => (siteOpen ? [] : routes.filter((r) => r && r !== missionDonatePath).map((r) => ({ rest: r.slice(1).split('/') })))

const waiting = (rest: string[]) => !siteOpen && (routes as readonly string[]).includes('/' + rest.join('/'))

export async function generateMetadata({ params }: Props) {
  const { lang, rest } = await params
  return isLocale(lang) && waiting(rest) ? constructionMetadata(lang) : {}
}

export default async function UnknownPage({ params }: Props) {
  const { lang, rest } = await params
  if (!isLocale(lang) || !waiting(rest)) notFound()
  return <UnderConstruction lang={lang} path={'/' + rest.join('/')} />
}
