import type { Metadata } from 'next'
import { SchoolLabContent } from './SchoolLabContent'

export const metadata: Metadata = {
  title: 'Aurora SchoolLab — Transformer l\'école par le numérique',
  description:
    "Aurora SchoolLab accompagne les établissements scolaires de RDC dans leur transformation numérique : diagnostic, formation des enseignants et des élèves, accompagnement continu.",
}

export default function SchoolLabPage() {
  return <SchoolLabContent />
}
