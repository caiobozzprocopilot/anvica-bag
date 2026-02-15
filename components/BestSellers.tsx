'use client'

import { motion } from 'framer-motion'
import ProductCard from './ProductCard'

const BestSellers = () => {
  // Mock data - Em produção, isso viria do Firebase
  const products = [
    {
      id: '1',
      name: 'Bolsa Classic Tote',
      price: 2890,
      images: {
        main: '/images/product-1-main.jpg',
        hover: '/images/product-1-detail.jpg',
      },
      colors: ['#000000', '#8B4513', '#E8DCC8'],
      collection: 'Signature',
    },
    {
      id: '2',
      name: 'Bolsa Mini Crossbody',
      price: 1990,
      images: {
        main: '/images/product-2-main.jpg',
        hover: '/images/product-2-detail.jpg',
      },
      colors: ['#000000', '#FFFFFF', '#C0C0C0'],
      collection: 'Evening',
    },
    {
      id: '3',
      name: 'Bolsa Shoulder Luxe',
      price: 3490,
      images: {
        main: '/images/product-3-main.jpg',
        hover: '/images/product-3-detail.jpg',
      },
      colors: ['#8B4513', '#000000'],
      collection: 'Signature',
    },
    {
      id: '4',
      name: 'Bolsa Hobo Chic',
      price: 2590,
      images: {
        main: '/images/product-4-main.jpg',
        hover: '/images/product-4-detail.jpg',
      },
      colors: ['#E8DCC8', '#8B4513', '#000000'],
      collection: 'Daily',
    },
  ]

  return (
    <section className="py-24 px-6 bg-white">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Mais Vendidas
          </h2>
          <p className="text-lg text-charcoal max-w-2xl mx-auto">
            As bolsas favoritas das nossas clientes
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a href="/mais-vendidas" className="btn-secondary">
            Ver Todas as Bolsas
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default BestSellers
