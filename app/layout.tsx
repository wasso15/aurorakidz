import type { Metadata } from 'next'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Aurora Kidz — Construire une génération numérique inclusive',
    template: '%s | Aurora Kidz',
  },
  description:
    "Aurora Kidz forme les enfants, accompagne les plus vulnérables et transforme les écoles par le numérique à Kinshasa, RDC.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
