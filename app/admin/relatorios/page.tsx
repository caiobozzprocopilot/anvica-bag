'use client'

import { useEffect, useState } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import AdminLayout from '@/components/admin/AdminLayout'
import { FiTrendingUp, FiDollarSign, FiShoppingBag, FiUsers, FiStar } from 'react-icons/fi'

interface Stats {
  totalProducts: number
  totalOrders: number
  totalRevenue: number
  averageOrderValue: number
  totalReviews: number
  averageRating: number
  productsByCollection: { [key: string]: number }
  ordersByStatus: { [key: string]: number }
  topProducts: Array<{ name: string; sales: number }>
}

export default function AdminRelatorios() {
  const [stats, setStats] = useState<Stats>({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    averageOrderValue: 0,
    totalReviews: 0,
    averageRating: 0,
    productsByCollection: {},
    ordersByStatus: {},
    topProducts: [],
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
    try {
      // Carregar produtos
      const productsSnap = await getDocs(collection(db, 'products'))
      const products = productsSnap.docs.map((doc) => doc.data())
      const totalProducts = products.length

      // Contar produtos por coleção
      const productsByCollection: { [key: string]: number } = {}
      products.forEach((product: any) => {
        const collection = product.collection || 'Sem coleção'
        productsByCollection[collection] = (productsByCollection[collection] || 0) + 1
      })

      // Carregar pedidos
      let totalOrders = 0
      let totalRevenue = 0
      let ordersByStatus: { [key: string]: number } = {}

      try {
        const ordersSnap = await getDocs(collection(db, 'orders'))
        const orders = ordersSnap.docs.map((doc) => doc.data())
        totalOrders = orders.length

        orders.forEach((order: any) => {
          totalRevenue += order.total || 0
          const status = order.status || 'pending'
          ordersByStatus[status] = (ordersByStatus[status] || 0) + 1
        })
      } catch (error) {
        // Collection orders não existe ainda
      }

      const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0

      // Carregar reviews
      let totalReviews = 0
      let averageRating = 0

      try {
        const reviewsSnap = await getDocs(collection(db, 'reviews'))
        const reviews = reviewsSnap.docs.map((doc) => doc.data())
        totalReviews = reviews.length

        if (totalReviews > 0) {
          const totalRating = reviews.reduce((sum: number, review: any) => sum + (review.rating || 0), 0)
          averageRating = totalRating / totalReviews
        }
      } catch (error) {
        // Collection reviews não existe ainda
      }

      setStats({
        totalProducts,
        totalOrders,
        totalRevenue,
        averageOrderValue,
        totalReviews,
        averageRating,
        productsByCollection,
        ordersByStatus,
        topProducts: [], // Implementar depois com analytics real
      })
    } catch (error) {
      // Erro silencioso - estatísticas não carregadas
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
      title: 'Receita Total',
      value: formatCurrency(stats.totalRevenue),
      icon: FiDollarSign,
      color: 'bg-green-500',
      change: '+0%',
    },
    {
      title: 'Total de Pedidos',
      value: stats.totalOrders.toString(),
      icon: FiShoppingBag,
      color: 'bg-blue-500',
      change: '+0%',
    },
    {
      title: 'Ticket Médio',
      value: formatCurrency(stats.averageOrderValue),
      icon: FiTrendingUp,
      color: 'bg-purple-500',
      change: '+0%',
    },
    {
      title: 'Avaliação Média',
      value: stats.averageRating.toFixed(1),
      icon: FiStar,
      color: 'bg-yellow-500',
      change: `${stats.totalReviews} reviews`,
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
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-serif text-deep-black mb-2">Relatórios</h1>
          <p className="text-gray-600">Análise e estatísticas do e-commerce</p>
        </div>

        {/* Main Stats */}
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
                  <span className="text-xs text-green-600 font-medium">{card.change}</span>
                </div>
                <h3 className="text-gray-600 text-sm font-medium mb-1">{card.title}</h3>
                <p className="text-2xl font-bold text-deep-black">{card.value}</p>
              </div>
            )
          })}
        </div>

        {/* Products by Collection */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <h2 className="text-xl font-serif text-deep-black mb-4">Produtos por Coleção</h2>
            {Object.keys(stats.productsByCollection).length === 0 ? (
              <p className="text-gray-500 text-center py-8">Nenhum dado disponível</p>
            ) : (
              <div className="space-y-3">
                {Object.entries(stats.productsByCollection).map(([collection, count]) => (
                  <div key={collection} className="flex items-center justify-between">
                    <span className="text-gray-700">{collection}</span>
                    <div className="flex items-center space-x-3">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-sand-beige h-2 rounded-full"
                          style={{ width: `${(count / stats.totalProducts) * 100}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-deep-black w-8 text-right">
                        {count}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Orders by Status */}
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <h2 className="text-xl font-serif text-deep-black mb-4">Pedidos por Status</h2>
            {Object.keys(stats.ordersByStatus).length === 0 ? (
              <p className="text-gray-500 text-center py-8">Nenhum pedido ainda</p>
            ) : (
              <div className="space-y-3">
                {Object.entries(stats.ordersByStatus).map(([status, count]) => {
                  const statusLabels: { [key: string]: string } = {
                    pending: 'Pendente',
                    processing: 'Processando',
                    shipped: 'Enviado',
                    delivered: 'Entregue',
                    cancelled: 'Cancelado',
                  }
                  const statusColors: { [key: string]: string } = {
                    pending: 'bg-yellow-400',
                    processing: 'bg-blue-400',
                    shipped: 'bg-purple-400',
                    delivered: 'bg-green-400',
                    cancelled: 'bg-red-400',
                  }
                  return (
                    <div key={status} className="flex items-center justify-between">
                      <span className="text-gray-700">{statusLabels[status] || status}</span>
                      <div className="flex items-center space-x-3">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div
                            className={`${statusColors[status]} h-2 rounded-full`}
                            style={{ width: `${(count / stats.totalOrders) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm font-semibold text-deep-black w-8 text-right">
                          {count}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        {/* Overview */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-xl font-serif text-deep-black mb-4">Resumo Geral</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <FiShoppingBag className="w-8 h-8 text-deep-black mx-auto mb-2" />
              <p className="text-2xl font-bold text-deep-black mb-1">{stats.totalProducts}</p>
              <p className="text-sm text-gray-600">Produtos Cadastrados</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <FiUsers className="w-8 h-8 text-deep-black mx-auto mb-2" />
              <p className="text-2xl font-bold text-deep-black mb-1">{stats.totalOrders}</p>
              <p className="text-sm text-gray-600">Clientes Atendidos</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <FiStar className="w-8 h-8 text-deep-black mx-auto mb-2" />
              <p className="text-2xl font-bold text-deep-black mb-1">{stats.totalReviews}</p>
              <p className="text-sm text-gray-600">Avaliações Recebidas</p>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            💡 <strong>Dica:</strong> Os relatórios são atualizados em tempo real conforme novos pedidos e avaliações são registrados no sistema.
          </p>
        </div>
      </div>
    </AdminLayout>
  )
}
