import 'server-only'

/**
 * The site's database: Supabase (Postgres), reached from the server only through its REST API
 * (PostgREST) with fetch, so no extra package. Every table of the site goes through `db()`:
 * donations (app/lib/donations.ts), settings (app/lib/settings.ts), and the content to come.
 *
 * SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (Vercel or .env.local). The key is the secret one: it
 * bypasses every access rule, so it never reaches the browser, the logs or Git. The tables are
 * created by the files of supabase/migrations/, run in order in the Supabase SQL editor.
 */

const url = (process.env.SUPABASE_URL?.trim() ?? '').replace(/\/+$/, '')
const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ?? ''

export const dbEnabled = /^https:\/\/\S+$/.test(url) && key.length > 20

export type DbInit = RequestInit & { next?: { revalidate: number; tags?: string[] } }

/**
 * One call to the REST API, e.g. db('donations?select=*&order=created_at.desc').
 * `prefer` is PostgREST's Prefer header (return=minimal, resolution=ignore-duplicates…).
 * Not cached unless `init.next` says so. Throws on any error, with the table and the status only.
 */
export async function db<T>(path: string, init: DbInit = {}, prefer?: string): Promise<T> {
  if (!dbEnabled) throw new Error('Supabase is not configured')
  const headers: Record<string, string> = { apikey: key, Accept: 'application/json', 'Content-Type': 'application/json' }
  // the former JWT keys (service_role) also go in Authorization; the new sb_secret_ keys only in apikey
  if (key.startsWith('eyJ')) headers.Authorization = `Bearer ${key}`
  if (prefer) headers.Prefer = prefer
  const response = await fetch(`${url}/rest/v1/${path}`, { cache: init.next ? undefined : 'no-store', ...init, headers })
  const body = await response.text()
  if (!response.ok) {
    // never the key, never the rows' content
    const code = (() => { try { return String((JSON.parse(body) as { code?: unknown }).code ?? '') } catch { return '' } })()
    throw new Error(`Supabase ${init.method ?? 'GET'} ${path.split('?')[0]} failed (${response.status}${code ? ` ${code}` : ''})`)
  }
  return (body ? JSON.parse(body) : null) as T
}

export const isUuid = (value: string) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value)
