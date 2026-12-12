'use server'

import { refresh, updateTag } from 'next/cache'
import { isAdmin } from '../../lib/adminAuth'
import { syncMission } from '../../lib/donationSync'
import { addManual, donationsEnabled, removeManual, type DonationMethod } from '../../lib/donations'
import { decimalAmount, saspayEnabled, totalsTag } from '../../lib/saspay'
import { expired, formText as text, noDatabase, typedValues, type AdminState } from '../form'

// Every action below is reachable by anyone who knows its id: each one checks the cookie itself.

const methods: DonationMethod[] = ['cash', 'transfer', 'mobile', 'card', 'other']

export async function addDonation(_previous: AdminState, data: FormData): Promise<AdminState> {
  const state = await saveDonation(data)
  return state.error ? { ...state, values: typedValues(data) } : state
}

async function saveDonation(data: FormData): Promise<AdminState> {
  if (!(await isAdmin())) return expired
  if (!donationsEnabled) return noDatabase

  const currency = text(data, 'currency') === 'USD' ? 'USD' : 'CDF'
  const amount = decimalAmount(text(data, 'amount').replace(/\s/g, '').replace(',', '.'), currency === 'CDF' ? 0 : 2)
  if (!amount || Number(amount) <= 0 || Number(amount) > 1_000_000_000) return { error: 'Montant invalide.' }
  const method = methods.find((m) => m === text(data, 'method')) ?? 'other'
  const mission = Number(text(data, 'mission'))
  if (!Number.isInteger(mission) || mission < 1 || mission > 999) return { error: 'Mission invalide.' }
  const receivedOn = text(data, 'receivedOn')
  if (!/^\d{4}-\d{2}-\d{2}$/.test(receivedOn) || Number.isNaN(Date.parse(receivedOn))) return { error: 'Date invalide.' }
  const email = text(data, 'email', 254)
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Email invalide.' }

  try {
    await addManual({
      source: 'manual', mission, method, amount, currency,
      first_name: text(data, 'firstName', 60) || null,
      last_name: text(data, 'lastName', 60) || null,
      email: email || null,
      phone: text(data, 'phone', 30) || null,
      cite: text(data, 'cite') === 'yes',
      reference: text(data, 'reference', 120) || null,
      note: text(data, 'note', 1000) || null,
      received_on: receivedOn,
      paid_at: new Date(`${receivedOn}T12:00:00Z`).toISOString(),
    })
  } catch (error) {
    console.error('[admin] add:', error instanceof Error ? error.message : error)
    return { error: 'Enregistrement impossible. Réessayez.' }
  }
  // the amount on the donation page includes it from the next visit
  updateTag(totalsTag)
  refresh()
  // `at` makes every answer new: the form starts empty again even after two identical additions
  return { done: 'Don ajouté.', at: Date.now() }
}

export async function deleteDonation(data: FormData) {
  if (!(await isAdmin()) || !donationsEnabled) return
  try {
    await removeManual(text(data, 'id', 36))
  } catch (error) {
    console.error('[admin] delete:', error instanceof Error ? error.message : error)
  }
  updateTag(totalsTag)
  refresh()
}

export async function syncDonations(_previous: AdminState, data: FormData): Promise<AdminState> {
  if (!(await isAdmin())) return expired
  if (!donationsEnabled) return noDatabase
  if (!saspayEnabled) return { error: 'SasPay n’est pas configuré (SASPAY_SECRET_KEY).' }
  const mission = Number(text(data, 'mission'))
  if (!Number.isInteger(mission) || mission < 1) return { error: 'Mission invalide.' }
  try {
    const { listed, added, refreshed } = await syncMission(mission)
    refresh()
    return { done: `SasPay : ${listed} don${listed > 1 ? 's' : ''} payé${listed > 1 ? 's' : ''}, ${added} ajouté${added > 1 ? 's' : ''} ici, ${refreshed} en attente revérifié${refreshed > 1 ? 's' : ''}.` }
  } catch (error) {
    console.error('[admin] sync:', error instanceof Error ? error.message : error)
    return { error: 'Synchronisation impossible (SasPay ou Supabase injoignable). Réessayez plus tard.' }
  }
}
