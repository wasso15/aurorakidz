import type { Metadata } from 'next'
import { AProposContent } from './AProposContent'

export const metadata: Metadata = {
  title: 'À propos',
  description:
    "L'histoire, la mission, la vision et les valeurs d'Aurora Kidz, organisation dédiée à l'inclusion numérique des enfants en République démocratique du Congo.",
}

export default function AProposPage() {
  return <AProposContent />
}
