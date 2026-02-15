'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { collection as firestoreCollection, getDocs, query, where } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { useParams } from 'next/navigation'
import ProductCard from '@/components/ProductCard'
import Link from 'next/link'
import type { Collection, Product } from '@/types'

export default function CollectionPage() {
  const params = useParams()
  const slug = params.slug as string

  const [collectionData, setCollectionData] = useState<Collection | null>(null)
  const [products, setProducts] = useState<(Product & { id: string })[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadCollectionAndProducts()
  }, [slug])

  const loadCollectionAndProducts = async () => {
    try {
      // Carregar coleção
      const collectionsSnap = await getDocs(
        query(firestoreCollection(db, 'collections'), where('slug', '==', slug))
      )
      
      if (collectionsSnap.empty) {
        setCollectionData(null)
        setLoading(false)
        return
      }

      const collectionDoc = collectionsSnap.docs[0]
      const collectionInfo = collectionDoc.data() as Collection
      setCollectionData(collectionInfo)

      // Carregar produtos da coleção
      const productsSnap = await getDocs(
        query(
          firestoreCollection(db, 'products'),
          where('collection', '==', collectionInfo.name)
        )
      )

      const productsData = productsSnap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as (Product & { id: string })[]

      setProducts(productsData)
    } catch (error) {
      // Erro silencioso - coleção não encontrada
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

  if (!collectionData) {
    return (
      <div className="min-h-screen py-24 px-6 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-serif font-bold mb-4">Coleção não encontrada</h1>
          <p className="text-gray-600 mb-6">
            A coleção que você está procurando não existe ou foi removida
          </p>
          <Link
            href="/colecoes"
            className="inline-block bg-deep-black text-white px-8 py-4 rounded-full hover:bg-charcoal transition-colors"
          >
            Ver todas as coleções
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-24 px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <Link
            href="/colecoes"
            className="text-sm text-gray-600 hover:text-deep-black mb-4 inline-block"
          >
            ← Voltar para coleções
          </Link>
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">
            {collectionData.name}
          </h1>
          <p className="text-xl text-charcoal max-w-3xl">
            {collectionData.description}
          </p>
          <div className="mt-6 flex items-center space-x-4">
            <span className="text-sm text-gray-600">
              {products.length} {products.length === 1 ? 'produto' : 'produtos'} nesta coleção
            </span>
            {collectionData.featured && (
              <span className="px-3 py-1 bg-sand-beige text-deep-black rounded-full text-xs font-semibold">
                Coleção em Destaque
              </span>
            )}
          </div>
        </motion.div>

        {/* Products Grid */}
        {products.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-lg">
            <p className="text-gray-500 mb-4">Nenhum produto nesta coleção no momento</p>
            <Link href="/colecoes" className="text-sand-beige hover:text-charcoal underline">
              Ver outras coleções
            </Link>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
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

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-20 text-center bg-sand-beige/20 rounded-2xl p-12"
        >
          <h2 className="text-3xl font-serif font-bold mb-4">
            Explore outras coleções
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Descubra mais peças exclusivas nas nossas outras coleções
          </p>
          <Link
            href="/colecoes"
            className="inline-block bg-deep-black text-white px-8 py-4 rounded-full hover:bg-charcoal transition-colors font-semibold"
          >
            Ver Todas as Coleções
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
