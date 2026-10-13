import Link from 'next/link'
import type { Locale } from '../i18n/config'
import type { Dictionary } from '../i18n/dictionaries'
import { contactLink, href, mailto, programIds, site } from '../lib/site'
import { Newsletter } from './Newsletter'
import { Accent } from './ui'

export function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const f = dict.footer
  return (
    <footer>
      <div className="wrap">
        <div className="haut">
          <div>
            <h2><Accent text={f.title} /></h2>
            <p>{f.text}</p>
            <Newsletter label={f.newsletterLabel} cta={f.newsletterCta} mailto={mailto(f.newsletterSubject)} body={f.newsletterBody} />
          </div>
          <div>
            <h4>{f.programs}</h4>
            <ul>
              {programIds.map((id) => (
                <li key={id}><Link href={href(lang, `/programs/${id}`)}>{dict.programs[id].name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>{f.organisation}</h4>
            <ul>
              <li><Link href={href(lang, '/about')}>{dict.nav.about}</Link></li>
              <li><Link href={href(lang, '/gallery')}>{dict.nav.gallery}</Link></li>
              <li><Link href={href(lang, '/impact')}>{dict.nav.impact}</Link></li>
              <li><Link href={href(lang, '/news')}>{dict.nav.news}</Link></li>
              <li><Link href={href(lang, '/donate')}>{f.supportUs}</Link></li>
            </ul>
          </div>
          <div>
            <h4>{f.contact}</h4>
            <ul>
              {site.whatsapp ? <li><a href={contactLink('')}>WhatsApp</a></li> : null}
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li>{f.location}</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="geant" aria-hidden="true">aurora kidz</div>
      <div className="wrap">
        <div className="bas">
          <span>© {new Date().getFullYear()} {site.name} · {f.location}</span>
          <span>{f.rights}</span>
        </div>
      </div>
    </footer>
  )
}
