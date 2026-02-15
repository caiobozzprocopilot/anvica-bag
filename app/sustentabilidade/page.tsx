'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function SustentabilidadePage() {
  const commitments = [
    {
      title: 'Zero Desperdício',
      description: 'Aproveitamos 100% dos materiais. Restos de fios são transformados em acessórios e itens decorativos.',
      icon: '♻️',
      stats: '98% de reaproveitamento',
      color: 'from-green-50 to-emerald-50'
    },
    {
      title: 'Produção Local',
      description: 'Trabalhamos com artesãs locais, reduzindo pegada de carbono e fortalecendo a economia regional.',
      icon: '🏡',
      stats: '80% menos emissões',
      color: 'from-blue-50 to-cyan-50'
    },
    {
      title: 'Materiais Naturais',
      description: 'Priorizamos fibras orgânicas e biodegradáveis, livres de químicos tóxicos e processos agressivos.',
      icon: '🌱',
      stats: '100% natural',
      color: 'from-lime-50 to-green-50'
    },
    {
      title: 'Embalagem Consciente',
      description: 'Utilizamos apenas embalagens recicláveis e biodegradáveis, livres de plástico descartável.',
      icon: '📦',
      stats: '0% plástico',
      color: 'from-amber-50 to-yellow-50'
    },
    {
      title: 'Comercio Justo',
      description: 'Garantimos remuneração justa e condições dignas para todas as artesãs parceiras.',
      icon: '🤝',
      stats: 'Salário 40% acima do mercado',
      color: 'from-rose-50 to-pink-50'
    },
    {
      title: 'Durabilidade',
      description: 'Criamos peças atemporais que duram anos, combatendo a cultura do fast fashion.',
      icon: '⏳',
      stats: '5+ anos de vida útil',
      color: 'from-purple-50 to-indigo-50'
    }
  ]

  const impactNumbers = [
    { number: '15 Ton', label: 'CO₂ Evitado/Ano', icon: '🌍' },
    { number: '120+', label: 'Artesãs Empregadas', icon: '👥' },
    { number: '100%', label: 'Energia Renovável', icon: '⚡' },
    { number: '8.5k', label: 'Árvores Plantadas', icon: '🌳' }
  ]

  const timeline = [
    {
      year: '2020',
      title: 'Início Sustentável',
      description: 'Fundação com compromisso de produção 100% artesanal e local.'
    },
    {
      year: '2021',
      title: 'Zero Plástico',
      description: 'Eliminação total de embalagens plásticas, usando apenas materiais biodegradáveis.'
    },
    {
      year: '2022',
      title: 'Certificação Verde',
      description: 'Obtivemos certificação de comércio justo e produção sustentável.'
    },
    {
      year: '2023',
      title: 'Programa de Reciclagem',
      description: 'Lançamento do programa de coleta de bolsas antigas para reciclagem.'
    },
    {
      year: '2024',
      title: 'Carbono Neutro',
      description: 'Compensação de 100% das emissões através de reflorestamento.'
    },
    {
      year: '2025',
      title: 'Expansão Consciente',
      description: 'Crescimento mantendo todos os valores e práticas sustentáveis.'
    }
  ]

  const initiatives = [
    {
      title: 'Programa Recicle & Renove',
      description: 'Traga sua bolsa antiga e ganhe 20% de desconto na compra de uma nova. Reciclamos o material doado.',
      action: 'Participar do Programa',
      icon: '🔄'
    },
    {
      title: 'Transparência Total',
      description: 'Rastreie a origem de cada peça, conheça a artesã que a confeccionou e o impacto ambiental.',
      action: 'Ver Rastreabilidade',
      icon: '📊'
    },
    {
      title: 'Plantar para o Futuro',
      description: 'A cada bolsa vendida, plantamos uma árvore em áreas de reflorestamento na Mata Atlântica.',
      action: 'Ver Nosso Bosque',
      icon: '🌲'
    }
  ]

  return (
    <div className="min-h-screen bg-off-white">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-100 via-emerald-50 to-lime-50 opacity-60" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-green-500 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-emerald-500 rounded-full blur-3xl" />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-7xl mb-6"
          >
            🌍
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-deep-black mb-6">
            Sustentabilidade
          </h1>
          
          <p className="text-xl md:text-2xl text-charcoal/90 leading-relaxed mb-8">
            Moda consciente que respeita o planeta e as pessoas.<br />
            Cada bolsa conta uma história de cuidado e responsabilidade.
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="inline-block bg-green-600/10 border-2 border-green-600 text-green-800 px-6 py-2 rounded-full font-medium"
          >
            Certificado: Carbono Neutro 2024 🌿
          </motion.div>
        </motion.div>
      </section>

      {/* Impact Numbers */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="py-16 border-y border-green-200 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-center text-deep-black mb-12">
            Nosso Impacto em Números
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {impactNumbers.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl mb-3">{item.icon}</div>
                <div className="text-3xl md:text-4xl font-serif font-bold text-green-700 mb-2">
                  {item.number}
                </div>
                <div className="text-sm text-charcoal/70 uppercase tracking-wide">
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Commitments Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-deep-black mb-4">
              Nossos Compromissos
            </h2>
            <p className="text-charcoal/70 max-w-2xl mx-auto text-lg">
              Seis pilares que guiam todas as nossas decisões e ações.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {commitments.map((commitment, index) => (
              <motion.div
                key={commitment.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className={`bg-gradient-to-br ${commitment.color} rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all border border-white/50`}
              >
                <div className="text-5xl mb-4">{commitment.icon}</div>
                <h3 className="text-2xl font-serif font-bold text-deep-black mb-3">
                  {commitment.title}
                </h3>
                <p className="text-charcoal/80 leading-relaxed mb-4">
                  {commitment.description}
                </p>
                <div className="inline-block bg-white/80 px-4 py-2 rounded-full text-sm font-medium text-green-700">
                  {commitment.stats}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-20 bg-gradient-to-b from-green-50/30 to-transparent"
      >
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-deep-black mb-4">
              Nossa Jornada Sustentável
            </h2>
            <p className="text-charcoal/70 max-w-2xl mx-auto">
              Evolução contínua em direção a um futuro mais verde.
            </p>
          </div>

          <div className="space-y-8">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-6"
              >
                <div className="flex-shrink-0 w-20">
                  <div className="text-2xl font-serif font-bold text-green-700">
                    {item.year}
                  </div>
                </div>
                <div className="flex-grow bg-white rounded-xl p-6 shadow-sm border border-green-100">
                  <h3 className="text-xl font-serif font-bold text-deep-black mb-2">
                    {item.title}
                  </h3>
                  <p className="text-charcoal/70">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Initiatives */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-deep-black mb-4">
              Faça Parte da Mudança
            </h2>
            <p className="text-charcoal/70 max-w-2xl mx-auto">
              Programas que permitem você contribuir ativamente para um futuro mais sustentável.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {initiatives.map((initiative, index) => (
              <motion.div
                key={initiative.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all border border-sand-beige"
              >
                <div className="text-5xl mb-4">{initiative.icon}</div>
                <h3 className="text-xl font-serif font-bold text-deep-black mb-3">
                  {initiative.title}
                </h3>
                <p className="text-charcoal/70 leading-relaxed mb-6">
                  {initiative.description}
                </p>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
                >
                  {initiative.action}
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-20 bg-gradient-to-br from-green-50 to-emerald-50"
      >
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-deep-black mb-4">
              Certificações e Reconhecimentos
            </h2>
            <p className="text-charcoal/70">
              Nosso compromisso validado por organizações internacionais.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Fair Trade', icon: '🏆' },
              { name: 'Carbon Neutral', icon: '🌿' },
              { name: 'B Corporation', icon: '✓' },
              { name: 'Eco Certified', icon: '♻️' }
            ].map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-xl p-6 text-center shadow-sm"
              >
                <div className="text-4xl mb-2">{cert.icon}</div>
                <div className="text-sm font-medium text-charcoal/80">{cert.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Quote Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-20"
      >
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="text-6xl mb-6">🌱</div>
          <blockquote className="text-2xl md:text-3xl font-serif italic text-charcoal mb-6">
            "Sustentabilidade não é uma opção, é nossa responsabilidade. 
            Cada escolha que fazemos hoje define o mundo que deixaremos amanhã."
          </blockquote>
          <p className="text-charcoal/70 font-medium">
            Maria Silva • Fundadora
          </p>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="py-20 bg-gradient-to-br from-sand-beige/30 to-green-50/30"
      >
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-deep-black mb-6">
            Compre com Propósito
          </h2>
          <p className="text-lg text-charcoal/80 mb-8">
            Cada bolsa adquirida é um voto por um futuro mais sustentável.<br />
            Junte-se a milhares de pessoas fazendo a diferença.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="/colecoes"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-green-600 text-white px-10 py-4 rounded-lg font-medium hover:bg-green-700 transition-colors shadow-lg"
            >
              Ver Coleções Sustentáveis
            </motion.a>
            <motion.a
              href="/materiais"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-white text-green-700 border-2 border-green-600 px-10 py-4 rounded-lg font-medium hover:bg-green-50 transition-colors"
            >
              Conheça Nossos Materiais
            </motion.a>
          </div>
        </div>
      </motion.section>
    </div>
  )
}
