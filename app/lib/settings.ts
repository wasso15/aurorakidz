import 'server-only'
import { db, dbEnabled } from './supabase'

/**
 * Settings of the whole site, changed from /admin and kept in the `settings` table
 * (supabase/migrations/002_settings.sql): one JSON value per key. Read with a cache that
 * `settingsTag` refreshes as soon as /admin saves.
 */

export const settingsTag = 'site-settings'

export type Settings = {
  /** Francs per dollar used for display: the day's rate (auto) or the one typed in /admin (manual). */
  exchange_rate: { mode: 'auto' | 'manual'; cdfPerUsd: number | null }
}

/** The saved value, or null when there is none or the database cannot be reached. */
export async function getSetting<K extends keyof Settings>(key: K): Promise<Settings[K] | null> {
  if (!dbEnabled) return null
  try {
    const rows = await db<{ value: Settings[K] }[]>(`settings?select=value&key=eq.${encodeURIComponent(key)}`, { next: { revalidate: 3600, tags: [settingsTag] } })
    return rows[0]?.value ?? null
  } catch (error) {
    console.error('[settings]', error instanceof Error ? error.message : error)
    return null
  }
}

/** Saves a setting (created or replaced). Throws when the database cannot be reached. */
export async function setSetting<K extends keyof Settings>(key: K, value: Settings[K]) {
  await db('settings?on_conflict=key', {
    method: 'POST', body: JSON.stringify({ key, value, updated_at: new Date().toISOString() }),
  }, 'resolution=merge-duplicates,return=minimal')
}
