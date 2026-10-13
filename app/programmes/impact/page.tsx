import type { Metadata } from 'next'
import { ProgramImpactContent } from './ProgramImpactContent'

export const metadata: Metadata = {
  title: 'Aurora Kidz Impact — Le numérique pour les enfants vulnérables',
  description:
    "Aurora Kidz Impact permet aux enfants défavorisés et aux orphelins de RDC d'accéder à des formations et opportunités numériques, financées par les dons et partenaires.",
}

export default function ProgramImpactPage() {
  return <ProgramImpactContent />
}
