import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Coleções - Luxury Bags',
  description: 'Explore nossas coleções exclusivas de bolsas de luxo',
}

export default function CollectionsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
