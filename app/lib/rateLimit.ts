import 'server-only'
import { createHash } from 'node:crypto'
import { headers } from 'next/headers'

/**
 * Limits repeated calls: `max` per `seconds` for a key (a phone number, an address, everybody).
 *
 * Counted in memory by default, so per server instance: on Vercel several instances may run, each with
 * its own count. With UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN set, the count is shared by
 * all of them; if Upstash does not answer, memory takes over. Keys are hashed: no phone number, email
 * or address is stored.
 */
export type Limit = { name: string; key: string; max: number; seconds: number }

const url = process.env.UPSTASH_REDIS_REST_URL?.trim().replace(/\/$/, '')
const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim()

const memory = new Map<string, { count: number; until: number }>()
const maxKeys = 20_000

function countInMemory(id: string, seconds: number) {
  const now = Date.now()
  const entry = memory.get(id)
  if (entry && entry.until > now) return ++entry.count
  if (memory.size >= maxKeys) {
    for (const [k, v] of memory) if (v.until <= now) memory.delete(k)
    // still full: the oldest go, so that the map can never grow without end
    for (const k of memory.keys()) { if (memory.size < maxKeys) break; memory.delete(k) }
  }
  memory.delete(id)
  memory.set(id, { count: 1, until: now + seconds * 1000 })
  return 1
}

async function countShared(id: string, seconds: number) {
  const response = await fetch(`${url}/multi-exec`, {
    method: 'POST',
    cache: 'no-store',
    signal: AbortSignal.timeout(1500),
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    // created with its expiry, then counted: a key can never stay without one
    body: JSON.stringify([['SET', id, 0, 'EX', seconds, 'NX'], ['INCR', id]]),
  })
  if (!response.ok) throw new Error(`Upstash answered ${response.status}`)
  const n = Number(((await response.json()) as { result?: unknown }[])[1]?.result)
  if (!Number.isFinite(n) || n < 1) throw new Error('Upstash gave no count')
  return n
}

/**
 * Counts one call against the limits, in order, and returns the name of the first one that is over.
 * It stops there: a refused call does not use up the next limits, so that one visitor who insists
 * cannot fill the limit shared by everybody.
 */
export async function exceeded(limits: Limit[]): Promise<string | null> {
  let shared = Boolean(url && token)
  for (const { name, key, max, seconds } of limits) {
    const id = `ak:${name}:${createHash('sha256').update(key).digest('hex').slice(0, 32)}`
    let count = countInMemory(id, seconds)
    if (count <= max && shared) {
      try {
        count = await countShared(id, seconds)
      } catch (error) {
        shared = false
        console.error('[rate limit]', error instanceof Error ? error.message : error)
      }
    }
    if (count > max) {
      console.warn(`[rate limit] ${name} refused`)
      return name
    }
  }
  return null
}

/** The visitor's address. Vercel sets x-forwarded-for itself: a visitor cannot forge it there. */
export async function visitor() {
  const h = await headers()
  return h.get('x-forwarded-for')?.split(',')[0].trim() || h.get('x-real-ip') || 'unknown'
}

const tenMinutes = 600

/**
 * Before a payment request. Strict on the number that would ring (or the email, by card); wide on the
 * address, because thousands of phones share one on the mobile networks of the DRC. Returns the error
 * to show, or null: 'busy' when it is the whole site that is busy.
 */
export async function mayStartPayment(method: 'mobile' | 'card', recipient: string): Promise<'limited' | 'busy' | null> {
  const over = await exceeded([
    { name: method === 'mobile' ? 'start-phone' : 'start-email', key: recipient.toLowerCase(), max: method === 'mobile' ? 3 : 5, seconds: tenMinutes },
    { name: 'start-ip', key: await visitor(), max: 30, seconds: tenMinutes },
    { name: 'start-all', key: 'all', max: 120, seconds: 60 },
  ])
  return over === 'start-all' ? 'busy' : over ? 'limited' : null
}

/** Before asking SasPay for a payment's state (the waiting screen asks 15 times a minute). */
export async function mayCheckPayment(id: string) {
  return !(await exceeded([
    { name: 'check-payment', key: id, max: 25, seconds: 60 },
    { name: 'check-ip', key: await visitor(), max: 120, seconds: 60 },
    // SasPay allows 300 calls a minute for the whole account: room is kept for the payments themselves
    { name: 'check-all', key: 'all', max: 170, seconds: 60 },
  ]))
}
