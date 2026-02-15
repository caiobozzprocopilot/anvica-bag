'use client'

import { useState, useEffect, FormEvent } from 'react'
import { doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import AdminLayout from '@/components/admin/AdminLayout'
import { useRouter, useParams } from 'next/navigation'
import { FiX, FiPlus, FiUpload } from 'react-icons/fi'
import type { Product } from '@/types'

export default function EditarProduto() {
  const router = useRouter()
  const params = useParams()
  const productId = params.id as string

  const [loading, setLoading] = useState(false)
  const [loadingData, setLoadingData] = useState(true)
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    collection: 'Signature',
    featured: false,
    capacity: '',
    dimensionsWidth: '',
    dimensionsHeight: '',
    dimensionsDepth: '',
  })
  const [images, setImages] = useState<string[]>([''])
  const [colors, setColors] = useState<Array<{ name: string; hex: string }>>([
    { name: '', hex: '#000000' },
  ])
  const [features, setFeatures] = useState<string[]>([''])
  const [materials, setMaterials] = useState<string[]>([''])

  useEffect(() => {
    loadProduct()
  }, [productId])

  const loadProduct = async () => {
    try {
      const docRef = doc(db, 'products', productId)
      const docSnap = await getDoc(docRef)

      if (!docSnap.exists()) {
        alert('Produto não encontrado!')
        router.push('/admin/produtos')
        return
      }

      const product = docSnap.data() as Product

      setFormData({
        name: product.name,
        price: (product.price / 100).toFixed(2),
        description: product.description,
        collection: product.collection,
        featured: product.featured || false,
        capacity: product.capacity || '',
        dimensionsWidth: product.dimensions?.width || '',
        dimensionsHeight: product.dimensions?.height || '',
        dimensionsDepth: product.dimensions?.depth || '',
      })

      setImages(product.images.length > 0 ? product.images : [''])
      setColors(product.colors && product.colors.length > 0 ? product.colors : [{ name: '', hex: '#000000' }])
      setFeatures(product.features && product.features.length > 0 ? product.features : [''])
      setMaterials(product.materials && product.materials.length > 0 ? product.materials : [''])
    } catch (error) {
      alert('Erro ao carregar produto!')
    } finally {
      setLoadingData(false)
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (!formData.name || !formData.price || !formData.description) {
        alert('Preencha todos os campos obrigatórios!')
        setLoading(false)
        return
      }

      const validImages = images.filter((img) => img.trim() !== '')
      if (validImages.length === 0) {
        alert('Adicione pelo menos uma imagem!')
        setLoading(false)
        return
      }

      const validColors = colors.filter((color) => color.name.trim() !== '')

      const slug = formData.name
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')

      const productData = {
        name: formData.name,
        price: Math.round(parseFloat(formData.price) * 100),
        description: formData.description,
        images: validImages,
        colors: validColors,
        collection: formData.collection,
        featured: formData.featured,
        slug,
        dimensions: {
          width: formData.dimensionsWidth || '0cm',
          height: formData.dimensionsHeight || '0cm',
          depth: formData.dimensionsDepth || '0cm',
        },
        features: features.filter((f) => f.trim() !== ''),
        capacity: formData.capacity || '',
        materials: materials.filter((m) => m.trim() !== ''),
        updatedAt: serverTimestamp(),
      }

      const docRef = doc(db, 'products', productId)
      await updateDoc(docRef, productData)

      alert('Produto atualizado com sucesso!')
      router.push('/admin/produtos')
    } catch (error: any) {
      alert('Erro ao atualizar produto: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const addArrayField = (
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    array: string[]
  ) => {
    setter([...array, ''])
  }

  const removeArrayField = (
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    array: string[],
    index: number
  ) => {
    setter(array.filter((_, i) => i !== index))
  }

  const updateArrayField = (
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    array: string[],
    index: number,
    value: string
  ) => {
    const newArray = [...array]
    newArray[index] = value
    setter(newArray)
  }

  if (loadingData) {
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
      <div className="max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-serif text-deep-black mb-2">Editar Produto</h1>
          <p className="text-gray-600">Atualize as informações do produto</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Informações Básicas */}
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <h2 className="text-xl font-serif text-deep-black mb-4">Informações Básicas</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nome do Produto *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sand-beige"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Preço (R$) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sand-beige"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Coleção
                  </label>
                  <select
                    value={formData.collection}
                    onChange={(e) => setFormData({ ...formData, collection: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sand-beige"
                  >
                    <option value="Signature">Signature</option>
                    <option value="Evening">Evening</option>
                    <option value="Daily">Daily</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Descrição *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sand-beige"
                  rows={4}
                  required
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
                  Produto em Destaque
                </label>
              </div>
            </div>
          </div>

          {/* Imagens */}
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <h2 className="text-xl font-serif text-deep-black mb-4">Imagens</h2>
            
            <div className="space-y-3">
              {images.map((image, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <FiUpload className="text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    value={image}
                    onChange={(e) => updateArrayField(setImages, images, index, e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sand-beige"
                  />
                  {images.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayField(setImages, images, index)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <FiX className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => addArrayField(setImages, images)}
                className="flex items-center space-x-2 text-sm text-sand-beige hover:text-charcoal"
              >
                <FiPlus className="w-4 h-4" />
                <span>Adicionar Imagem</span>
              </button>
            </div>
          </div>

          {/* Cores */}
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <h2 className="text-xl font-serif text-deep-black mb-4">Cores Disponíveis</h2>
            
            <div className="space-y-3">
              {colors.map((color, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={color.name}
                    onChange={(e) => {
                      const newColors = [...colors]
                      newColors[index].name = e.target.value
                      setColors(newColors)
                    }}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sand-beige"
                  />
                  <input
                    type="color"
                    value={color.hex}
                    onChange={(e) => {
                      const newColors = [...colors]
                      newColors[index].hex = e.target.value
                      setColors(newColors)
                    }}
                    className="w-16 h-10 border border-gray-300 rounded-lg cursor-pointer"
                  />
                  {colors.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setColors(colors.filter((_, i) => i !== index))}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <FiX className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => setColors([...colors, { name: '', hex: '#000000' }])}
                className="flex items-center space-x-2 text-sm text-sand-beige hover:text-charcoal"
              >
                <FiPlus className="w-4 h-4" />
                <span>Adicionar Cor</span>
              </button>
            </div>
          </div>

          {/* Dimensões */}
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <h2 className="text-xl font-serif text-deep-black mb-4">Dimensões e Capacidade</h2>
            
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Largura</label>
                  <input
                    type="text"
                    value={formData.dimensionsWidth}
                    onChange={(e) =>
                      setFormData({ ...formData, dimensionsWidth: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sand-beige"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Altura</label>
                  <input
                    type="text"
                    value={formData.dimensionsHeight}
                    onChange={(e) =>
                      setFormData({ ...formData, dimensionsHeight: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sand-beige"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Profundidade
                  </label>
                  <input
                    type="text"
                    value={formData.dimensionsDepth}
                    onChange={(e) =>
                      setFormData({ ...formData, dimensionsDepth: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sand-beige"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Capacidade</label>
                <input
                  type="text"
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sand-beige"
                />
              </div>
            </div>
          </div>

          {/* Características */}
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <h2 className="text-xl font-serif text-deep-black mb-4">Características</h2>
            
            <div className="space-y-3">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={feature}
                    onChange={(e) => updateArrayField(setFeatures, features, index, e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sand-beige"
                  />
                  {features.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayField(setFeatures, features, index)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <FiX className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => addArrayField(setFeatures, features)}
                className="flex items-center space-x-2 text-sm text-sand-beige hover:text-charcoal"
              >
                <FiPlus className="w-4 h-4" />
                <span>Adicionar Característica</span>
              </button>
            </div>
          </div>

          {/* Materiais */}
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <h2 className="text-xl font-serif text-deep-black mb-4">Materiais</h2>
            
            <div className="space-y-3">
              {materials.map((material, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={material}
                    onChange={(e) => updateArrayField(setMaterials, materials, index, e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sand-beige"
                  />
                  {materials.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayField(setMaterials, materials, index)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <FiX className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => addArrayField(setMaterials, materials)}
                className="flex items-center space-x-2 text-sm text-sand-beige hover:text-charcoal"
              >
                <FiPlus className="w-4 h-4" />
                <span>Adicionar Material</span>
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-4">
            <button
              type="button"
              onClick={() => router.push('/admin/produtos')}
              className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              disabled={loading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-deep-black text-white rounded-lg hover:bg-charcoal transition-colors disabled:bg-gray-400"
              disabled={loading}
            >
              {loading ? 'Salvando...' : 'Atualizar Produto'}
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  )
}
