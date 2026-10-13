import type { Localized } from '../i18n/config'

/**
 * Placeholder photos (Unsplash), to be replaced by Aurora Kidz's own pictures.
 * To use a real photo: put the file in /public/photos and set `src` to '/photos/my-file.jpg'.
 */
type Photo = { id?: string; src?: string; alt: Localized }

export const photos = {
  girlLaptop: { id: '1653566031285-8e198bca09d5', alt: { fr: 'Une élève concentrée devant son ordinateur portable', en: 'A schoolgirl focused on her laptop' } },
  headphones: { id: '1638452033979-14fba9e17fbb', alt: { fr: 'Un enfant concentré, casque sur les oreilles', en: 'A focused child wearing headphones' } },
  group: { id: '1637148734636-906c24feeb55', alt: { fr: "Un groupe d'élèves autour d'une table", en: 'A group of pupils around a table' } },
  friends: { id: '1591502843994-4d9433685765', alt: { fr: 'Deux enfants souriants', en: 'Two smiling children' } },
  classroom: { id: '1632215861513-130b66fe97f4', alt: { fr: 'Une enseignante devant ses élèves, en classe', en: 'A teacher in front of her pupils in class' } },
  trainer: { id: '1528901166007-3784c7dd3653', alt: { fr: 'Une formatrice accompagne une apprenante', en: 'A trainer helping a learner' } },
  glasses: { id: '1675250719891-37d4747c9e3d', alt: { fr: 'Une femme devant un ordinateur', en: 'A woman at a computer' } },
  profile: { id: '1653566031471-85365f8d0ae0', alt: { fr: 'Deux participantes de profil', en: 'Two participants in profile' } },
  tablet: { id: '1744973102031-4ed1132a8e45', alt: { fr: 'Une enfant découvre une tablette', en: 'A child discovering a tablet' } },
  pair: { id: '1645620766046-b129a9c5f658', alt: { fr: 'Deux enseignants devant un écran', en: 'Two teachers in front of a screen' } },
  writing: { id: '1660735147965-dcb14529628b', alt: { fr: 'Une élève écrit dans son cahier', en: 'A pupil writing in her notebook' } },
  little: { id: '1697643635403-116830fe9d39', alt: { fr: 'Une petite fille devant un ordinateur portable', en: 'A little girl at a laptop' } },
  row: { id: '1683174411274-2adb89891739', alt: { fr: 'Des élèves attentives en classe', en: 'Attentive pupils in class' } },
  above: { id: '1756142008024-81c8349c8a29', alt: { fr: 'Des enfants penchés sur un ordinateur portable', en: 'Children leaning over a laptop' } },
  teen: { id: '1592234511588-15f20b429473', alt: { fr: 'Un adolescent devant son ordinateur', en: 'A teenager at his computer' } },
  smile: { id: '1716654718430-c7f54c3125c8', alt: { fr: 'Une femme souriante devant un ordinateur', en: 'A smiling woman at a computer' } },
  three: { id: '1655720357872-ce227e4164ba', alt: { fr: "Trois femmes autour d'un ordinateur", en: 'Three women around a laptop' } },
  jersey: { id: '1717934444764-01fdf54f2bc0', alt: { fr: 'Des enfants en atelier', en: 'Children in a workshop' } },
  pupil: { id: '1632932693914-89b90ae3d16d', alt: { fr: 'Un élève attentif en classe', en: 'An attentive pupil in class' } },
  teacher: { id: '1744809482817-9a9d4fc280af', alt: { fr: 'Un enseignant devant sa classe', en: 'A teacher in front of his class' } },
  keyboard: { id: '1633504885008-f8fed592a06a', alt: { fr: 'Des mains sur un clavier', en: 'Hands on a keyboard' } },
  girls: { id: '1653566031295-af3f032e0350', alt: { fr: 'Deux participantes pendant un atelier', en: 'Two participants during a workshop' } },
  outdoors: { id: '1694286066866-4324f80d7906', alt: { fr: 'Des enfants en activité dehors', en: 'Children doing an activity outdoors' } },
  crowd: { id: '1761039808159-f02b58f07032', alt: { fr: "Un grand groupe d'enfants réunis dans une cour", en: 'A large group of children gathered in a yard' } },
  hands: { id: '1632215863153-0dae7657d0a9', alt: { fr: 'Des élèves lèvent la main', en: 'Pupils raising their hands' } },
} satisfies Record<string, Photo>

export type PhotoKey = keyof typeof photos

/** URL of a photo cropped to w × h (faces: keep faces in frame). Local files are returned as they are. */
export function photoUrl(key: PhotoKey, w: number, h?: number, faces = false): string {
  const p: Photo = photos[key]
  if (p.src) return p.src
  const crop = h ? `&h=${h}&fit=crop${faces ? '&crop=faces' : ''}` : ''
  return `https://images.unsplash.com/photo-${p.id}?w=${w}${crop}&auto=format&q=72`
}
