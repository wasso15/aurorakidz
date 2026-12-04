import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { GalleryTimeline, type GalleryAlbum, type GalleryLabels } from '../../components/GalleryTimeline'
import { Accent, Eyebrow, JsonLd } from '../../components/ui'
import { albums, albumsAreSamples, type AlbumView } from '../../content/gallery'
import { photoUrl, photos } from '../../content/photos'
import { isLocale } from '../../i18n/config'
import { getDictionary } from '../../i18n/dictionaries'
import { breadcrumbJsonLd, pageMetadata } from '../../lib/seo'
import { viewerLabels } from '../../lib/testimonials'

type Props = { params: Promise<{ lang: string }> }
const path = '/gallery'

// thumbnail size of each shape of view
const size: Record<AlbumView['shape'], [number, number]> = { l: [900, 700], w: [900, 350], h: [500, 780], d: [500, 380] }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  return isLocale(lang) ? pageMetadata(lang, path, getDictionary(lang).meta.pages.gallery) : {}
}

export default async function GalleryPage({ params }: Props) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = getDictionary(lang)
  const g = dict.gallery
  const c = dict.common
  const monthName = new Intl.DateTimeFormat(lang, { month: 'long', timeZone: 'UTC' })
  const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

  const items: GalleryAlbum[] = albums.map((album) => {
    const last = album.views[album.views.length - 1]
    const hidden = album.photoCount - album.views.filter((v) => !v.video).length
    return {
      id: album.id,
      year: Number(album.date.slice(0, 4)),
      month: capitalize(monthName.format(new Date(album.date))),
      category: album.category,
      categoryLabel: album.category === 'event' ? g.event : dict.programs[album.category].name,
      title: album.title[lang],
      place: album.place[lang],
      text: album.text[lang],
      counts: [
        `${album.photoCount} ${c.photos}`,
        ...(album.videoCount ? [`${album.videoCount} ${album.videoCount > 1 ? c.videos : c.video}`] : []),
      ],
      views: album.views.map((view) => ({
        shape: view.shape,
        thumb: photoUrl(view.photo, ...size[view.shape], view.shape === 'h'),
        large: photoUrl(view.photo, 1600),
        alt: photos[view.photo].alt[lang],
        video: view.video,
        // the last small photo of an album announces the ones that are not displayed
        more: view === last && view.shape === 'd' && !view.video && hidden > 0 ? hidden : undefined,
      })),
    }
  })

  const labels: GalleryLabels = {
    filterLabel: g.filterLabel, goTo: g.goTo, goToLabel: g.goToLabel, zoom: g.zoom, playVideo: g.playVideo, more: g.more, photos: c.photos, end: g.end,
    filters: [
      { value: 'all', label: g.all },
      { value: 'bootcamp', label: dict.programs.bootcamp.name },
      { value: 'impact', label: dict.programs.impact.name },
      { value: 'schoollab', label: dict.programs.schoollab.name },
      { value: 'event', label: g.events },
    ],
  }
  const total = (key: 'photoCount' | 'videoCount') => albums.reduce((sum, album) => sum + album[key], 0)

  return (
    <>
      <div className="hero-galerie">
        <div className="wrap">
          <div className="grille">
            <div>
              <Eyebrow sample={albumsAreSamples && g.sampleSuffix}>{g.eyebrow}</Eyebrow>
              <h1 style={{ marginTop: 22 }}><Accent text={g.title} /></h1>
              <p className="lede">{g.lede}</p>
            </div>
            <div className="compte">
              <div><b>{albums.length}</b>{g.albums}</div>
              <div><b>{total('photoCount')}</b>{c.photos}</div>
              <div><b>{total('videoCount')}</b>{c.videos}</div>
            </div>
          </div>
        </div>
      </div>

      <GalleryTimeline albums={items} labels={labels} viewer={viewerLabels(dict)} />

      <JsonLd data={breadcrumbJsonLd(lang, [[dict.nav.gallery, path]])} />
    </>
  )
}
