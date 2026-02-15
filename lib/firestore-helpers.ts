import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from './firebase'
import type { Product, Collection, Review } from '@/types'

/**
 * Exemplo de como adicionar produtos ao Firestore
 */

// Produtos de exemplo
const exampleProducts: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    name: 'Bolsa Classic Tote',
    price: 2890,
    description: 'A Classic Tote é uma peça atemporal que combina funcionalidade com elegância refinada. Confeccionada em crochê artesanal de primeira qualidade, esta bolsa está pronta para acompanhar você em todas as ocasiões.',
    images: [
      '/images/product-1-main.jpg',
      '/images/product-1-detail.jpg',
      '/images/product-1-alt.jpg',
    ],
    colors: [
      { name: 'Preto', hex: '#000000' },
      { name: 'Marrom', hex: '#8B4513' },
      { name: 'Bege', hex: '#E8DCC8' },
    ],
    collection: 'Signature',
    featured: true,
    slug: 'bolsa-classic-tote',
    dimensions: {
      width: '35cm',
      height: '28cm',
      depth: '12cm',
    },
    features: [
      'Crochê artesanal de primeira qualidade',
      'Forro interno em tecido premium',
      'Bolsos internos organizadores',
      'Alças reforçadas para durabilidade',
      'Fechamento de segurança com zíper',
      'Acompanha dust bag de proteção',
    ],
    capacity: 'Comporta notebook 13", carteira, celular, maquiagem e mais',
    materials: ['Crochê Artesanal', 'Forro Premium', 'Metais Gold'],
  },
  {
    name: 'Bolsa Mini Crossbody',
    price: 1990,
    description: 'Perfeita para eventos noturnos e ocasiões especiais. A Mini Crossbody combina design compacto com sofisticação máxima em crochê artesanal.',
    images: [
      '/images/product-2-main.jpg',
      '/images/product-2-detail.jpg',
      '/images/product-2-alt.jpg',
    ],
    colors: [
      { name: 'Preto', hex: '#000000' },
      { name: 'Branco', hex: '#FFFFFF' },
      { name: 'Prata', hex: '#C0C0C0' },
    ],
    collection: 'Evening',
    featured: true,
    slug: 'bolsa-mini-crossbody',
    dimensions: {
      width: '20cm',
      height: '15cm',
      depth: '6cm',
    },
    features: [
      'Crochê premium macio ao toque',
      'Corrente ajustável em metal nobre',
      'Compartimento interno com zíper',
      'Design minimalista e elegante',
    ],
    capacity: 'Comporta celular, carteira pequena, chaves e batom',
    materials: ['Crochê Premium', 'Corrente Metal Nobre'],
  },
  {
    name: 'Bolsa Shoulder Luxe',
    price: 3490,
    description: 'A Shoulder Luxe representa o ápice do design contemporâneo em crochê. Uma peça statement que eleva qualquer look.',
    images: [
      '/images/product-3-main.jpg',
      '/images/product-3-detail.jpg',
      '/images/product-3-alt.jpg',
    ],
    colors: [
      { name: 'Marrom', hex: '#8B4513' },
      { name: 'Preto', hex: '#000000' },
    ],
    collection: 'Signature',
    featured: true,
    slug: 'bolsa-shoulder-luxe',
    dimensions: {
      width: '30cm',
      height: '25cm',
      depth: '10cm',
    },
    features: [
      'Crochê artesanal de altíssima qualidade',
      'Costuras à mão artesanais',
      'Fecho magnético premium',
      'Alça de ombro ajustável',
      'Edição limitada',
    ],
    capacity: 'Ideal para uso diário, comporta tablet, carteira e essenciais',
    materials: ['Crochê Artesanal', 'Hardware Premium'],
  },
  {
    name: 'Bolsa Hobo Chic',
    price: 2590,
    description: 'Design despojado e elegante, a Hobo Chic é perfeita para o dia a dia moderno. Confeccionada em crochê premium com acabamento impecável.',
    images: [
      '/images/product-4-main.jpg',
      '/images/product-4-detail.jpg',
      '/images/product-4-alt.jpg',
    ],
    colors: [
      { name: 'Bege', hex: '#E8DCC8' },
      { name: 'Marrom', hex: '#8B4513' },
      { name: 'Preto', hex: '#000000' },
    ],
    collection: 'Daily',
    featured: true,
    slug: 'bolsa-hobo-chic',
    dimensions: {
      width: '38cm',
      height: '32cm',
      depth: '14cm',
    },
    features: [
      'Crochê artesanal premium',
      'Design hobo clássico',
      'Alça de ombro confortável',
      'Forro interno protetor',
      'Espaçosa e versátil',
    ],
    capacity: 'Grande capacidade, ideal para uso diário',
    materials: ['Crochê Premium', 'Forro Interno', 'Alças Reforçadas'],
  },
]

// Coleções de exemplo
const exampleCollections: Omit<Collection, 'id' | 'createdAt'>[] = [
  {
    name: 'Coleção Signature',
    description: 'Peças atemporais e elegantes que definem o nosso DNA. Design clássico com toque contemporâneo.',
    image: '/images/collection-signature.jpg',
    slug: 'signature',
    featured: true,
  },
  {
    name: 'Coleção Evening',
    description: 'Sofisticação para ocasiões especiais. Bolsas que roubam a cena em eventos noturnos.',
    image: '/images/collection-evening.jpg',
    slug: 'evening',
    featured: true,
  },
  {
    name: 'Coleção Daily',
    description: 'Estilo e praticidade para o dia a dia. Funcionalidade sem abrir mão da elegância.',
    image: '/images/collection-daily.jpg',
    slug: 'daily',
    featured: true,
  },
]

// Reviews de exemplo
const exampleReviews: Omit<Review, 'id' | 'createdAt'>[] = [
  {
    productId: '1', // Será substituído pelo ID real
    userName: 'Maria Silva',
    userImage: '/images/testimonial-1.jpg',
    rating: 5,
    comment: 'A qualidade é excepcional! Comprei a Classic Tote e estou apaixonada. O couro é macio e os detalhes são perfeitos.',
    verified: true,
  },
  {
    productId: '1',
    userName: 'Ana Santos',
    userImage: '/images/testimonial-2.jpg',
    rating: 5,
    comment: 'Produto impecável e atendimento maravilhoso. A bolsa é ainda mais linda pessoalmente. Vale cada centavo!',
    verified: true,
  },
]

/**
 * Função para popular o Firestore com dados de exemplo
 * ATENÇÃO: Execute esta função apenas uma vez!
 */
export const seedFirestore = async () => {
  try {
    // console.log('🌱 Iniciando população do Firestore...')

    // Adicionar produtos
    // console.log('📦 Adicionando produtos...')
    const productIds: string[] = []
    for (const product of exampleProducts) {
      const docRef = await addDoc(collection(db, 'products'), {
        ...product,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
      productIds.push(docRef.id)
      // console.log(`✅ Produto adicionado: ${product.name} (ID: ${docRef.id})`)
    }

    // Adicionar coleções
    // console.log('🎨 Adicionando coleções...')
    for (const col of exampleCollections) {
      const docRef = await addDoc(collection(db, 'collections'), {
        ...col,
        createdAt: serverTimestamp(),
      })
      // console.log(`✅ Coleção adicionada: ${col.name} (ID: ${docRef.id})`)
    }

    // Adicionar reviews
    // console.log('⭐ Adicionando reviews...')
    for (const review of exampleReviews) {
      const reviewWithProductId = {
        ...review,
        productId: productIds[0], // Associar ao primeiro produto
      }
      const docRef = await addDoc(collection(db, 'reviews'), {
        ...reviewWithProductId,
        createdAt: serverTimestamp(),
      })
      // console.log(`✅ Review adicionado (ID: ${docRef.id})`)
    }

    // console.log('🎉 Firestore populado com sucesso!')
    return { success: true, productIds }
  } catch (error) {
    // console.error('❌ Erro ao popular Firestore:', error)
    return { success: false, error }
  }
}

/**
 * Função para buscar todos os produtos
 */
export const getProducts = async () => {
  // Implementar query ao Firestore
  // Exemplo básico (adicionar filtros conforme necessário)
}

/**
 * Função para buscar produto por ID
 */
export const getProductById = async (id: string) => {
  // Implementar query ao Firestore
}

/**
 * Função para buscar produtos em destaque
 */
export const getFeaturedProducts = async () => {
  // Implementar query ao Firestore com filtro featured: true
}
