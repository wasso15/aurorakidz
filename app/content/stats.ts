/**
 * IMPACT FIGURES — PLACEHOLDERS, as on the previous version of the site.
 * Replace each value with the real, dated figure, then set `statsArePlaceholders` to false.
 */
export const statsArePlaceholders = true

export type StatKey = 'children' | 'impactChildren' | 'schools' | 'teachers' | 'workshops' | 'hours'

export const stats: { key: StatKey; value: string }[] = [
  { key: 'children', value: '+XXX' },
  { key: 'impactChildren', value: '+XX' },
  { key: 'schools', value: '+XX' },
  { key: 'teachers', value: '+XXX' },
  { key: 'workshops', value: '+XXX' },
  { key: 'hours', value: '+XXX' },
]

/** The figures shown on the home page. */
export const homeStatKeys: StatKey[] = ['children', 'schools', 'workshops']
