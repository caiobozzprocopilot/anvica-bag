'use client'

import { useEffect, useState } from 'react'
import { collection, getDocs, query, orderBy, doc, updateDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import AdminLayout from '@/components/admin/AdminLayout'
import { FiPackage, FiClock, FiCheck, FiX, FiTruck } from 'react-icons/fi'

interface Order {
  id: string
  userId: string
  userName: string
  userEmail: string
  items: Array<{
    productId: string
    productName: string
    quantity: number
    price: number
  }>
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  createdAt: any
  shippingAddress: {
    street: string
    city: string
    state: string
    zipCode: string
  }
}

export default function AdminPedidos() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [filterStatus, setFilterStatus] = useState<string>('all')

  useEffect(() => {
    loadOrders()
  }, [])

  const loadOrders = async () => {
    try {
      const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'))
      const querySnapshot = await getDocs(q)
      const ordersData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Order[]
      
      setOrders(ordersData)
    } catch (error) {
      // Se a collection não existe ainda, criar array vazio
      setOrders([])
    } finally {
      setLoading(false)
    }
  }

  const updateOrderStatus = async (orderId: string, newStatus: Order['status']) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), {
        status: newStatus,
      })
      setOrders(orders.map((order) => 
        order.id === orderId ? { ...order, status: newStatus } : order
      ))
      alert('Status atualizado com sucesso!')
    } catch (error) {
      alert('Erro ao atualizar status')
    }
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value / 100)
  }

  const formatDate = (timestamp: any) => {
    if (!timestamp) return '-'
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp)
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const getStatusBadge = (status: Order['status']) => {
    const badges = {
      pending: { label: 'Pendente', color: 'bg-yellow-100 text-yellow-700', icon: FiClock },
      processing: { label: 'Processando', color: 'bg-blue-100 text-blue-700', icon: FiPackage },
      shipped: { label: 'Enviado', color: 'bg-purple-100 text-purple-700', icon: FiTruck },
      delivered: { label: 'Entregue', color: 'bg-green-100 text-green-700', icon: FiCheck },
      cancelled: { label: 'Cancelado', color: 'bg-red-100 text-red-700', icon: FiX },
    }
    const badge = badges[status]
    const Icon = badge.icon
    return (
      <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium ${badge.color}`}>
        <Icon className="w-3 h-3" />
        <span>{badge.label}</span>
      </span>
    )
  }

  const filteredOrders = filterStatus === 'all' 
    ? orders 
    : orders.filter((order) => order.status === filterStatus)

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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-serif text-deep-black mb-2">Pedidos</h1>
            <p className="text-gray-600">Gerencie todos os pedidos realizados</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Filtrar por status:</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sand-beige"
            >
              <option value="all">Todos</option>
              <option value="pending">Pendente</option>
              <option value="processing">Processando</option>
              <option value="shipped">Enviado</option>
              <option value="delivered">Entregue</option>
              <option value="cancelled">Cancelado</option>
            </select>
          </div>
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 border border-gray-200 text-center">
            <FiPackage className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 mb-2">Nenhum pedido encontrado</p>
            <p className="text-sm text-gray-400">
              Os pedidos realizados pelos clientes aparecerão aqui
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <div key={order.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-semibold text-deep-black">Pedido #{order.id.slice(-8)}</h3>
                      {getStatusBadge(order.status)}
                    </div>
                    <p className="text-sm text-gray-600">
                      Cliente: <span className="font-medium">{order.userName || 'Cliente'}</span>
                    </p>
                    <p className="text-xs text-gray-500">{order.userEmail}</p>
                    <p className="text-xs text-gray-500 mt-1">{formatDate(order.createdAt)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-deep-black">{formatCurrency(order.total)}</p>
                  </div>
                </div>

                {/* Items */}
                <div className="border-t border-gray-200 pt-4 mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Itens:</h4>
                  <ul className="space-y-2">
                    {order.items?.map((item, index) => (
                      <li key={index} className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">
                          {item.quantity}x {item.productName}
                        </span>
                        <span className="font-medium">{formatCurrency(item.price * item.quantity)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Address */}
                {order.shippingAddress && (
                  <div className="border-t border-gray-200 pt-4 mb-4">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Endereço de Entrega:</h4>
                    <p className="text-sm text-gray-600">
                      {order.shippingAddress.street}<br />
                      {order.shippingAddress.city} - {order.shippingAddress.state}<br />
                      CEP: {order.shippingAddress.zipCode}
                    </p>
                  </div>
                )}

                {/* Actions */}
                <div className="border-t border-gray-200 pt-4">
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Atualizar Status:
                  </label>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => updateOrderStatus(order.id, 'processing')}
                      className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm transition-colors"
                    >
                      Processar
                    </button>
                    <button
                      onClick={() => updateOrderStatus(order.id, 'shipped')}
                      className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 text-sm transition-colors"
                    >
                      Enviar
                    </button>
                    <button
                      onClick={() => updateOrderStatus(order.id, 'delivered')}
                      className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 text-sm transition-colors"
                    >
                      Entregar
                    </button>
                    <button
                      onClick={() => updateOrderStatus(order.id, 'cancelled')}
                      className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm transition-colors"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Summary */}
        <div className="text-center text-gray-600">
          {filteredOrders.length === orders.length ? (
            <p>Total de {orders.length} pedido(s)</p>
          ) : (
            <p>
              Exibindo {filteredOrders.length} de {orders.length} pedido(s)
            </p>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}
