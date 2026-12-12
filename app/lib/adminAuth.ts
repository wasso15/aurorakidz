import 'server-only'
import { createHash, createHmac, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

/**
 * Access to /admin: one password, ADMIN_PASSWORD (at least 12 characters, set in Vercel or
 * .env.local, never in Git). Once it is typed, the browser keeps a signed httpOnly cookie for
 * 12 hours. Changing the password signs every browser out.
 */

const password = process.env.ADMIN_PASSWORD ?? ''
export const adminEnabled = password.length >= 12

export const adminCookie = 'ak_admin'
const lifetime = 12 * 60 * 60
// the signing key comes from the password: a new password makes the old cookies worthless
const signingKey = createHash('sha256').update(`aurora-kidz-admin:${password}`).digest()

const sign = (expires: number) => createHmac('sha256', signingKey).update(`admin.${expires}`).digest('hex')

/** Same length, constant time: the comparison does not tell how much of the guess was right. */
function same(a: string, b: string) {
  const x = createHash('sha256').update(a).digest()
  const y = createHash('sha256').update(b).digest()
  return timingSafeEqual(x, y)
}

export const rightPassword = (guess: string) => adminEnabled && same(guess, password)

export function sessionValue() {
  const expires = Math.floor(Date.now() / 1000) + lifetime
  return { value: `${expires}.${sign(expires)}`, maxAge: lifetime }
}

/** True when the visitor holds a valid admin cookie. Every admin page and action checks it. */
export async function isAdmin() {
  if (!adminEnabled) return false
  const m = (await cookies()).get(adminCookie)?.value.match(/^(\d{10})\.([0-9a-f]{64})$/)
  if (!m || Number(m[1]) < Date.now() / 1000) return false
  return same(m[2], sign(Number(m[1])))
}

/** For every admin page but the login: without a valid cookie, back to /admin (the login form). */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect('/admin')
}
