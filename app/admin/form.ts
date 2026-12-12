/** Shared by the admin actions and forms. */

/** `values`: what was typed, given back after an error so that nothing has to be typed again; `at` makes every answer new. */
export type AdminState = { error?: string; done?: string; values?: Record<string, string>; at?: number }

export const formText = (data: FormData, name: string, max = 200) => String(data.get(name) ?? '').trim().slice(0, max)

/** The fields typed, without React's own $ACTION fields. */
export const typedValues = (data: FormData) => Object.fromEntries([...data.entries()].filter(([k]) => !k.startsWith('$')).map(([k, v]) => [k, String(v)]))

export const expired: AdminState = { error: 'Session expirée : reconnectez-vous.' }
export const noDatabase: AdminState = { error: 'La base de données (Supabase) n’est pas configurée.' }
