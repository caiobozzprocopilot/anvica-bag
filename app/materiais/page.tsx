'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function MateriaisPage() {
  const materials = [
    {
      name: 'Algodão Egípcio',
      description: 'Fio premium de algodão 100% natural, conhecido por sua maciez excepcional e resistência. Ideal para peças que exigem durabilidade e conforto ao toque.',
      properties: ['Hipoalergênico', 'Respirável', 'Durável', 'Cores vibrantes'],
      icon: '🌿',
      color: 'from-green-50 to-emerald-50'
    },
    {
      name: 'Malha Sustentável',
      description: 'Fio ecológico produzido a partir de tecidos reciclados. Oferece textura única e contribui para a redução de resíduos têxteis na natureza.',
      properties: ['Reciclado', 'Textura única', 'Eco-friendly', 'Resistente'],
      icon: '♻️',
      color: 'from-blue-50 to-cyan-50'
    },
    {
      name: 'Juta Natural',
      description: 'Fibra vegetal biodegradável que confere estrutura e autenticidade às peças. Perfeita para bolsas casuais com visual rústico-chic.',
      properties: ['100% Natural', 'Biodegradável', 'Textura rústica', 'Estruturada'],
      icon: '🌾',
      color: 'from-amber-50 to-yellow-50'
    },
    {
      name: 'Fio Barroco',
      description: 'Fio multicolor de alta qualidade que permite criar padrões vibrantes e únicos. Resistente e com excelente caimento.',
      properties: ['Multicolor', 'Versátil', 'Acabamento premium', 'Longa duração'],
      icon: '🎨',
      color: 'from-purple-50 to-pink-50'
    },
    {
      name: 'Fio de Seda Vegetal',
      description: 'Fibra luxuosa com brilho natural e toque sedoso. Ideal para peças sofisticadas e ocasiões especiais.',
      properties: ['Brilho natural', 'Toque sedoso', 'Elegante', 'Leve'],
      icon: '✨',
      color: 'from-rose-50 to-pink-50'
    },
    {
      name: 'Fio Náutico',
      description: 'Material resistente à umidade, perfeito para bolsas de verão. Mantém a forma e a cor mesmo após exposição ao sol.',
      properties: ['Resistente à água', 'Proteção UV', 'Secagem rápida', 'Versátil'],
      icon: '⚓',
      color: 'from-sky-50 to-blue-50'
    }
  ]

  const craftsmanship = [
    {
      title: 'Seleção Criteriosa',
      description: 'Cada fio é testado e selecionado por especialistas para garantir a mais alta qualidade.',
      icon: '🔍'
    },
    {
      title: 'Origem Rastreável',
      description: 'Trabalhamos apenas com fornecedores certificados que seguem práticas éticas e sustentáveis.',
      icon: '📍'
    },
    {
      title: 'Controle de Qualidade',
      description: 'Todos os materiais passam por rigoroso controle de qualidade antes de serem utilizados.',
      icon: '✓'
    },
    {
      title: 'Acabamento Premium',
      description: 'Utilizamos forros de alta qualidade e ferragens em metal nobre para durabilidade.',
      icon: '⭐'
    }
  ]

  return (
    <div className="min-h-screen bg-off-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-sand-beige via-off-white to-sand-beige">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-charcoal rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-sand-beige rounded-full blur-3xl" />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-6xl mb-6"
          >
            🧶
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-deep-black mb-6">
            Nossos Materiais
          </h1>
          
          <p className="text-lg md:text-xl text-charcoal/80 leading-relaxed">
            A excelência começa na escolha dos materiais.<br />
            Selecionamos apenas os melhores fios para criar peças que duram gerações.
          </p>
        </motion.div>
      </section>

      {/* Philosophy Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="py-20 border-y border-sand-beige"
      >
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-deep-black mb-6">
            Qualidade em Cada Fio
          </h2>
          <p className="text-lg text-charcoal/80 leading-relaxed mb-8">
            Acreditamos que materiais excepcionais criam produtos excepcionais. Por isso, 
            cada fio que utilizamos é cuidadosamente selecionado por suas propriedades únicas, 
            sustentabilidade e capacidade de envelhecer com elegância.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
            <div>
              <div className="text-3xl font-serif font-bold text-deep-black mb-1">100%</div>
              <div className="text-sm text-charcoal/70">Natural</div>
            </div>
            <div>
              <div className="text-3xl font-serif font-bold text-deep-black mb-1">0</div>
              <div className="text-sm text-charcoal/70">Químicos Tóxicos</div>
            </div>
            <div>
              <div className="text-3xl font-serif font-bold text-deep-black mb-1">5+</div>
              <div className="text-sm text-charcoal/70">Anos de Durabilidade</div>
            </div>
            <div>
              <div className="text-3xl font-serif font-bold text-deep-black mb-1">50+</div>
              <div className="text-sm text-charcoal/70">Cores Disponíveis</div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Materials Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-deep-black mb-4">
              Tipos de Materiais
            </h2>
            <p className="text-charcoal/70 max-w-2xl mx-auto">
              Cada material é escolhido por suas características únicas, 
              permitindo criar peças com personalidades distintas.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {materials.map((material, index) => (
              <motion.div
                key={material.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className={`bg-gradient-to-br ${material.color} rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all border border-white/50`}
              >
                <div className="text-5xl mb-4">{material.icon}</div>
                <h3 className="text-2xl font-serif font-bold text-deep-black mb-3">
                  {material.name}
                </h3>
                <p className="text-charcoal/80 leading-relaxed mb-6">
                  {material.description}
                </p>
                <div className="space-y-2">
                  {material.properties.map((prop, i) => (
                    <div key={i} className="flex items-center text-sm text-charcoal/70">
                      <div className="w-1.5 h-1.5 rounded-full bg-charcoal/50 mr-2" />
                      {prop}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship Process */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-20 bg-gradient-to-b from-sand-beige/20 to-transparent"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-deep-black mb-4">
              Nossa Filosofia de Qualidade
            </h2>
            <p className="text-charcoal/70 max-w-2xl mx-auto">
              Compromisso com a excelência em cada etapa do processo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {craftsmanship.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white shadow-md mb-4 text-3xl"
                >
                  {item.icon}
                </motion.div>
                <h3 className="text-xl font-serif font-bold text-deep-black mb-3">
                  {item.title}
                </h3>
                <p className="text-charcoal/70 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Care Instructions */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="py-20"
      >
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-sand-beige">
            <h2 className="text-3xl font-serif font-bold text-deep-black mb-8 text-center">
              Cuidados com Sua Bolsa
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <div className="flex items-center mb-3">
                    <span className="text-2xl mr-3">🧼</span>
                    <h3 className="text-lg font-semibold text-deep-black">Limpeza</h3>
                  </div>
                  <p className="text-charcoal/70 pl-11">
                    Limpe com pano úmido e sabão neutro. Evite máquina de lavar.
                  </p>
                </div>
                
                <div>
                  <div className="flex items-center mb-3">
                    <span className="text-2xl mr-3">☀️</span>
                    <h3 className="text-lg font-semibold text-deep-black">Secagem</h3>
                  </div>
                  <p className="text-charcoal/70 pl-11">
                    Seque à sombra em superfície plana para manter a forma.
                  </p>
                </div>
                
                <div>
                  <div className="flex items-center mb-3">
                    <span className="text-2xl mr-3">🏠</span>
                    <h3 className="text-lg font-semibold text-deep-black">Armazenamento</h3>
                  </div>
                  <p className="text-charcoal/70 pl-11">
                    Guarde em local seco e arejado, preferencialmente em saco de tecido.
                  </p>
                </div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <div className="flex items-center mb-3">
                    <span className="text-2xl mr-3">💧</span>
                    <h3 className="text-lg font-semibold text-deep-black">Proteção</h3>
                  </div>
                  <p className="text-charcoal/70 pl-11">
                    Evite contato prolongado com água. Use impermeabilizante para tecidos.
                  </p>
                </div>
                
                <div>
                  <div className="flex items-center mb-3">
                    <span className="text-2xl mr-3">🎨</span>
                    <h3 className="text-lg font-semibold text-deep-black">Cores</h3>
                  </div>
                  <p className="text-charcoal/70 pl-11">
                    Evite atrito com tecidos claros nos primeiros usos para prevenir desbotamento.
                  </p>
                </div>
                
                <div>
                  <div className="flex items-center mb-3">
                    <span className="text-2xl mr-3">❤️</span>
                    <h3 className="text-lg font-semibold text-deep-black">Durabilidade</h3>
                  </div>
                  <p className="text-charcoal/70 pl-11">
                    Com cuidados adequados, sua bolsa durará muitos anos mantendo a beleza.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-20 bg-gradient-to-br from-sand-beige/30 to-transparent"
      >
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-deep-black mb-6">
            Qualidade Garantida
          </h2>
          <p className="text-lg text-charcoal/80 mb-8">
            Oferecemos garantia de 1 ano contra defeitos de fabricação. 
            Sua satisfação é nossa prioridade.
          </p>
          <motion.a
            href="/colecoes"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-deep-black text-off-white px-10 py-4 rounded-none font-medium hover:bg-charcoal transition-colors"
          >
            Explorar Coleções
          </motion.a>
        </div>
      </motion.section>
    </div>
  )
}
