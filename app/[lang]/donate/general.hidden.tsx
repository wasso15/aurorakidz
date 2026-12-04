import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { DonationWidget } from '../../components/DonationWidget'
import { CheckIcon } from '../../components/icons'
import { Cards } from '../../components/sections'
import { Accent, ButtonLink, Eyebrow, JsonLd, SectionHeader } from '../../components/ui'
import { isLocale } from '../../i18n/config'
import { getDictionary } from '../../i18n/dictionaries'
import { breadcrumbJsonLd, pageMetadata } from '../../lib/seo'
import { href, mailto } from '../../lib/site'

type Props = { params: Promise<{ lang: string }> }
const path = '/donate'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  return isLocale(lang) ? pageMetadata(lang, path, getDictionary(lang).meta.pages.donate) : {}
}

export default async function DonatePage({ params }: Props) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = getDictionary(lang)
  const d = dict.donate

  return (
    <>
      <div className="hero-don">
        <div className="wrap">
          <div className="grille">
            <div>
              <Eyebrow>{d.eyebrow}</Eyebrow>
              <h1 style={{ marginTop: 20 }}><Accent text={d.title} /></h1>
              <p className="lede">{d.lede}</p>
              <ul className="usages">{dict.donation.uses.map((use) => <li key={use}><CheckIcon />{use}</li>)}</ul>
            </div>
            <DonationWidget id="give" labels={dict.donation} mailto={mailto(dict.donation.mailSubject)} />
          </div>
        </div>
      </div>

      <section className="wrap" id="sponsor">
        <div className="recit">
          <div>
            <Eyebrow>{d.sponsor.eyebrow}</Eyebrow>
            <h2 style={{ marginTop: 16 }}><Accent text={d.sponsor.title} /></h2>
          </div>
          <div>
            <p>{d.usesText}</p>
            <p>{d.sponsor.text}</p>
            <div className="cta">
              <ButtonLink href="#give">{d.sponsor.cta}</ButtonLink>
              <ButtonLink href={href(lang, '/programs/impact')} variant="ligne">{d.programCta}</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <SectionHeader eyebrow={d.other.eyebrow} title={d.other.title}>
          <ButtonLink href={mailto(dict.about.partners.subject)} variant="encre">{dict.common.becomePartner}</ButtonLink>
        </SectionHeader>
        <Cards items={d.other.items} columns={4} />
      </section>

      <JsonLd data={breadcrumbJsonLd(lang, [[dict.footer.supportUs, path]])} />
    </>
  )
}
