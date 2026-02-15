'use client'

import { useEffect, useState } from 'react'
import { collection, getDocs, deleteDoc, doc, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import AdminLayout from '@/components/admin/AdminLayout'
import Link from 'next/link'
import Image from 'next/image'
import { FiEdit2, FiTrash2, FiPlus } from 'react-icons/fi'
import type { Collection } from '@/types'

export default function AdminColecoes() {
  const [collections, setCollections] = useState<(Collection & { id: string })[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    image: '',
    slug: '',
    featured: false,
  })

  useEffect(() => {
    loadCollections()
  }, [])

  const loadCollections = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'collections'))
      const collectionsData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as (Collection & { id: string })[]
      
      setCollections(collectionsData)
    } catch (error) {
      // Erro silencioso - coleções não carregadas
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const slug = formData.slug || formData.name
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')

      const collectionData = {
        name: formData.name,
        description: formData.description,
        image: formData.image,
        slug,
        featured: formData.featured,
      }

      if (editingId) {
        // Atualizar coleção existente
        await doc(db, 'collections', editingId)
        alert('Coleção atualizada!')
      } else {
        // Criar nova coleção
        await addDoc(collection(db, 'collections'), {
          ...collectionData,
          createdAt: serverTimestamp(),
        })
        alert('Coleção criada!')
      }

      setShowModal(false)
      setEditingId(null)
      setFormData({ name: '', description: '', image: '', slug: '', featured: false })
      loadCollections()
    } catch (error) {
      alert('Erro ao salvar coleção')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Tem certeza que deseja excluir a coleção "${name}"?`)) return

    try {
      await deleteDoc(doc(db, 'collections', id))
      setCollections(collections.filter((c) => c.id !== id))
      alert('Coleção excluída com sucesso!')
    } catch (error) {
      alert('Erro ao excluir coleção')
    }
  }

  const openModal = (collectionToEdit?: Collection & { id: string }) => {
    if (collectionToEdit) {
      setEditingId(collectionToEdit.id)
      setFormData({
        name: collectionToEdit.name,
        description: collectionToEdit.description,
        image: collectionToEdit.image,
        slug: collectionToEdit.slug,
        featured: collectionToEdit.featured || false,
      })
    } else {
      setEditingId(null)
      setFormData({ name: '', description: '', image: '', slug: '', featured: false })
    }
    setShowModal(true)
  }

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
            <h1 className="text-3xl font-serif text-deep-black mb-2">Coleções</h1>
            <p className="text-gray-600">Gerencie as coleções de produtos</p>
          </div>
          <button
            onClick={() => openModal()}
            className="flex items-center space-x-2 bg-deep-black text-white px-6 py-3 rounded-lg hover:bg-charcoal transition-colors"
          >
            <FiPlus className="w-5 h-5" />
            <span>Nova Coleção</span>
          </button>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map((collection) => (
            <div
              key={collection.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="relative w-full h-48 bg-gray-100">
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover"
                />
                {collection.featured && (
                  <span className="absolute top-3 left-3 px-3 py-1 bg-green-500 text-white rounded-full text-xs font-medium">
                    Destaque
                  </span>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-serif text-lg text-deep-black mb-2">{collection.name}</h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {collection.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">/{collection.slug}</span>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => openModal(collection)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Editar"
                    >
                      <FiEdit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(collection.id, collection.name)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Excluir"
                    >
                      <FiTrash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {collections.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
            <p className="text-gray-500 mb-4">Nenhuma coleção cadastrada</p>
            <button
              onClick={() => openModal()}
              className="text-sand-beige hover:text-charcoal font-medium"
            >
              Criar primeira coleção
            </button>
          </div>
        )}

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <h2 className="text-2xl font-serif text-deep-black mb-6">
                  {editingId ? 'Editar Coleção' : 'Nova Coleção'}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nome da Coleção *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sand-beige"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Descrição *
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sand-beige"
                      rows={3}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      URL da Imagem *
                    </label>
                    <input
                      type="text"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sand-beige"
                      placeholder="/images/collection-nome.jpg"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Slug (deixe vazio para gerar automaticamente)
                    </label>
                    <input
                      type="text"
                      value={formData.slug}
                      onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sand-beige"
                      placeholder="nome-da-colecao"
                    />
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="featured"
                      checked={formData.featured}
                      onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                      className="w-4 h-4 text-sand-beige border-gray-300 rounded focus:ring-sand-beige"
                    />
                    <label htmlFor="featured" className="ml-2 text-sm text-gray-700">
                      Coleção em Destaque
                    </label>
                  </div>

                  <div className="flex items-center justify-end space-x-4 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setShowModal(false)
                        setEditingId(null)
                        setFormData({ name: '', description: '', image: '', slug: '', featured: false })
                      }}
                      className="px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2 bg-deep-black text-white rounded-lg hover:bg-charcoal transition-colors"
                      disabled={loading}
                    >
                      {loading ? 'Salvando...' : editingId ? 'Atualizar' : 'Criar'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}
