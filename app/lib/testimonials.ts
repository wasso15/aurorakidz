import type { LightboxLabels } from '../components/Lightbox'
import type { TestimonialLabels, VideoItem, WrittenItem } from '../components/Testimonials'
import { photoUrl } from '../content/photos'
import { videosAreSamples, videoTestimonials, writtenTestimonials } from '../content/testimonials'
import type { Locale } from '../i18n/config'
import type { Dictionary } from '../i18n/dictionaries'
import type { ProgramId } from './site'

export const viewerLabels = (dict: Dictionary): LightboxLabels => ({
  viewer: dict.gallery.viewer,
  close: dict.common.close,
  previous: dict.common.previous,
  next: dict.common.next,
  pendingTitle: dict.testimonials.pendingTitle,
  pendingText: dict.testimonials.pendingText,
})

/** Testimonials ready for display in one language, optionally limited to one program. */
export function getTestimonials(lang: Locale, dict: Dictionary, program?: ProgramId) {
  const t = dict.testimonials
  const videos: VideoItem[] = videoTestimonials
    .filter((v) => !program || v.program === program)
    .map((v) => ({
      id: v.id,
      kind: v.kind,
      badge: v.program ? `${t.kind[v.kind]} · ${dict.programs[v.program].name}` : t.kind[v.kind],
      name: v.name[lang],
      role: v.role[lang],
      quote: v.quote?.[lang],
      duration: v.duration,
      wide: photoUrl(v.poster, 1200, 860, true),
      large: photoUrl(v.poster, 1600, 1000, true),
      file: v.file,
      youtube: v.youtube,
    }))
  const written: WrittenItem[] = writtenTestimonials
    .filter((w) => !program || w.program === program)
    .map((w) => ({ id: w.id, kind: w.kind, name: w.name[lang], role: w.role[lang], text: w.text[lang] }))
  const labels: TestimonialLabels = {
    eyebrow: t.eyebrow, filterLabel: t.filterLabel, all: t.all, parent: t.parent, child: t.child, school: t.school,
    play: t.play, dataNote: t.dataNote, videoOf: t.videoOf,
    carousel: t.carousel, position: t.position, pause: t.pause, resume: t.resume, previous: dict.common.previous, next: dict.common.next,
  }
  return { videos, written, labels, viewer: viewerLabels(dict), sample: videosAreSamples && dict.common.example }
}
