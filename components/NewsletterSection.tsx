'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const NewsletterSection = () => {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    // Simulação de envio - Em produção, conectar com serviço de email marketing
    setTimeout(() => {
      setStatus('success')
      setEmail('')
      setTimeout(() => setStatus('idle'), 3000)
    }, 1000)
  }

  return (
    <section className="py-24 px-6 bg-charcoal text-off-white">
      <div className="container mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Junte-se ao Clube Exclusivo
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Receba em primeira mão novidades, lançamentos e ofertas especiais. 
            Além de 10% de desconto na sua primeira compra.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Seu melhor e-mail"
              required
              className="flex-1 px-6 py-4 bg-white text-deep-black focus:outline-none focus:ring-2 focus:ring-sand-beige"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={status === 'loading'}
              className="px-8 py-4 bg-off-white text-deep-black font-medium uppercase tracking-wider hover:bg-sand-beige transition-colors disabled:opacity-50"
            >
              {status === 'loading' ? 'Enviando...' : status === 'success' ? 'Inscrito!' : 'Inscrever-se'}
            </motion.button>
          </form>

          {status === 'success' && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-sand-beige"
            >
              ✓ Obrigada por se inscrever! Verifique seu e-mail.
            </motion.p>
          )}

          <p className="text-sm text-gray-400 mt-6">
            Ao se inscrever, você concorda em receber e-mails marketing. 
            Você pode cancelar a qualquer momento.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default NewsletterSection
