/**
 * Facts of the Mission 01 donation page (/donate) that are still to be supplied. An empty
 * value is simply not shown on the page: no placeholder is ever published. The texts are in
 * app/i18n/fr-mission.ts and en-mission.ts.
 */
export const missionPage = {
  /** The mission the texts speak of. Donations close by themselves once another mission is current. */
  mission: 1,
  /** Amount to collect, in US dollars. Needed for the percentage and the bar. */
  goalUsd: null as number | null,
  /** Francs for one dollar, a last resort: the rate comes from /admin (fixed) or the day's rate (app/lib/currency.ts). */
  cdfPerUsd: null as number | null,
  /** Money received outside the site (cash, transfers), in US dollars. */
  offlineUsd: 0,
  /** Budget lines, in US dollars: { label: { fr: 'Projecteur', en: 'Projector' }, usd: 150 }. */
  budget: [] as { label: { fr: string; en: string }; usd: number }[],
  /** YouTube ids. The film's own id is in tour.ts. `need` is a Short: played upright. */
  videos: { need: 'GsRAma1xg0Y', selection: ['', '', '', ''] },
  /** Equipment received and needed, shown once `needed` is set. */
  equipment: [
    { received: 0, needed: null as number | null },
    { received: 0, needed: null as number | null },
    { received: 0, needed: null as number | null },
  ],
}
