import type { Metadata } from 'next'
import { ImpactContent } from './ImpactContent'

export const metadata: Metadata = {
  title: 'Notre impact',
  description:
    "Découvrez l'impact d'Aurora Kidz sur l'inclusion numérique en RDC : enfants formés, écoles accompagnées, enseignants formés et témoignages de nos bénéficiaires.",
}

export default function ImpactPage() {
  return <ImpactContent />
}
