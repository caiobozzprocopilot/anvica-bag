'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { HiShoppingBag, HiMenu, HiX, HiSearch, HiUser, HiLogout } from 'react-icons/hi'
import { useCartStore } from '@/store/cartStore'
import { useAuth } from '@/contexts/AuthContext'
import CartDrawer from './CartDrawer'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const { openCart, getItemCount } = useCartStore()
  const { user, logout } = useAuth()
  const itemCount = getItemCount()
  const userMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const navLinks = [
    { name: 'Coleções', href: '/colecoes' },
    { name: 'Mais Vendidas', href: '/mais-vendidas' },
    { name: 'Materiais', href: '/materiais' },
    { name: 'Sustentabilidade', href: '/sustentabilidade' },
  ]

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'glassmorphism shadow-lg' : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="text-2xl font-serif font-bold tracking-tight">
              <motion.span
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                LUXURY BAGS
              </motion.span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm uppercase tracking-wider font-medium hover:text-charcoal transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-6">
              <button
                className="hover:scale-110 transition-transform"
                aria-label="Buscar"
              >
                <HiSearch size={22} />
              </button>

              {/* User Menu */}
              {user ? (
                <div className="relative hidden md:block" ref={userMenuRef}>
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center space-x-2 hover:scale-105 transition-transform"
                    aria-label="Menu do usuário"
                  >
                    <div className="w-8 h-8 rounded-full bg-deep-black text-off-white flex items-center justify-center text-sm font-medium">
                      {user.displayName?.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase() || 'U'}
                    </div>
                  </button>

                  <AnimatePresence>
                    {isUserMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-sand-beige overflow-hidden z-50"
                      >
                        <div className="px-4 py-3 border-b border-sand-beige">
                          <p className="text-sm font-medium text-deep-black truncate">
                            {user.displayName || 'Usuário'}
                          </p>
                          <p className="text-xs text-charcoal/70 truncate">
                            {user.email}
                          </p>
                        </div>
                        <div className="py-2">
                          <Link
                            href="/admin"
                            className="block px-4 py-2 text-sm text-charcoal hover:bg-sand-beige/30 transition-colors"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            🏠 Minha Conta
                          </Link>
                          <Link
                            href="/admin/pedidos"
                            className="block px-4 py-2 text-sm text-charcoal hover:bg-sand-beige/30 transition-colors"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            📦 Meus Pedidos
                          </Link>
                          <button
                            onClick={() => {
                              setIsUserMenuOpen(false)
                              logout()
                            }}
                            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center space-x-2"
                          >
                            <HiLogout className="w-4 h-4" />
                            <span>Sair</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="hidden md:flex items-center space-x-1 hover:scale-105 transition-transform"
                >
                  <HiUser size={22} />
                  <span className="text-sm font-medium">Entrar</span>
                </Link>
              )}

              <button
                onClick={() => openCart()}
                className="relative hover:scale-110 transition-transform"
                aria-label="Carrinho"
              >
                <HiShoppingBag size={22} />
                {itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 bg-deep-black text-off-white text-xs w-5 h-5 rounded-full flex items-center justify-center"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden hover:scale-110 transition-transform"
                aria-label="Menu"
              >
                {isMobileMenuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden mt-4 pb-4 overflow-hidden"
              >
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={link.href}
                      className="block py-3 text-sm uppercase tracking-wider font-medium hover:text-charcoal transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}

                {/* User Section in Mobile */}
                <div className="border-t border-sand-beige mt-4 pt-4">
                  {user ? (
                    <>
                      <div className="px-4 py-2 mb-2">
                        <p className="text-sm font-medium text-deep-black">
                          {user.displayName || 'Usuário'}
                        </p>
                        <p className="text-xs text-charcoal/70">
                          {user.email}
                        </p>
                      </div>
                      <Link
                        href="/admin"
                        className="block py-3 text-sm font-medium hover:text-charcoal transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        🏠 Minha Conta
                      </Link>
                      <Link
                        href="/admin/pedidos"
                        className="block py-3 text-sm font-medium hover:text-charcoal transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        📦 Meus Pedidos
                      </Link>
                      <button
                        onClick={() => {
                          setIsMobileMenuOpen(false)
                          logout()
                        }}
                        className="w-full text-left py-3 text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
                      >
                        🚪 Sair
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/login"
                        className="block py-3 text-sm font-medium hover:text-charcoal transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        👤 Entrar
                      </Link>
                      <Link
                        href="/cadastro"
                        className="block py-3 text-sm font-medium text-deep-black hover:text-charcoal transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        ✨ Criar Conta
                      </Link>
                    </>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </motion.header>

      <CartDrawer />
    </>
  )
}

export default Header
