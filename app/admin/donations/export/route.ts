import { isAdmin } from '../../../lib/adminAuth'
import { donationsEnabled, listDonations } from '../../../lib/donations'

/**
 * /admin/donations/export?mission=1: the donations as a CSV file (semicolons, UTF-8 with BOM: opens as is in
 * a French Excel). Only with the admin cookie.
 */
export async function GET(request: Request) {
  if (!(await isAdmin())) return new Response('Non autorisé', { status: 401 })
  if (!donationsEnabled) return new Response('Supabase non configuré', { status: 503 })

  const mission = Number(new URL(request.url).searchParams.get('mission'))
  let rows
  try {
    rows = (await listDonations(10000)).filter((d) => !mission || d.mission === mission)
  } catch (error) {
    console.error('[admin] export:', error instanceof Error ? error.message : error)
    return new Response('Supabase injoignable', { status: 502 })
  }

  const columns = [
    ['created_at', 'Enregistré le'], ['received_on', 'Reçu le'], ['paid_at', 'Payé le'], ['mission', 'Mission'],
    ['source', 'Source'], ['method', 'Moyen'], ['network', 'Réseau'], ['amount', 'Montant'], ['currency', 'Devise'], ['cdf_per_usd', 'Taux FC pour 1 $'], ['usd', 'Équivalent en $'],
    ['status', 'Statut'], ['first_name', 'Prénom'], ['last_name', 'Nom'], ['phone', 'Téléphone'], ['email', 'Email'],
    ['cite', 'Accepte d’être cité'], ['reference', 'Référence'], ['note', 'Note'], ['saspay_id', 'Id SasPay'], ['id', 'Id'],
  ] as const
  const cell = (value: unknown) => {
    let s = value === null || value === undefined ? '' : typeof value === 'boolean' ? (value ? 'oui' : 'non') : String(value)
    // a cell starting with = + - @ would run as a formula in Excel
    if (/^[=+\-@\t\r]/.test(s) && !/^\+?\d[\d\s]*$/.test(s)) s = `'${s}`
    return /[";\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
  }
  // amounts with a decimal comma, as a French spreadsheet expects
  // `usd`: the amount in dollars, at the rate of the day it was recorded (francs only)
  const usd = (row: Record<string, unknown>) => row.currency === 'USD' ? Number(row.amount) : row.cdf_per_usd ? Number(row.amount) / Number(row.cdf_per_usd) : null
  const decimal = (n: unknown) => (n === null || n === undefined || n === '' ? '' : String(Math.round(Number(n) * 100) / 100).replace('.', ','))
  const value = (row: Record<string, unknown>, key: string) => (key === 'amount' || key === 'cdf_per_usd' ? decimal(row[key]) : key === 'usd' ? decimal(usd(row)) : row[key])
  const lines = [
    columns.map(([, label]) => cell(label)).join(';'),
    ...rows.map((r) => columns.map(([key]) => cell(value(r as unknown as Record<string, unknown>, key))).join(';')),
  ]
  const name = `dons-aurora-kidz${mission ? `-mission-${String(mission).padStart(2, '0')}` : ''}-${new Date().toISOString().slice(0, 10)}.csv`
  return new Response(`﻿${lines.join('\r\n')}\r\n`, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${name}"`,
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex',
    },
  })
}
