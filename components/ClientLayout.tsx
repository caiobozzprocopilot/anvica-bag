'use client'

import { AuthProvider } from '@/contexts/AuthContext'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { usePathname } from 'next/navigation'

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  
  // Pages without header/footer
  const isAuthPage = pathname === '/login' || pathname === '/cadastro'
  const isAdminPage = pathname?.startsWith('/admin')

  return (
    <AuthProvider>
      {!isAuthPage && !isAdminPage && <Header />}
      <main className={!isAuthPage && !isAdminPage ? "min-h-screen" : ""}>
        {children}
      </main>
      {!isAuthPage && !isAdminPage && <Footer />}
    </AuthProvider>
  )
}
