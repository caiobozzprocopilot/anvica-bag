import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Login | Luxury Bags',
  description: 'Entre na sua conta Luxury Bags',
}

export default function LoginLayout({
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
