'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { FaStar } from 'react-icons/fa'

const TrustSection = () => {
  const testimonials = [
    {
      id: '1',
      name: 'Maria Silva',
      image: '/images/testimonial-1.jpg',
      rating: 5,
      text: 'A qualidade é excepcional! Comprei a Classic Tote e estou apaixonada. O couro é macio e os detalhes são perfeitos.',
    },
    {
      id: '2',
      name: 'Ana Santos',
      image: '/images/testimonial-2.jpg',
      rating: 5,
      text: 'Produto impecável e atendimento maravilhoso. A bolsa é ainda mais linda pessoalmente. Vale cada centavo!',
    },
    {
      id: '3',
      name: 'Juliana Costa',
      image: '/images/testimonial-3.jpg',
      rating: 5,
      text: 'Já é minha terceira bolsa da marca. Durabilidade incrível e um design que nunca sai de moda.',
    },
  ]

  const featuredIn = [
    { name: 'Vogue', logo: '/images/logo-vogue.png' },
    { name: 'Elle', logo: '/images/logo-elle.png' },
    { name: 'Harper\'s Bazaar', logo: '/images/logo-harpers.png' },
    { name: 'Marie Claire', logo: '/images/logo-marie-claire.png' },
  ]

  return (
    <section className="py-24 px-6">
      <div className="container mx-auto">
        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            O Que Nossas Clientes Dizem
          </h2>
          <p className="text-lg text-charcoal max-w-2xl mx-auto">
            Depoimentos reais de quem já faz parte da nossa história
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 shadow-lg"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden bg-gray-200">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <div className="flex gap-1 text-yellow-500">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FaStar key={i} size={14} />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">{testimonial.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Featured In */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm uppercase tracking-wider text-gray-500 mb-8">Visto em</p>
          <div className="flex flex-wrap justify-center items-center gap-12">
            {featuredIn.map((publication) => (
              <div
                key={publication.name}
                className="relative w-32 h-12 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              >
                <Image
                  src={publication.logo}
                  alt={publication.name}
                  fill
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default TrustSection
