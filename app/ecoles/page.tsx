import type { Metadata } from 'next'
import { EcolesContent } from './EcolesContent'

export const metadata: Metadata = {
  title: 'Pour les écoles — Aurora SchoolLab',
  description:
    "Aurora SchoolLab accompagne les écoles de la RDC dans leur transformation numérique : diagnostic, formation des enseignants et des élèves, ateliers pratiques et accompagnement continu.",
}

export default function EcolesPage() {
  return <EcolesContent />
}
