import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowIcon } from './icons'

/** Renders "A title with a *highlighted* word": the part between asterisks is set in the serif accent. */
export function Accent({ text }: { text: string }) {
  return (
    <>
      {text.split('*').map((part, i) => (i % 2 ? <span key={i} className="serif">{part}</span> : part))}
    </>
  )
}

/** Title without its accent markers, for attributes and metadata. */
export const plain = (text: string) => text.replace(/\*/g, '')

type ButtonProps = {
  href: string
  variant?: 'carmin' | 'soleil' | 'encre' | 'ligne'
  small?: boolean
  children: ReactNode
}

/** Pill button. Large filled buttons carry an arrow in a circle. */
export function ButtonLink({ href, variant = 'carmin', small = false, children }: ButtonProps) {
  const className = `btn btn-${variant}${small ? ' btn-sm' : ''}`
  const content = (
    <>
      {children}
      {!small && variant !== 'ligne' && <span className="ar"><ArrowIcon /></span>}
    </>
  )
  // mailto: and https: links are not routes
  return /^[a-z]+:/.test(href) ? <a className={className} href={href}>{content}</a> : <Link className={className} href={href}>{content}</Link>
}

/** Small uppercase label above a title; `sample` flags placeholder content. */
export function Eyebrow({ children, sample }: { children: ReactNode; sample?: string | false }) {
  return (
    <span className="eyebrow">
      {children}
      {sample ? <span className="ex">{sample}</span> : null}
    </span>
  )
}

type HeaderProps = { eyebrow: string; title: string; sample?: string | false; children?: ReactNode }

/** Section header: eyebrow and title on the left, optional text or button on the right. */
export function SectionHeader({ eyebrow, title, sample, children }: HeaderProps) {
  return (
    <div className="entete">
      <div>
        <Eyebrow sample={sample}>{eyebrow}</Eyebrow>
        <h2><Accent text={title} /></h2>
      </div>
      {children}
    </div>
  )
}

/** Structured data for search engines. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}
