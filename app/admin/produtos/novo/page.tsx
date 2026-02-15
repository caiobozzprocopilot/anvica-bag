'use client'

import { useState, FormEvent } from 'react'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import AdminLayout from '@/components/admin/AdminLayout'
import { useRouter } from 'next/navigation'
import { FiX, FiPlus, FiUpload } from 'react-icons/fi'
import type { Product } from '@/types'

export default function NovoProduto() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Validar campos obrigatórios
      if (!formData.name || !formData.price || !formData.description) {
        alert('Preencha todos os campos obrigatórios!')
        setLoading(false)
        return
      }

      // Filtrar apenas imagens preenchidas
      const validImages = images.filter((img) => img.trim() !== '')
      if (validImages.length === 0) {
        alert('Adicione pelo menos uma imagem!')
        setLoading(false)
        return
      }

      // Filtrar cores válidas
      const validColors = colors.filter((color) => color.name.trim() !== '')

      // Criar slug a partir do nome
      const slug = formData.name
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')

      // Preparar dados do produto
      const productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'> = {
        name: formData.name,
        price: Math.round(parseFloat(formData.price) * 100), // Converter para centavos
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
      }

      // Adicionar ao Firestore
      await addDoc(collection(db, 'products'), {
        ...productData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })

      alert('Produto criado com sucesso!')
      router.push('/admin/produtos')
    } catch (error: any) {
      alert('Erro ao criar produto: ' + error.message)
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

  return (
    <AdminLayout>
      <div className="max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-serif text-deep-black mb-2">Novo Produto</h1>
          <p className="text-gray-600">Cadastre um novo produto no catálogo</p>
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
                  placeholder="Ex: Bolsa Classic Tote"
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
                    placeholder="2990.00"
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
                  placeholder="Descreva o produto em detalhes..."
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
                  Produto em Destaque (aparece na home)
                </label>
              </div>
            </div>
          </div>

          {/* Imagens */}
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <h2 className="text-xl font-serif text-deep-black mb-4">Imagens</h2>
            <p className="text-sm text-gray-600 mb-4">
              Adicione URLs das imagens (use /images/nome-da-imagem.jpg para imagens locais)
            </p>
            
            <div className="space-y-3">
              {images.map((image, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <FiUpload className="text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    value={image}
                    onChange={(e) => updateArrayField(setImages, images, index, e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sand-beige"
                    placeholder="/images/product-1-main.jpg"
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
                    placeholder="Nome da cor (ex: Preto)"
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

          {/* Dimensões e Capacidade */}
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
                    placeholder="35cm"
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
                    placeholder="28cm"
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
                    placeholder="12cm"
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
                  placeholder="Comporta notebook 13', carteira, celular..."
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
                    placeholder="Ex: Crochê artesanal de primeira qualidade"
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
                    placeholder="Ex: Crochê Artesanal"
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
              {loading ? 'Salvando...' : 'Criar Produto'}
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  )
}
