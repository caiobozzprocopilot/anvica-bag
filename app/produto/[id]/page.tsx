'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { HiHeart, HiOutlineHeart } from 'react-icons/hi'
import { useCartStore } from '@/store/cartStore'

// Mock data - Em produção, buscar do Firebase baseado no ID
const productData = {
  id: '1',
  name: 'Bolsa Classic Tote',
  price: 2890,
  description: 'A Classic Tote é uma peça atemporal que combina funcionalidade com elegância refinada. Confeccionada em couro legítimo de primeira qualidade, esta bolsa está pronta para acompanhar você em todas as ocasiões.',
  colors: [
    { name: 'Preto', hex: '#000000' },
    { name: 'Marrom', hex: '#8B4513' },
    { name: 'Bege', hex: '#E8DCC8' },
  ],
  images: [
    '/images/product-1-1.jpg',
    '/images/product-1-2.jpg',
    '/images/product-1-3.jpg',
    '/images/product-1-4.jpg',
    '/images/product-1-5.jpg',
    '/images/product-1-6.jpg',
  ],
  features: [
    'Couro legítimo de primeira qualidade',
    'Forro interno em tecido premium',
    'Bolsos internos organizadores',
    'Alças reforçadas para durabilidade',
    'Fechamento de segurança com zíper',
    'Acompanha dust bag de proteção',
  ],
  dimensions: {
    width: '35cm',
    height: '28cm',
    depth: '12cm',
  },
  capacity: 'Comporta notebook 13", carteira, celular, maquiagem e mais',
  collection: 'Signature',
  relatedProducts: ['2', '3', '5'],
}

interface ProductPageProps {
  params: {
    id: string
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState(productData.colors[0])
  const [isFavorite, setIsFavorite] = useState(false)
  const { addItem } = useCartStore()

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price)
  }

  const handleAddToCart = () => {
    addItem({
      id: productData.id,
      name: productData.name,
      price: productData.price,
      image: productData.images[0],
      color: selectedColor.name,
    })
  }

  return (
    <div className="min-h-screen py-24 px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery - Left Side */}
          <div className="space-y-4">
            {/* Main Image */}
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative aspect-[3/4] bg-gray-100 overflow-hidden"
            >
              <Image
                src={productData.images[selectedImage]}
                alt={`${productData.name} - imagem ${selectedImage + 1}`}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>

            {/* Thumbnail Gallery - Scrollable */}
            <div className="grid grid-cols-6 gap-2 overflow-x-auto">
              {productData.images.map((image, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedImage(index)}
                  className={`relative aspect-square bg-gray-100 overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? 'border-deep-black' : 'border-transparent'
                  }`}
                >
                  <Image
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="100px"
                  />
                </motion.button>
              ))}
            </div>
          </div>

          {/* Product Info - Right Side */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Collection Tag */}
              <p className="text-sm uppercase tracking-wider text-gray-500 mb-2">
                {productData.collection}
              </p>

              {/* Product Name */}
              <h1 className="text-4xl font-serif font-bold mb-4">
                {productData.name}
              </h1>

              {/* Price */}
              <p className="text-3xl font-serif font-semibold mb-6">
                {formatPrice(productData.price)}
              </p>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed mb-8">
                {productData.description}
              </p>

              {/* Color Selector */}
              <div className="mb-8">
                <p className="text-sm font-medium mb-3">
                  Cor: <span className="font-normal">{selectedColor.name}</span>
                </p>
                <div className="flex gap-3">
                  {productData.colors.map((color) => (
                    <motion.button
                      key={color.name}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setSelectedColor(color)}
                      className={`w-10 h-10 rounded-full border-2 transition-all ${
                        selectedColor.name === color.name
                          ? 'border-deep-black scale-110'
                          : 'border-gray-300'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mb-8">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddToCart}
                  className="btn-primary flex-1"
                >
                  Adicionar ao Carrinho
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="w-14 h-14 border-2 border-deep-black flex items-center justify-center hover:bg-deep-black hover:text-off-white transition-colors"
                  aria-label="Adicionar aos favoritos"
                >
                  {isFavorite ? <HiHeart size={24} /> : <HiOutlineHeart size={24} />}
                </motion.button>
              </div>

              {/* Capacity Info */}
              <div className="bg-sand-beige/30 p-6 mb-8">
                <h3 className="font-serif text-lg font-semibold mb-3">
                  O que cabe dentro?
                </h3>
                <p className="text-gray-700">{productData.capacity}</p>
              </div>

              {/* Features */}
              <div className="mb-8">
                <h3 className="font-serif text-lg font-semibold mb-4">
                  Características
                </h3>
                <ul className="space-y-2">
                  {productData.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-700">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-deep-black flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Dimensions */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="font-serif text-lg font-semibold mb-4">
                  Dimensões
                </h3>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-semibold">{productData.dimensions.width}</p>
                    <p className="text-sm text-gray-500">Largura</p>
                  </div>
                  <div>
                    <p className="text-2xl font-semibold">{productData.dimensions.height}</p>
                    <p className="text-sm text-gray-500">Altura</p>
                  </div>
                  <div>
                    <p className="text-2xl font-semibold">{productData.dimensions.depth}</p>
                    <p className="text-sm text-gray-500">Profundidade</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-24">
          <h2 className="text-3xl font-serif font-bold text-center mb-12">
            Você também pode gostar
          </h2>
          {/* Aqui viriam os produtos relacionados */}
        </section>
      </div>
    </div>
  )
}
