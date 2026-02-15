'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useCartStore } from '@/store/cartStore'

interface ProductCardProps {
  id: string
  name: string
  price: number
  images: {
    main: string
    hover: string
  }
  colors?: string[]
  collection?: string
}

const ProductCard = ({ id, name, price, images, colors, collection }: ProductCardProps) => {
  const { addItem } = useCartStore()

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price)
  }

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem({
      id,
      name,
      price,
      image: images.main,
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group"
    >
      <Link href={`/produto/${id}`}>
        {/* Image Container with Hover Effect */}
        <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-gray-100 image-hover-effect">
          <Image
            src={images.main}
            alt={name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <Image
            src={images.hover}
            alt={`${name} - detalhe`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Quick Add Button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileHover={{ scale: 1.05 }}
            className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-deep-black text-off-white px-6 py-3 text-sm uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            onClick={handleAddToCart}
          >
            Adicionar ao Carrinho
          </motion.button>
        </div>

        {/* Product Info */}
        <div className="space-y-2">
          {collection && (
            <p className="text-xs uppercase tracking-wider text-gray-500">{collection}</p>
          )}
          <h3 className="font-serif text-lg group-hover:text-charcoal transition-colors">
            {name}
          </h3>
          <p className="text-lg font-semibold">{formatPrice(price)}</p>

          {/* Color Swatches */}
          {colors && colors.length > 0 && (
            <div className="flex gap-2 pt-2">
              {colors.map((color) => (
                <motion.div
                  key={color}
                  whileHover={{ scale: 1.2 }}
                  className="w-6 h-6 rounded-full border-2 border-gray-300 cursor-pointer"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  )
}

export default ProductCard
