'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import Image from 'next/image'
import Link from 'next/link'
import type { Collection, Product } from '@/types'

export default function CollectionsPage() {
  const [collections, setCollections] = useState<(Collection & { id: string; productCount: number })[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadCollections()
  }, [])

  const loadCollections = async () => {
    try {
      // Carregar coleções
      const collectionsSnap = await getDocs(collection(db, 'collections'))
      const collectionsData = collectionsSnap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as (Collection & { id: string })[]

      // Carregar produtos para contar por coleção
      const productsSnap = await getDocs(collection(db, 'products'))
      const products = productsSnap.docs.map((doc) => doc.data()) as Product[]

      // Contar produtos por coleção
      const collectionsWithCount = collectionsData.map((col) => ({
        ...col,
        productCount: products.filter((p) => p.collection === col.name).length,
      }))

      setCollections(collectionsWithCount)
    } catch (error) {
      // Erro silencioso - coleções não carregadas
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen py-24 px-6 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-deep-black"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-24 px-6">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">
            Nossas Coleções
          </h1>
          <p className="text-xl text-charcoal max-w-2xl mx-auto">
            Cada coleção representa uma visão única de elegância e sofisticação
          </p>
        </motion.div>

        {collections.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 mb-4">Nenhuma coleção disponível no momento</p>
            <Link href="/" className="text-sand-beige hover:text-charcoal underline">
              Voltar para home
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collections.map((collection, index) => (
              <motion.div
                key={collection.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  href={`/colecoes/${collection.slug}`}
                  className="group block bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative w-full h-80 bg-gray-100 overflow-hidden">
                    <Image
                      src={collection.image}
                      alt={collection.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {collection.featured && (
                      <div className="absolute top-4 right-4 bg-sand-beige text-deep-black px-4 py-2 rounded-full text-xs font-semibold">
                        Em Destaque
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h2 className="text-2xl font-serif font-bold mb-3 group-hover:text-sand-beige transition-colors">
                      {collection.name}
                    </h2>
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {collection.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">
                        {collection.productCount} {collection.productCount === 1 ? 'produto' : 'produtos'}
                      </span>
                      <span className="text-sand-beige font-semibold group-hover:underline">
                        Ver coleção →
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-20 text-center bg-sand-beige/20 rounded-2xl p-12"
        >
          <h2 className="text-3xl font-serif font-bold mb-4">
            Não encontrou o que procurava?
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Navegue por todo nosso catálogo de produtos e encontre a bolsa perfeita para você
          </p>
          <Link
            href="/"
            className="inline-block bg-deep-black text-white px-8 py-4 rounded-full hover:bg-charcoal transition-colors font-semibold"
          >
            Ver Todos os Produtos
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
