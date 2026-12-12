import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { missionNumber } from '../../components/MissionDetails'
import { MissionDonationForm } from '../../components/MissionDonationForm'
import { MissionDays, VideoButton } from '../../components/MissionInteractive'
import { Accent, JsonLd } from '../../components/ui'
import { missionPage as facts } from '../../content/missionPage'
import { currentMission, film, missionDonation, missionPaymentPattern } from '../../content/tour'
import { isLocale } from '../../i18n/config'
import { getDictionary } from '../../i18n/dictionaries'
import { exchangeRate } from '../../lib/currency'
import { manualTotals } from '../../lib/donations'
import { activeNetworks, missionTotals, payinFees, saspayEnabled, saspaySandbox } from '../../lib/saspay'
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from '../../lib/seo'
import { absoluteUrl, contactLink, href, mailto, missionDonatePath, site, siteOpen } from '../../lib/site'
import './mission.css'

/** Icons of the three points under the donation form: fees, phone, report. */
const trustIcon = (path: React.ReactNode) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{path}</svg>
const trustIcons = [
  trustIcon(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  trustIcon(<><rect x="7" y="3" width="10" height="18" rx="2" /><path d="M11 17h2" /></>),
  trustIcon(<><path d="M6 3h9l3 3v15H6z" /><path d="M9 11h6M9 15h6" /></>),
]

type Props = { params: Promise<{ lang: string }> }

// the amount already collected is read from SasPay at most every 5 minutes
export const revalidate = 300

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  const n = missionNumber(facts.mission)
  const page = getDictionary(lang).meta.pages.missionDonate
  return pageMetadata(lang, missionDonatePath, { title: page.title.replace('{n}', n), description: page.description.replace('{n}', n) })
}

const Play = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>
const Arrow = () => <span className="m-fleche"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
const itemIcons = ['M5.5 5h13A1.5 1.5 0 0 1 20 6.5V16H4V6.5A1.5 1.5 0 0 1 5.5 5zM2 19h20', 'M4.5 7h15a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM15.5 9.2a2.8 2.8 0 1 1 0 5.6 2.8 2.8 0 0 1 0-5.6M6 10.5h3M6 13.5h3M5 17v2M19 17v2', 'M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8zM9 8V6a3 3 0 0 1 6 0v2']

/** Donation page of Mission 01, on its own: it has neither the site's header nor its footer (SiteChrome). */
export default async function MissionDonatePage({ params }: Props) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const t = getDictionary(lang).missionPage
  const dict = getDictionary(lang)

  const [raised, offline, rate, active, fees] = await Promise.all([
    missionTotals({
      metadata: { program: 'impact', mission: String(facts.mission) },
      description: missionPaymentPattern(facts.mission),
      cardCurrency: missionDonation.card.currency,
      mobileCurrency: missionDonation.mobile.currency,
    }),
    // donations received outside the site, typed in /admin
    manualTotals(facts.mission),
    // francs shown in dollars too (app/lib/currency.ts)
    exchangeRate(),
    activeNetworks(),
    payinFees(missionDonation.mobile.country),
  ])
  // the networks SasPay has switched off (or closed to payments) are hidden; all of them if SasPay cannot say
  const available = missionDonation.mobile.networks.filter((n) => (!active || active.has(n.code)) && (!fees || fees.has(n.code)))
  const networks = available.length ? available : missionDonation.mobile.networks
  const config = { ...missionDonation, mobile: { ...missionDonation.mobile, networks } }
  const feeTiers = fees ? Object.fromEntries(networks.map((n) => [n.code, fees.get(n.code) ?? []])) : null

  const money = (n: number, currency = 'USD') => new Intl.NumberFormat(lang, { style: 'currency', currency, maximumFractionDigits: 0 }).format(n)
  const usd = (raised?.totals.USD ?? 0) + (offline?.USD ?? 0) + facts.offlineUsd
  const cdf = (raised?.totals.CDF ?? 0) + (offline?.CDF ?? 0)
  // one figure in dollars when the exchange rate is set, else one figure per currency
  const inDollars = rate ? usd + cdf / rate.cdfPerUsd : cdf ? null : usd
  const rateNote = rate && cdf ? t.stats.rate.replace('{rate}', new Intl.NumberFormat(lang, { maximumFractionDigits: 0 }).format(rate.cdfPerUsd)) : ''
  const received = !raised ? '—' : inDollars !== null ? money(inDollars) : [money(cdf, 'CDF'), usd ? money(usd) : ''].filter(Boolean).join(' + ')
  const goal = facts.goalUsd
  const percent = raised && goal && inDollars !== null ? Math.min(100, (inDollars / goal) * 100) : null

  const open = saspayEnabled && currentMission().number === facts.mission
  const share = `https://wa.me/?text=${encodeURIComponent(t.close.message + absoluteUrl(lang, missionDonatePath))}`
  const offer = (item = '') => (site.whatsapp ? contactLink(t.items.message + item) : mailto(t.items.title, t.items.message + item))
  const other = lang === 'fr' ? 'en' : 'fr'

  const steps = t.selection.steps.map((s, i) => ({ ...s, video: facts.videos.selection[i] }))
  const links = [['#mission', t.nav.mission], ['#budget', t.nav.budget], ['#materiel', t.nav.items], ['#questions', t.nav.questions]]
  const logo = <><Image src="/logo.png" alt="" width={40} height={31} />{t.brand}</>

  return (
    <div className="page-mission">
      <section className="m-hero">
        <header className="m-entete-fixe"><div className="m-wrap m-entete">
          <Link className="m-logo" href={href(lang, siteOpen ? '/programs/impact' : missionDonatePath)}>{logo}</Link>
          <nav aria-label={t.nav.label}>{links.map(([to, label]) => <a key={to} href={to}>{label}</a>)}</nav>
          <a className="m-btn m-carmin petit" href="#donner">{t.give}</a>
        </div></header>
        <div className="m-wrap m-hero-grille">
          <div>
            <h1>{t.hero.title} <em>{t.hero.accent}</em></h1>
            <p>{t.hero.text}</p>
            <div className="m-cta">
              <a className="m-btn m-carmin" href="#donner">{t.give}<Arrow /></a>
              <a className="m-btn m-clair" href="#materiel">{t.giveItems}</a>
            </div>
          </div>
          <figure>
            <div className="m-scene">
              <i className="sol" /><i className="ombre" />
              <Image src="/mission/chair.png" alt={t.hero.chair} width={556} height={745} priority sizes="(max-width: 900px) 70vw, 480px" />
            </div>
          </figure>
        </div>
      </section>

      <section className="m-chiffres" aria-label={t.stats.label}>
        <div className="m-wrap">
          <div className="m-mosaique">
            <div className="m-total">
              {percent !== null ? (
                <svg width="220" height="220" viewBox="0 0 220 220" role="img" aria-label={`${Math.round(percent)} % ${t.stats.ofGoal}`}>
                  <circle cx="110" cy="110" r="88" fill="none" stroke="rgba(251,246,238,.12)" strokeWidth="16" />
                  <circle cx="110" cy="110" r="88" fill="none" stroke="#ffb81c" strokeWidth="16" strokeLinecap="round" className="anneau" strokeDasharray={`${(percent / 100) * 553} 553`} transform="rotate(-90 110 110)" opacity={percent ? 1 : 0} />
                  <text x="110" y="118" textAnchor="middle" fill="#fbf6ee" className="pct">{Math.round(percent)} %</text>
                  <text x="110" y="146" textAnchor="middle" fill="rgba(251,246,238,.7)" fontSize="13">{t.stats.ofGoal}</text>
                </svg>
              ) : null}
              <div>
                <p>{t.stats.raised}</p>
                <b className={received.length > 10 ? 'long' : undefined}>{received}</b>
                {goal ? <p>{t.hero.of} <strong>{money(goal)}</strong> {t.stats.toEquip}</p> : null}
                {rateNote ? <p className="m-taux">{rateNote}</p> : null}
                <a className="m-btn m-creme" href="#donner">{t.stats.cta}</a>
              </div>
            </div>
            <div className="m-enfants">
              <div aria-hidden="true">{[0, 1].map((g) => <span key={g} className="m-groupe">{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</span>)}</div>
              <p><b>{t.stats.children}</b>{t.stats.groups}</p>
            </div>
            <div className="m-dates">
              <ol aria-label={t.stats.daysLabel}>{[26, 27, 28, 29, 30, 31].map((d) => <li key={d}><span>{d === 31 ? t.stats.party : t.stats.month}</span><b>{d}</b></li>)}</ol>
              <p><b>{t.stats.days}</b>{t.stats.daysNote}</p>
            </div>
          </div>
          <p className="m-note">{t.stats.note}</p>
        </div>
      </section>

      <section className="m-film" id="mission">
        <Image src="/mission/film.jpg" alt="" fill sizes="100vw" />
        <div className="m-wrap">
          <h2>{t.why.title}</h2>
          <p>{t.why.text}</p>
          {film.youtube ? (
            <VideoButton className="m-lecteur" youtube={film.youtube} title={`${t.why.watch} : ${t.why.film}`} closeLabel={t.donate.close} youtubeLabel={t.donate.onYoutube}><i><Play /></i><span>{t.why.watch}<small>{t.why.film}</small></span></VideoButton>
          ) : <p className="m-lecteur inactif"><span>{t.why.film}<small>{t.why.soon}</small></span></p>}
        </div>
      </section>

      <section className="m-ateliers" id="ateliers">
        <div className="m-wrap">
          <h2>{t.days.title}</h2>
          <p className="m-chapo">{t.days.text}</p>
          <MissionDays label={t.days.label} tag={t.days.tag} items={t.days.items} />
        </div>
      </section>

      <section className="m-don" id="donner">
        <div className="m-wrap">
          <h2><Accent text={t.donate.title} /></h2>
          <p className="m-chapo">{facts.videos.need ? t.donate.textVideo : t.donate.text}</p>
          <div className="m-don-grille">
            {facts.videos.need ? (
              <VideoButton className="m-short" upright youtube={facts.videos.need} title={`${t.donate.play} : ${t.donate.videoTitle}`} closeLabel={t.donate.close} youtubeLabel={t.donate.onYoutube}>
                <Image src="/mission/short-besoin.jpg" alt="" fill sizes="340px" />
                <span className="m-short-tag">{t.donate.videoTag}</span>
                <i><Play /></i>
                <span className="m-short-texte"><b>{t.donate.videoTitle}</b>{t.donate.videoCaption}</span>
              </VideoButton>
            ) : null}
            <div className="m-don-col">
              <MissionDonationForm lang={lang} labels={t.form} config={config} enabled={open} sandbox={saspaySandbox} mailto={mailto(t.form.mailSubject)} thanksHref={`${href(lang, missionDonatePath)}/thanks`} fees={feeTiers} cdfPerUsd={rate?.cdfPerUsd ?? null} />
              <ul className="m-garanties" aria-label={t.donate.trustLabel}>
                {t.donate.trust.map((item, i) => <li key={item.title}>{trustIcons[i]}<span><b>{item.title}</b>{item.text}</span></li>)}
              </ul>
              {facts.budget.length ? (
                <div className="m-budget" id="budget">
                  <ul>
                    {facts.budget.map((b) => <li key={b.label.fr}><span>{b.label[lang]}</span><b>{money(b.usd)}</b></li>)}
                    <li><b>{t.donate.total}</b><b>{money(facts.budget.reduce((sum, b) => sum + b.usd, 0))}</b></li>
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="m-materiel" id="materiel">
        <div className="m-wrap">
          <div className="m-tete">
            <div><h2>{t.items.title}</h2><p className="m-chapo">{t.items.text}</p></div>
            <a className="m-btn m-encre" href={offer()}>{site.whatsapp ? t.items.whatsapp : t.items.email}</a>
          </div>
          <ul>
            {t.items.list.map((item, i) => {
              const { received: got, needed } = facts.equipment[i]
              return (
                <li key={item.title}>
                  <i><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={itemIcons[i]} /></svg></i>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <div className="m-suivi">
                    {needed ? <span>{t.items.received.replace('{got}', String(got)).replace('{goal}', String(needed))}</span> : null}
                    {i === 0 ? <small>{t.items.urgent}</small> : null}
                  </div>
                  {needed ? <div className="m-jauge" role="img" aria-label={`${t.items.progress} : ${got}/${needed}`}><i style={{ width: `${Math.min(100, (got / needed) * 100)}%` }} /></div> : null}
                  <a className="m-btn m-contour" href={offer(item.title)} aria-label={`${t.items.offer} : ${item.title}`}>{t.items.offer}</a>
                </li>
              )
            })}
          </ul>
          <p className="m-promesses">{t.items.promises.map((p) => <span key={p}>✓ {p}</span>)}</p>
        </div>
      </section>

      <section className="m-choix" id="selection">
        <div className="m-wrap">
          <div className="m-tete"><h2>{t.selection.title}</h2><p>{t.selection.text}</p></div>
          <ol>
            {steps.map((s, i) => {
              const next = i === steps.length - 1
              return (
                <li key={s.title} className={next ? 'suivante' : undefined}>
                  <div className="m-vignette">
                    {next ? <em>{t.selection.next}</em> : null}
                    {s.video ? <VideoButton className="m-ouvrir" youtube={s.video} title={`${t.donate.play} : ${s.title}`} closeLabel={t.donate.close} youtubeLabel={t.donate.onYoutube}><i><Play /></i></VideoButton> : <small>{t.donate.videoSoon}</small>}
                  </div>
                  <span>{t.selection.step.replace('{n}', String(i + 1))}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <section className="m-questions" id="questions">
        <div className="m-wrap">
          <h2>{t.faqTitle}</h2>
          <div>{t.faq.map(({ q, a }, i) => <details key={q} open={i === 0}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <div className="m-flottant"><a className="m-btn m-carmin" href="#donner">{t.give}<Arrow /></a></div>

      <footer className="m-pied" id="partager">
        <div className="m-appel">
          <Image src="/mission/congo-river.webp" alt="" fill sizes="100vw" />
          <div className="m-wrap">
            <h2>{t.close.title}</h2>
            <div className="m-cta">
              <a className="m-btn m-carmin" href="#donner">{t.give}</a>
              <a className="m-btn m-clair" href={share}>{t.close.share}</a>
            </div>
          </div>
        </div>
        <div className="m-wrap m-liens">
          <div><p className="m-logo">{logo}</p><p>{t.footer.text}</p></div>
          <div><b>{t.footer.page}</b>{links.map(([to, label]) => <a key={to} href={to}>{label}</a>)}</div>
          <div><b>{t.footer.write}</b><a href={site.whatsapp ? contactLink('') : `mailto:${site.email}`}>{site.whatsapp ? 'WhatsApp' : site.email}</a>{siteOpen ? <Link href={href(lang)}>{t.footer.site}</Link> : null}<Link href={href(other, missionDonatePath)} hrefLang={other} lang={other}>{t.footer.language}</Link></div>
        </div>
        <div className="m-wrap m-legal"><span>© 2026 Aurora Academy</span><a href="https://commons.wikimedia.org/wiki/File:A_view_of_Congo_River_from_Kinshasa,_Democratic_Republic_of_the_Congo_(DRC).jpg">{t.footer.photo}</a></div>
      </footer>

      <JsonLd data={breadcrumbJsonLd(lang, [[`Mission ${missionNumber(facts.mission)}`, missionDonatePath]])} />
      <JsonLd data={faqJsonLd(t.faq)} />
    </div>
  )
}
