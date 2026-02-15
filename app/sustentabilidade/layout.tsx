import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sustentabilidade | Luxury Bags',
  description: 'Moda consciente e responsável. Produção local, zero desperdício, materiais naturais e carbono neutro. Conheça nosso compromisso com o planeta.',
  keywords: 'moda sustentável, produção consciente, carbono neutro, comércio justo, fashion sustentável',
}

export default function SustentabilidadeLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
