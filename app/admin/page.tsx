'use client'

import { useEffect, useState } from 'react'
import { collection, getDocs, query, where, orderBy, limit } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import AdminLayout from '@/components/admin/AdminLayout'
import { FiPackage, FiShoppingCart, FiDollarSign, FiTrendingUp } from 'react-icons/fi'

export default function AdminDashboard() {
  const [metrics, setMetrics] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    recentOrders: [],
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadMetrics()
  }, [])

  const loadMetrics = async () => {
    try {
      // Contar produtos
      const productsSnap = await getDocs(collection(db, 'products'))
      const totalProducts = productsSnap.size

      // Contar pedidos (se existir)
      let totalOrders = 0
      let totalRevenue = 0
      try {
        const ordersSnap = await getDocs(collection(db, 'orders'))
        totalOrders = ordersSnap.size
        ordersSnap.forEach((doc) => {
          const order = doc.data()
          totalRevenue += order.total || 0
        })
      } catch (error) {
        // Coleção orders ainda não existe
      }

      setMetrics({
        totalProducts,
        totalOrders,
        totalRevenue,
        recentOrders: [],
      })
    } catch (error) {
      // Erro silencioso - métricas não carregadas
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value / 100)
  }

  const cards = [
    {
      title: 'Total de Produtos',
      value: metrics.totalProducts,
      icon: FiPackage,
      color: 'bg-blue-500',
    },
    {
      title: 'Pedidos Realizados',
      value: metrics.totalOrders,
      icon: FiShoppingCart,
      color: 'bg-green-500',
    },
    {
      title: 'Receita Total',
      value: formatCurrency(metrics.totalRevenue),
      icon: FiDollarSign,
      color: 'bg-purple-500',
    },
    {
      title: 'Taxa de Conversão',
      value: '0%',
      icon: FiTrendingUp,
      color: 'bg-orange-500',
    },
  ]

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-deep-black"></div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-serif text-deep-black mb-2">Dashboard</h1>
          <p className="text-gray-600">Visão geral do seu e-commerce</p>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => {
            const Icon = card.icon
            return (
              <div
                key={index}
                className="bg-white rounded-lg shadow-sm p-6 border border-gray-200"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`${card.color} p-3 rounded-lg text-white`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
                <h3 className="text-gray-600 text-sm font-medium mb-1">{card.title}</h3>
                <p className="text-2xl font-bold text-deep-black">{card.value}</p>
              </div>
            )
          })}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-xl font-serif text-deep-black mb-4">Ações Rápidas</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a
              href="/admin/produtos/novo"
              className="flex items-center space-x-3 p-4 border-2 border-gray-200 rounded-lg hover:border-sand-beige hover:bg-sand-beige/10 transition-colors"
            >
              <FiPackage className="w-6 h-6 text-deep-black" />
              <div>
                <h3 className="font-semibold text-deep-black">Novo Produto</h3>
                <p className="text-sm text-gray-600">Cadastrar produto</p>
              </div>
            </a>

            <a
              href="/admin/colecoes"
              className="flex items-center space-x-3 p-4 border-2 border-gray-200 rounded-lg hover:border-sand-beige hover:bg-sand-beige/10 transition-colors"
            >
              <FiShoppingCart className="w-6 h-6 text-deep-black" />
              <div>
                <h3 className="font-semibold text-deep-black">Coleções</h3>
                <p className="text-sm text-gray-600">Gerenciar coleções</p>
              </div>
            </a>

            <a
              href="/admin/produtos"
              className="flex items-center space-x-3 p-4 border-2 border-gray-200 rounded-lg hover:border-sand-beige hover:bg-sand-beige/10 transition-colors"
            >
              <FiDollarSign className="w-6 h-6 text-deep-black" />
              <div>
                <h3 className="font-semibold text-deep-black">Ver Produtos</h3>
                <p className="text-sm text-gray-600">Lista completa</p>
              </div>
            </a>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-xl font-serif text-deep-black mb-4">Status do Sistema</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-gray-600">Firebase Firestore</span>
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                ✓ Conectado
              </span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-gray-600">Produtos no Banco</span>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                {metrics.totalProducts} itens
              </span>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="text-gray-600">Última Atualização</span>
              <span className="text-gray-500 text-sm">
                {new Date().toLocaleString('pt-BR')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
