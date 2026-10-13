import type { Metadata } from 'next'
import { ActualitesContent } from './ActualitesContent'

export const metadata: Metadata = {
  title: 'Actualités',
  description:
    "Actualités Aurora Kidz, histoires d'impact, conseils pour les parents et ressources sur l'éducation numérique, l'intelligence artificielle, la programmation et la robotique pour enfants.",
}

export default function ActualitesPage() {
  return <ActualitesContent />
}
