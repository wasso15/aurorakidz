'use server'

import { refresh, updateTag } from 'next/cache'
import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { adminCookie, isAdmin, rightPassword, sessionValue } from '../lib/adminAuth'
import { plausibleRate } from '../lib/currency'
import { setSetting, settingsTag } from '../lib/settings'
import { dbEnabled } from '../lib/supabase'
import { exceeded, visitor } from '../lib/rateLimit'
import { expired, formText as text, noDatabase, type AdminState } from './form'

// Every action below is reachable by anyone who knows its id: each one checks the cookie itself.

export async function login(_previous: AdminState, data: FormData): Promise<AdminState> {
  // 5 tries per address and 30 for the whole site every 15 minutes: a password cannot be guessed by trying
  const over = await exceeded([
    { name: 'admin-ip', key: await visitor(), max: 5, seconds: 900 },
    { name: 'admin-all', key: 'all', max: 30, seconds: 900 },
  ])
  if (over) return { error: 'Trop d’essais. Réessayez dans 15 minutes.' }
  if (!rightPassword(String(data.get('password') ?? ''))) return { error: 'Mot de passe incorrect.' }

  const h = await headers()
  const local = (h.get('host') ?? '').startsWith('localhost')
  const { value, maxAge } = sessionValue()
  ;(await cookies()).set(adminCookie, value, { httpOnly: true, secure: !local, sameSite: 'strict', path: '/admin', maxAge })
  redirect('/admin')
}

export async function logout() {
  ;(await cookies()).set(adminCookie, '', { httpOnly: true, path: '/admin', maxAge: 0 })
  redirect('/admin')
}

/** Réglages → exchange rate: the day's rate (auto) or a fixed one. */
export async function saveExchangeRate(_previous: AdminState, data: FormData): Promise<AdminState> {
  if (!(await isAdmin())) return expired
  if (!dbEnabled) return noDatabase
  const mode = text(data, 'mode') === 'manual' ? 'manual' : 'auto'
  const typed = Number(text(data, 'cdfPerUsd').replace(/[\s\u00a0\u202f]/g, '').replace(',', '.'))
  if (mode === 'manual' && !plausibleRate(typed)) return { error: 'Taux invalide : indiquez combien de francs congolais valent 1 $ (par exemple 2850).' }
  try {
    await setSetting('exchange_rate', { mode, cdfPerUsd: mode === 'manual' ? typed : null })
  } catch (error) {
    console.error('[admin] rate:', error instanceof Error ? error.message : error)
    return { error: 'Enregistrement impossible. Réessayez.' }
  }
  // the donation page uses the new rate from the next visit
  updateTag(settingsTag)
  refresh()
  return { done: mode === 'manual' ? 'Taux fixe enregistré.' : 'Le site suit maintenant le taux du jour.', at: Date.now() }
}
