import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { DonationWidget } from '../components/DonationWidget'
import { HeroRotator, type HeroCampaign } from '../components/HeroRotator'
import { CheckIcon, FeatureIcon } from '../components/icons'
import { ArchSplit, Cards, ProgramCards, Stats } from '../components/sections'
import { Testimonials } from '../components/Testimonials'
import { Accent, ButtonLink, Eyebrow, SectionHeader } from '../components/ui'
import { campaign, campaignIsSample } from '../content/campaign'
import { albums, albumsAreSamples } from '../content/gallery'
import { photoUrl, photos } from '../content/photos'
import { homeStatKeys } from '../content/stats'
import { isLocale } from '../i18n/config'
import { getDictionary } from '../i18n/dictionaries'
import { campaignWindow } from '../lib/campaign'
import { pageMetadata } from '../lib/seo'
import { href, mailto } from '../lib/site'
import { getTestimonials } from '../lib/testimonials'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  return isLocale(lang) ? pageMetadata(lang, '') : {}
}

export default async function HomePage({ params }: Props) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = getDictionary(lang)
  const h = dict.home
  const hero = h.hero
  const testimonials = getTestimonials(lang, dict)
  const example = dict.common.example
  // announcement that alternates with the hero while a campaign is on (see app/content/campaign.ts)
  const heroCampaign: HeroCampaign | null = campaign && campaignWindow && {
    program: campaign.program,
    ...campaignWindow,
    label: campaign.label[lang],
    badge: campaign.badge[lang],
    title: campaign.title[lang],
    facts: campaign.facts.map((fact) => fact[lang]),
    cta: { label: campaign.cta.label[lang], href: href(lang, campaign.cta.path) },
    secondary: { label: campaign.secondary.label[lang], href: href(lang, campaign.secondary.path) },
    image: { src: photoUrl(campaign.photo, 900, 1040, true), alt: photos[campaign.photo].alt[lang] },
    sample: campaignIsSample ? example : null,
  }
  const monthYear = new Intl.DateTimeFormat(lang, { month: 'short', year: 'numeric', timeZone: 'UTC' })

  return (
    <>
      {/* ───────── Hero ───────── */}
      <HeroRotator campaign={heroCampaign} labels={hero.rotation}>
        <div className="hero">
          <div className="wrap">
            <div className="grille">
              <div>
                <Eyebrow>{hero.eyebrow}</Eyebrow>
                <h1 style={{ marginTop: 22 }}>
                  {hero.title.split('*')[0]}
                  <span className="serif">
                    {hero.title.split('*')[1]}
                    <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M3 14C60 2 110 18 160 9s90-6 137 3" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                    </svg>
                  </span>
                </h1>
                <p className="lede">{hero.lede}</p>
                <div className="cta">
                  <ButtonLink href={href(lang, '/programs/bootcamp#sessions')}>{dict.common.enroll}</ButtonLink>
                  <ButtonLink href={href(lang, '/donate')} variant="ligne">{dict.common.supportChild}</ButtonLink>
                </div>
                <div className="aiguillage">
                  <span>{hero.youAre}</span>
                  <Link className="puce" href={href(lang, '/programs/bootcamp')}>{hero.parent}</Link>
                  <Link className="puce" href={href(lang, '/programs/schoollab')}>{hero.school}</Link>
                  <Link className="puce" href={href(lang, '/donate')}>{hero.donor}</Link>
                  <Link className="puce" href={href(lang, '/about#partners')}>{hero.company}</Link>
                </div>
              </div>
              <div className="collage">
                <div className="soleil" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <div className="arche"><img src={photoUrl('girlLaptop', 900, 1200, true)} alt={hero.imageAlt} width={900} height={1200} fetchPriority="high" /></div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <div className="vignette"><img src={photoUrl('headphones', 520, 560)} alt={hero.thumbAlt} width={520} height={560} /></div>
                <div className="code" aria-hidden="true">
                  <u>{hero.code[0]}</u> {hero.code[1]}<br />
                  &nbsp;&nbsp;<em>{hero.code[2]}</em> {hero.code[3]}<br />
                  &nbsp;&nbsp;<em>{hero.code[4]}</em> {hero.code[5]}
                </div>
                <div className="fiche">
                  <small>{hero.cardLabel}</small>
                  <b>{hero.cardTitle}</b>
                  {hero.cardText}
                </div>
                <svg className="tampon" viewBox="0 0 120 120" aria-hidden="true">
                  <defs><path id="stamp-circle" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" /></defs>
                  <circle cx="60" cy="60" r="58" fill="var(--creme)" />
                  <text><textPath href="#stamp-circle">{hero.stamp}</textPath></text>
                  <image href="/logo.png" x="39" y="44" width="42" height="32" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </HeroRotator>

      <div className="ruban-zone">
        <div className="ruban" aria-hidden="true">
          <div>{[...h.ribbon, ...h.ribbon].map((word, i) => <span key={i}>{word}</span>)}</div>
        </div>
      </div>

      {/* ───────── Programs ───────── */}
      <section className="wrap" id="programs">
        <SectionHeader eyebrow={h.programs.eyebrow} title={h.programs.title}><p>{h.programs.text}</p></SectionHeader>
        <ProgramCards lang={lang} dict={dict} />
      </section>

      {/* ───────── Approach ───────── */}
      <section className="wrap" style={{ paddingTop: 0 }}>
        <SectionHeader eyebrow={h.approach.eyebrow} title={h.approach.title} />
        <div className="bento">
          <div className="tuile t-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photoUrl('group', 1000, 1000, true)} alt={h.approach.photoAlt} loading="lazy" width={1000} height={1000} />
            <div><h3>{h.approach.tiles[0].title}</h3><p>{h.approach.tiles[0].text}</p></div>
          </div>
          <div className="tuile t-a"><FeatureIcon name="team" /><h3>{h.approach.tiles[1].title}</h3><p>{h.approach.tiles[1].text}</p></div>
          <div className="tuile t-b"><FeatureIcon name="heart" /><h3>{h.approach.tiles[2].title}</h3><p>{h.approach.tiles[2].text}</p></div>
          <div className="tuile t-c"><FeatureIcon name="shield" /><h3>{h.approach.tiles[3].title}</h3><p>{h.approach.tiles[3].text}</p></div>
          <div className="tuile t-d"><FeatureIcon name="code" /><h3>{h.approach.tiles[4].title}</h3><p>{h.approach.tiles[4].text}</p></div>
        </div>
      </section>

      {/* ───────── Testimonials ───────── */}
      <Testimonials layout="full" title={dict.testimonials.title} {...testimonials} />

      {/* ───────── Impact figures ───────── */}
      <section className="wrap" id="impact">
        <SectionHeader eyebrow={h.stats.eyebrow} title={h.stats.title}>
          <ButtonLink href={href(lang, '/impact')} variant="ligne">{h.stats.cta}</ButtonLink>
        </SectionHeader>
        <Stats dict={dict} keys={homeStatKeys} />
      </section>

      {/* ───────── Schools ───────── */}
      <section className="wrap ecoles" id="schools" style={{ paddingTop: 0 }}>
        <ArchSplit photo="trainer" alt={h.schools.imageAlt}>
          <Eyebrow>{h.schools.eyebrow}</Eyebrow>
          <h2 style={{ marginTop: 16 }}><Accent text={h.schools.title} /></h2>
          <Cards items={dict.steps} />
          <ButtonLink href={href(lang, '/programs/schoollab')}>{dict.programs.schoollab.cta}</ButtonLink>
        </ArchSplit>
      </section>

      {/* ───────── Gallery preview ───────── */}
      <section className="wrap" id="gallery" style={{ paddingTop: 0 }}>
        <SectionHeader eyebrow={h.gallery.eyebrow} title={h.gallery.title} sample={albumsAreSamples && example}>
          <ButtonLink href={href(lang, '/gallery')} variant="encre">{h.gallery.cta}</ButtonLink>
        </SectionHeader>
        <div className="film">
          {albums.slice(0, 5).map((album, i) => {
            const photo = album.views[0].photo
            return (
              <Link key={album.id} href={href(lang, `/gallery#y${album.date.slice(0, 4)}`)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={i % 2 ? photoUrl(photo, 460, 680, true) : photoUrl(photo, 620, 730)} alt={photos[photo].alt[lang]} loading="lazy" />
                <span className="puce">{monthYear.format(new Date(album.date))}</span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* ───────── Donate ───────── */}
      <div className="wrap" id="donate">
        <div className="don">
          <div>
            <Eyebrow>{h.donate.eyebrow}</Eyebrow>
            <h2 style={{ marginTop: 16 }}><Accent text={h.donate.title} /></h2>
            <p className="lede">{h.donate.text}</p>
            <ul className="usages">{dict.donation.uses.map((use) => <li key={use}><CheckIcon />{use}</li>)}</ul>
          </div>
          <DonationWidget labels={dict.donation} mailto={mailto(dict.donation.mailSubject)} />
        </div>
      </div>

      {/* ───────── News ───────── */}
      <section className="wrap" id="news" style={{ paddingBottom: 0 }}>
        <SectionHeader eyebrow={h.news.eyebrow} title={h.news.title}>
          <ButtonLink href={href(lang, '/news')} variant="ligne">{h.news.cta}</ButtonLink>
        </SectionHeader>
        <div className="fiches">
          {dict.news.articles.slice(1, 4).map((a) => (
            <article key={a.title} className="fiche-article">
              <div className="haut">
                <span className="theme">{dict.news.categories[a.category as keyof typeof dict.news.categories]}</span>
                <span className="bientot">{dict.common.soon}</span>
              </div>
              <h3>{a.title}</h3>
              <p>{a.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
