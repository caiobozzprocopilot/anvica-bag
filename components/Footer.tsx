'use client'

import Link from 'next/link'
import { FaInstagram, FaFacebook, FaPinterest } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="bg-charcoal text-off-white py-16 mt-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4">LUXURY BAGS</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Bolsas de luxo feitas à mão com couro legítimo. Sofisticação e qualidade em cada detalhe.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/colecoes" className="hover:text-sand-beige transition-colors">
                  Coleções
                </Link>
              </li>
              <li>
                <Link href="/mais-vendidas" className="hover:text-sand-beige transition-colors">
                  Mais Vendidas
                </Link>
              </li>
              <li>
                <Link href="/materiais" className="hover:text-sand-beige transition-colors">
                  Materiais
                </Link>
              </li>
              <li>
                <Link href="/sustentabilidade" className="hover:text-sand-beige transition-colors">
                  Sustentabilidade
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-serif text-lg mb-4">Atendimento</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/contato" className="hover:text-sand-beige transition-colors">
                  Contato
                </Link>
              </li>
              <li>
                <Link href="/devolucoes" className="hover:text-sand-beige transition-colors">
                  Devoluções
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-sand-beige transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/rastreamento" className="hover:text-sand-beige transition-colors">
                  Rastreamento
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-serif text-lg mb-4">Redes Sociais</h4>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sand-beige transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram size={24} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sand-beige transition-colors"
                aria-label="Facebook"
              >
                <FaFacebook size={24} />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sand-beige transition-colors"
                aria-label="Pinterest"
              >
                <FaPinterest size={24} />
              </a>
            </div>
            <p className="text-sm text-gray-300 mt-4">
              contato@luxurybags.com.br
            </p>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-12 pt-8 text-center text-sm text-gray-300">
          <p>&copy; {new Date().getFullYear()} Luxury Bags. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
