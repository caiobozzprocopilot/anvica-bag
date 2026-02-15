'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const FeaturedCollections = () => {
  const collections = [
    {
      id: '1',
      name: 'Coleção Signature',
      description: 'Peças atemporais e elegantes',
      image: '/images/collection-signature.jpg',
      href: '/colecoes/signature',
    },
    {
      id: '2',
      name: 'Coleção Evening',
      description: 'Sofisticação para ocasiões especiais',
      image: '/images/collection-evening.jpg',
      href: '/colecoes/evening',
    },
    {
      id: '3',
      name: 'Coleção Daily',
      description: 'Estilo e praticidade para o dia a dia',
      image: '/images/collection-daily.jpg',
      href: '/colecoes/daily',
    },
  ]

  return (
    <section className="py-24 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Nossas Coleções
          </h2>
          <p className="text-lg text-charcoal max-w-2xl mx-auto">
            Cada coleção conta uma história única de artesanato e design excepcional
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                href={collection.href}
                className="group block relative aspect-[3/4] overflow-hidden bg-gray-100"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${collection.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <h3 className="text-2xl font-serif font-semibold mb-2">
                    {collection.name}
                  </h3>
                  <p className="text-sm opacity-90 mb-4">{collection.description}</p>
                  <span className="inline-block border-b-2 border-white pb-1 text-sm uppercase tracking-wider group-hover:translate-x-2 transition-transform">
                    Explorar →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedCollections
