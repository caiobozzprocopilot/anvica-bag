'use client'

import { ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FiHome, FiPackage, FiShoppingBag, FiShoppingCart, FiStar, FiBarChart2, FiLogOut, FiExternalLink } from 'react-icons/fi'
import { useAuth } from '@/contexts/AuthContext'
import ProtectedRoute from '@/components/ProtectedRoute'

interface AdminLayoutProps {
  children: ReactNode
}

const menuItems = [
  { href: '/admin', icon: FiHome, label: 'Dashboard' },
  { href: '/admin/produtos', icon: FiPackage, label: 'Produtos' },
  { href: '/admin/colecoes', icon: FiShoppingBag, label: 'Coleções' },
  { href: '/admin/pedidos', icon: FiShoppingCart, label: 'Pedidos' },
  { href: '/admin/reviews', icon: FiStar, label: 'Reviews' },
  { href: '/admin/relatorios', icon: FiBarChart2, label: 'Relatórios' },
]

export default function AdminLayout({ children }: AdminLayoutProps) {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-deep-black text-white flex flex-col">
        <div className="p-6 border-b border-gray-700">
          <Link href="/admin" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-sand-beige rounded-full flex items-center justify-center">
              <span className="text-deep-black font-bold text-sm">LB</span>
            </div>
            <div>
              <h1 className="font-serif text-lg">Luxury Bags</h1>
              <p className="text-xs text-gray-400">Admin Panel</p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href || (item.href !== '/admin' && pathname?.startsWith(item.href))
              
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-sand-beige text-deep-black'
                        : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="p-4 border-t border-gray-700 space-y-2">
          {/* User Info */}
          <div className="px-4 py-2 text-sm">
            <p className="text-gray-400 text-xs mb-1">Conectado como:</p>
            <p className="text-white truncate font-medium">{user?.displayName || user?.email}</p>
          </div>

          {/* View Site */}
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
          >
            <span className="font-medium">Ver Site</span>
            <FiExternalLink className="w-4 h-4" />
          </Link>

          {/* Logout Button */}
          <button
            onClick={() => logout()}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-900/20 hover:text-red-300 transition-colors"
          >
            <FiLogOut className="w-5 h-5" />
            <span className="font-medium">Sair</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
    </ProtectedRoute>
  )
}
