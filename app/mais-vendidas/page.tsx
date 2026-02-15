'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import ProductCard from '@/components/ProductCard'
import { Product } from '@/types'

export default function MaisVendidasPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadBestSellers()
  }, [])

  const loadBestSellers = async () => {
    try {
      const productsRef = collection(db, 'products')
      const q = query(
        productsRef,
        orderBy('featured', 'desc'),
        limit(12)
      )
      const snapshot = await getDocs(q)
      const productsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) as Product[]
      setProducts(productsData)
    } catch (error) {
      // Erro silencioso - produtos não carregados
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-off-white">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center bg-gradient-to-br from-sand-beige via-off-white to-sand-beige overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(44,44,44,0.1),transparent)]" />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-block mb-6"
          >
            <span className="text-sm tracking-[0.3em] text-charcoal font-medium uppercase bg-white/50 backdrop-blur-sm px-6 py-2 rounded-full">
              ⭐ Best Sellers
            </span>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-deep-black mb-6">
            Mais Vendidas
          </h1>
          
          <p className="text-lg md:text-xl text-charcoal/80 max-w-2xl mx-auto leading-relaxed">
            As peças favoritas das nossas clientes.<br />
            Elegância artesanal que conquistou corações.
          </p>
        </motion.div>
      </section>

      {/* Stats Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="py-12 border-y border-sand-beige"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-serif font-bold text-deep-black mb-2">
                10k+
              </div>
              <div className="text-sm text-charcoal/70 uppercase tracking-wider">
                Clientes Felizes
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-serif font-bold text-deep-black mb-2">
                98%
              </div>
              <div className="text-sm text-charcoal/70 uppercase tracking-wider">
                Satisfação
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-serif font-bold text-deep-black mb-2">
                4.9
              </div>
              <div className="text-sm text-charcoal/70 uppercase tracking-wider">
                Avaliação Média
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-serif font-bold text-deep-black mb-2">
                100%
              </div>
              <div className="text-sm text-charcoal/70 uppercase tracking-wider">
                Artesanal
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Products Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-deep-black mb-4">
              Escolhas Favoritas
            </h2>
            <p className="text-charcoal/70 max-w-2xl mx-auto">
              Cada peça é cuidadosamente confeccionada à mão com técnicas tradicionais de crochê,
              combinando tradição artesanal com design contemporâneo.
            </p>
          </motion.div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-deep-black"></div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            >
              {products.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <ProductCard
                    id={product.id}
                    name={product.name}
                    price={product.price}
                    images={{
                      main: product.images[0],
                      hover: product.images[1] || product.images[0],
                    }}
                    colors={product.colors?.map(c => c.hex)}
                    collection={product.collection}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Why Choose Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-20 bg-gradient-to-b from-sand-beige/20 to-transparent"
      >
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-deep-black mb-16">
            Por Que São As Mais Amadas
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all"
            >
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-serif font-bold mb-3 text-deep-black">
                Design Exclusivo
              </h3>
              <p className="text-charcoal/70 leading-relaxed">
                Cada modelo é desenvolvido por designers especializados em moda artesanal,
                criando peças únicas que combinam estética contemporânea com técnicas tradicionais.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all"
            >
              <div className="text-4xl mb-4">✨</div>
              <h3 className="text-xl font-serif font-bold mb-3 text-deep-black">
                Qualidade Premium
              </h3>
              <p className="text-charcoal/70 leading-relaxed">
                Utilizamos apenas fios de alta qualidade, selecionados criteriosamente para
                garantir durabilidade, conforto e um acabamento impecável em cada peça.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all"
            >
              <div className="text-4xl mb-4">👜</div>
              <h3 className="text-xl font-serif font-bold mb-3 text-deep-black">
                Versatilidade
              </h3>
              <p className="text-charcoal/70 leading-relaxed">
                Peças versáteis que se adaptam a diversos estilos e ocasiões, do casual ao
                sofisticado, acompanhando você em todos os momentos do dia.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Testimonial Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-20"
      >
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="text-5xl mb-6">💬</div>
          <blockquote className="text-2xl md:text-3xl font-serif italic text-charcoal mb-6">
            "Comprei minha primeira bolsa há 2 anos e ela continua perfeita. 
            A qualidade é excepcional e recebo elogios toda vez que uso."
          </blockquote>
          <div className="flex items-center justify-center space-x-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-yellow-500 text-xl">★</span>
            ))}
          </div>
          <p className="text-charcoal/70 font-medium">
            Ana Carolina • Cliente desde 2024
          </p>
        </div>
      </motion.section>
    </div>
  )
}
