import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Criar Conta | Luxury Bags',
  description: 'Crie sua conta na Luxury Bags',
}

export default function CadastroLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen">
      {children}
    </div>
  )
}
