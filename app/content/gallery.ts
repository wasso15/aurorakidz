import type { Localized } from '../i18n/config'
import type { ProgramId } from '../lib/site'
import type { PhotoKey } from './photos'

/**
 * GALLERY — SAMPLE ALBUMS. Replace them with Aurora Kidz's real activities, then set
 * `albumsAreSamples` to false. Albums are sorted by date automatically, most recent first.
 *
 * Each album shows a few `views`; `photoCount` and `videoCount` are the totals of the album.
 * Shapes of a view: 'l' large, 'w' wide, 'h' tall arch, 'd' small. A row is full when the
 * weights add up to 24: l = 12, w = 6, h = 6, d = 3 (e.g. l + w + d + d).
 */
export const albumsAreSamples = true

export type AlbumCategory = ProgramId | 'event'
export type AlbumView = {
  shape: 'l' | 'w' | 'h' | 'd'
  photo: PhotoKey
  /** Set for a video: its duration, and its file (/public/videos/…) or YouTube id once available. */
  video?: { duration: string; file?: string; youtube?: string }
}
export type Album = {
  id: string
  /** First day of the activity, as YYYY-MM-DD. */
  date: string
  category: AlbumCategory
  title: Localized
  place: Localized
  text: Localized
  photoCount: number
  videoCount: number
  views: AlbumView[]
}

const kinshasa = { fr: 'Kinshasa', en: 'Kinshasa' }

const list: Album[] = [
  {
    id: 'bootcamp-ete-2026', date: '2026-08-03', category: 'bootcamp', photoCount: 24, videoCount: 2,
    title: { fr: 'Bootcamp des grandes vacances', en: 'Summer holiday Bootcamp' },
    place: { fr: 'Gombe', en: 'Gombe' },
    text: { fr: 'Deux semaines de code et de robotique, et une présentation devant les parents le dernier jour.', en: 'Two weeks of coding and robotics, and a presentation to parents on the last day.' },
    views: [{ shape: 'l', photo: 'above' }, { shape: 'w', photo: 'group' }, { shape: 'd', photo: 'headphones' }, { shape: 'd', photo: 'girlLaptop', video: { duration: '1:20' } }],
  },
  {
    id: 'portes-ouvertes-2026', date: '2026-06-13', category: 'event', photoCount: 12, videoCount: 1,
    title: { fr: 'Journée portes ouvertes', en: 'Open day' },
    place: kinshasa,
    text: { fr: "Les familles découvrent les ateliers et rencontrent l'équipe.", en: 'Families discover the workshops and meet the team.' },
    views: [{ shape: 'h', photo: 'girls' }, { shape: 'h', photo: 'smile' }, { shape: 'l', photo: 'crowd' }],
  },
  {
    id: 'formation-enseignants-2026', date: '2026-03-16', category: 'schoollab', photoCount: 15, videoCount: 0,
    title: { fr: 'Formation des enseignants', en: 'Teacher training' },
    place: { fr: 'École partenaire', en: 'Partner school' },
    text: { fr: 'Trois jours de formation pour intégrer le numérique en classe.', en: 'Three days of training to bring digital tools into the classroom.' },
    views: [{ shape: 'w', photo: 'teacher' }, { shape: 'w', photo: 'pair' }, { shape: 'd', photo: 'trainer' }, { shape: 'd', photo: 'keyboard' }, { shape: 'd', photo: 'three' }, { shape: 'd', photo: 'classroom' }],
  },
  {
    id: 'impact-fin-annee-2025', date: '2025-12-13', category: 'impact', photoCount: 18, videoCount: 1,
    title: { fr: "Atelier de fin d'année du programme Impact", en: 'Impact program end-of-year workshop' },
    place: kinshasa,
    text: { fr: 'Les enfants du programme Impact présentent leurs premières créations.', en: 'Children from the Impact program present their first creations.' },
    views: [{ shape: 'h', photo: 'friends' }, { shape: 'l', photo: 'row' }, { shape: 'd', photo: 'pupil' }, { shape: 'd', photo: 'jersey', video: { duration: '0:45' } }],
  },
  {
    id: 'bootcamp-ete-2025', date: '2025-08-04', category: 'bootcamp', photoCount: 20, videoCount: 1,
    title: { fr: "Bootcamp d'été", en: 'Summer Bootcamp' },
    place: { fr: 'Ngaliema', en: 'Ngaliema' },
    text: { fr: 'Programmation pour les plus jeunes, robotique pour les plus grands.', en: 'Coding for the youngest, robotics for the older ones.' },
    views: [{ shape: 'l', photo: 'tablet' }, { shape: 'h', photo: 'little' }, { shape: 'h', photo: 'teen' }],
  },
  {
    id: 'plein-air-2024', date: '2024-07-20', category: 'event', photoCount: 14, videoCount: 0,
    title: { fr: 'Ateliers en plein air', en: 'Open-air workshops' },
    place: kinshasa,
    text: { fr: 'Une journée de découverte hors les murs, ouverte aux enfants du quartier.', en: 'A day of discovery outside the classroom, open to children from the neighbourhood.' },
    views: [{ shape: 'l', photo: 'outdoors' }, { shape: 'w', photo: 'hands' }, { shape: 'd', photo: 'writing' }, { shape: 'd', photo: 'profile' }],
  },
]

export const albums = [...list].sort((a, b) => b.date.localeCompare(a.date))
