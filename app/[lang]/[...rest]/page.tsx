import { notFound } from 'next/navigation'

// Any address that matches no page ends here, so that the 404 page keeps the site's header, footer and language.
export const dynamicParams = true
export const generateStaticParams = () => []

export default function UnknownPage() {
  notFound()
}
