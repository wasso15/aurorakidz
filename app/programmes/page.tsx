import type { Metadata } from 'next'
import { ProgrammesContent } from './ProgrammesContent'

export const metadata: Metadata = {
  title: 'Nos programmes — Bootcamp, Impact & SchoolLab',
  description:
    "Découvrez les trois programmes d'Aurora Kidz : le Bootcamp de vacances numériques pour enfants, Aurora Kidz Impact pour les enfants vulnérables, et Aurora SchoolLab pour transformer les écoles de Kinshasa par le numérique.",
}

export default function ProgrammesPage() {
  return <ProgrammesContent />
}
