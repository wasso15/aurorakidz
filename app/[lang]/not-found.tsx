import { NotFoundContent } from '../components/NotFoundContent'
import { locales } from '../i18n/config'
import { getDictionary } from '../i18n/dictionaries'

/** 404 page. It receives no route parameters, so its language is read from the address, in the browser. */
export default function NotFound() {
  const texts = Object.fromEntries(locales.map((l) => [l, getDictionary(l).notFound]))
  return <NotFoundContent texts={texts} />
}
