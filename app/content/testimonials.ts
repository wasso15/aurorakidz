import type { Localized } from '../i18n/config'
import type { ProgramId } from '../lib/site'
import type { PhotoKey } from './photos'

export type TestimonialKind = 'parent' | 'child' | 'school'

/**
 * VIDEO TESTIMONIALS — SAMPLE ENTRIES. Replace them with Aurora Kidz's real videos, then set
 * `videosAreSamples` to false.
 *
 * For each video, give either:
 *  - `file`: a video placed in /public/videos, e.g. '/videos/maman-yasmine.mp4' (keep it short and light), or
 *  - `youtube`: the id of a YouTube video, e.g. 'dQw4w9WgXcQ'.
 * Without `file` or `youtube`, the card opens a "video coming soon" notice.
 */
export const videosAreSamples = true

export type VideoTestimonial = {
  id: string
  kind: TestimonialKind
  program?: ProgramId
  name: Localized
  role: Localized
  /** The strongest sentence of the video, shown on the featured card. */
  quote?: Localized
  duration: string
  poster: PhotoKey
  file?: string
  youtube?: string
}

export const videoTestimonials: VideoTestimonial[] = [
  {
    id: 'parent-bootcamp', kind: 'parent', program: 'bootcamp', duration: '2:10', poster: 'smile',
    name: { fr: 'Prénom Nom', en: 'First name Last name' },
    role: { fr: "Maman d'une participante au Bootcamp", en: 'Mother of a Bootcamp participant' },
    quote: { fr: 'Ici, la phrase la plus forte de la vidéo, reprise en toutes lettres.', en: 'Here, the strongest sentence of the video, written out in full.' },
  },
  {
    id: 'child-bootcamp', kind: 'child', program: 'bootcamp', duration: '0:48', poster: 'girlLaptop',
    name: { fr: 'Prénom, 10 ans', en: 'First name, 10' },
    role: { fr: 'Participante au Bootcamp', en: 'Bootcamp participant' },
  },
  {
    id: 'parent-2', kind: 'parent', program: 'bootcamp', duration: '1:32', poster: 'three',
    name: { fr: 'Prénom Nom', en: 'First name Last name' },
    role: { fr: "Maman d'un participant", en: 'Mother of a participant' },
  },
  {
    id: 'child-impact', kind: 'child', program: 'impact', duration: '0:55', poster: 'pupil',
    name: { fr: 'Prénom, 12 ans', en: 'First name, 12' },
    role: { fr: 'Participant au programme Impact', en: 'Impact program participant' },
    quote: { fr: 'Ici, la phrase la plus forte de la vidéo.', en: 'Here, the strongest sentence of the video.' },
  },
  {
    id: 'school-teacher', kind: 'school', program: 'schoollab', duration: '2:05', poster: 'teacher',
    name: { fr: 'Prénom Nom', en: 'First name Last name' },
    role: { fr: 'Enseignant dans une école partenaire', en: 'Teacher at a partner school' },
    quote: { fr: 'Ici, la phrase la plus forte de la vidéo.', en: 'Here, the strongest sentence of the video.' },
  },
  {
    id: 'parent-3', kind: 'parent', duration: '1:14', poster: 'glasses',
    name: { fr: 'Prénom Nom', en: 'First name Last name' },
    role: { fr: "Maman d'une participante", en: 'Mother of a participant' },
  },
]

/** Written testimonials, taken from the previous version of the site. */
export type WrittenTestimonial = {
  id: string
  kind: TestimonialKind
  program: ProgramId
  name: Localized
  role: Localized
  text: Localized
}

export const writtenTestimonials: WrittenTestimonial[] = [
  {
    id: 'yasmine', kind: 'parent', program: 'bootcamp',
    name: { fr: 'Maman de Yasmine, 11 ans', en: 'Mother of Yasmine, 11' },
    role: { fr: 'Parent · Aurora Kidz Bootcamp', en: 'Parent · Aurora Kidz Bootcamp' },
    text: {
      fr: "Ma fille a transformé sa relation à l'écran. Elle crée maintenant de petites animations avec ses amis et sa confiance en elle a décollé.",
      en: 'My daughter has changed her relationship with screens. She now makes little animations with her friends and her self-confidence has soared.',
    },
  },
  {
    id: 'ngaliema', kind: 'school', program: 'schoollab',
    name: { fr: 'Directeur, école primaire de Ngaliema', en: 'Head teacher, primary school in Ngaliema' },
    role: { fr: 'Partenaire · Aurora SchoolLab', en: 'Partner · Aurora SchoolLab' },
    text: {
      fr: 'Le programme a transformé notre approche pédagogique. Les enseignants sont plus équipés, les élèves plus engagés. Un vrai changement de culture.',
      en: 'The program has transformed the way we teach. Teachers are better equipped, students more engaged. A real change of culture.',
    },
  },
  {
    id: 'ngo', kind: 'school', program: 'impact',
    name: { fr: 'ONG partenaire internationale', en: 'International partner NGO' },
    role: { fr: 'Partenaire · Aurora Kidz Impact', en: 'Partner · Aurora Kidz Impact' },
    text: {
      fr: "L'impact sur les enfants vulnérables est remarquable. La dignité et la bienveillance avec lesquelles Aurora Kidz travaille font la différence.",
      en: 'The impact on vulnerable children is remarkable. The dignity and kindness with which Aurora Kidz works make all the difference.',
    },
  },
]
