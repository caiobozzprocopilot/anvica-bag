import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mais Vendidas | Luxury Bags',
  description: 'Descubra as bolsas de crochê artesanais mais amadas pelas nossas clientes. Peças exclusivas com 98% de satisfação e design contemporâneo.',
  keywords: 'bolsas mais vendidas, best sellers, bolsas crochê populares, bolsas artesanais favoritas',
}

export default function MaisVendidasLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
