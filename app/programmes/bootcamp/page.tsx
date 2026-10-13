import type { Metadata } from 'next'
import { BootcampContent } from './BootcampContent'

export const metadata: Metadata = {
  title: 'Aurora Kidz Bootcamp — Vacances numériques pour enfants',
  description:
    "Aurora Kidz Bootcamp : des vacances numériques à Kinshasa pour apprendre la programmation, la robotique, l'intelligence artificielle et la créativité numérique.",
}

export default function BootcampPage() {
  return <BootcampContent />
}
