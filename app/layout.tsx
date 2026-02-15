import './globals.css'
import type { Metadata } from 'next'
import ClientLayout from '@/components/ClientLayout'

export const metadata: Metadata = {
  title: 'Luxury Bags - E-commerce de Bolsas de Luxo',
  description: 'Descubra nossa coleção exclusiva de bolsas de couro legítimo. Design minimalista, qualidade premium e sofisticação em cada detalhe.',
  keywords: 'bolsas de luxo, bolsas de couro, high-end bags, designer bags, luxury handbags',
  authors: [{ name: 'Luxury Bags' }],
  openGraph: {
    title: 'Luxury Bags - E-commerce de Bolsas de Luxo',
    description: 'Coleção exclusiva de bolsas de luxo',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  )
}
