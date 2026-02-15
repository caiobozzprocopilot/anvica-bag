import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Nossos Materiais | Luxury Bags',
  description: 'Conheça os materiais premium que utilizamos: algodão egípcio, malha sustentável, juta natural e mais. 100% naturais e livres de químicos tóxicos.',
  keywords: 'materiais crochê, algodão egípcio, fibras naturais, fios premium, materiais sustentáveis',
}

export default function MateriaisLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
