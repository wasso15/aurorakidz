import { redirect } from 'next/navigation'
import { adminEnabled, isAdmin } from '../lib/adminAuth'
import { dbEnabled } from '../lib/supabase'
import { LoginForm } from './AdminForms'
import { Setup } from './AdminShell'

/** /admin: the login form, then the first section. */
export default async function AdminHome() {
  if (!adminEnabled) return <Setup missing={['ADMIN_PASSWORD']} />
  if (!(await isAdmin())) return <main className="ad-page ad-etroit"><LoginForm /></main>
  if (!dbEnabled) return <Setup missing={['SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY']} />
  redirect('/admin/donations')
}
