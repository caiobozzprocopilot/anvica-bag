'use client'

import { useEffect, useState } from 'react'
import { collection, getDocs, deleteDoc, doc, updateDoc, query, orderBy } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import AdminLayout from '@/components/admin/AdminLayout'
import { FiStar, FiTrash2, FiCheck, FiX } from 'react-icons/fi'
import type { Review } from '@/types'

export default function AdminReviews() {
  const [reviews, setReviews] = useState<(Review & { id: string })[]>([])
  const [loading, setLoading] = useState(true)
  const [filterVerified, setFilterVerified] = useState<string>('all')

  useEffect(() => {
    loadReviews()
  }, [])

  const loadReviews = async () => {
    try {
      const q = query(collection(db, 'reviews'), orderBy('createdAt', 'desc'))
      const querySnapshot = await getDocs(q)
      const reviewsData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as (Review & { id: string })[]
      
      setReviews(reviewsData)
    } catch (error) {
      setReviews([])
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir esta avaliação?')) return

    try {
      await deleteDoc(doc(db, 'reviews', id))
      setReviews(reviews.filter((r) => r.id !== id))
      alert('Avaliação excluída com sucesso!')
    } catch (error) {
      alert('Erro ao excluir avaliação')
    }
  }

  const toggleVerified = async (id: string, currentStatus: boolean) => {
    try {
      await updateDoc(doc(db, 'reviews', id), {
        verified: !currentStatus,
      })
      setReviews(reviews.map((r) => 
        r.id === id ? { ...r, verified: !currentStatus } : r
      ))
      alert('Status atualizado com sucesso!')
    } catch (error) {
      alert('Erro ao atualizar status')
    }
  }

  const formatDate = (timestamp: any) => {
    if (!timestamp) return '-'
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp)
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    })
  }

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <FiStar
            key={star}
            className={`w-4 h-4 ${
              star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    )
  }

  const filteredReviews = filterVerified === 'all'
    ? reviews
    : reviews.filter((r) => r.verified === (filterVerified === 'verified'))

  const averageRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : '0'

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
            <h1 className="text-3xl font-serif text-deep-black mb-2">Avaliações</h1>
            <p className="text-gray-600">Gerencie as avaliações dos clientes</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <p className="text-sm text-gray-600 mb-1">Total de Avaliações</p>
            <p className="text-3xl font-bold text-deep-black">{reviews.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <p className="text-sm text-gray-600 mb-1">Avaliação Média</p>
            <div className="flex items-center space-x-2">
              <p className="text-3xl font-bold text-deep-black">{averageRating}</p>
              <FiStar className="w-6 h-6 fill-yellow-400 text-yellow-400" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <p className="text-sm text-gray-600 mb-1">Verificadas</p>
            <p className="text-3xl font-bold text-deep-black">
              {reviews.filter((r) => r.verified).length}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Filtrar:</label>
            <select
              value={filterVerified}
              onChange={(e) => setFilterVerified(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sand-beige"
            >
              <option value="all">Todas</option>
              <option value="verified">Verificadas</option>
              <option value="unverified">Não Verificadas</option>
            </select>
          </div>
        </div>

        {/* Reviews List */}
        {filteredReviews.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 border border-gray-200 text-center">
            <FiStar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 mb-2">Nenhuma avaliação encontrada</p>
            <p className="text-sm text-gray-400">
              As avaliações dos clientes aparecerão aqui
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredReviews.map((review) => (
              <div key={review.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-full bg-sand-beige flex items-center justify-center text-deep-black font-semibold">
                      {review.userName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-semibold text-deep-black">{review.userName}</h3>
                        {review.verified && (
                          <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium flex items-center space-x-1">
                            <FiCheck className="w-3 h-3" />
                            <span>Verificado</span>
                          </span>
                        )}
                      </div>
                      {renderStars(review.rating)}
                      <p className="text-xs text-gray-500 mt-1">{formatDate(review.createdAt)}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => toggleVerified(review.id, review.verified || false)}
                      className={`p-2 rounded-lg transition-colors ${
                        review.verified
                          ? 'text-yellow-600 hover:bg-yellow-50'
                          : 'text-green-600 hover:bg-green-50'
                      }`}
                      title={review.verified ? 'Remover verificação' : 'Verificar'}
                    >
                      {review.verified ? <FiX className="w-5 h-5" /> : <FiCheck className="w-5 h-5" />}
                    </button>
                    <button
                      onClick={() => handleDelete(review.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Excluir"
                    >
                      <FiTrash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <p className="text-gray-700 leading-relaxed">{review.comment}</p>

                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-xs text-gray-500">Produto ID: {review.productId}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Summary */}
        <div className="text-center text-gray-600">
          {filteredReviews.length === reviews.length ? (
            <p>Total de {reviews.length} avaliação(ões)</p>
          ) : (
            <p>
              Exibindo {filteredReviews.length} de {reviews.length} avaliação(ões)
            </p>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}
