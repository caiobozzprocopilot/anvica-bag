'use client'

import { useState } from 'react'
import { seedFirestore } from '@/lib/firestore-helpers'

export default function SeedPage() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)

  const handleSeed = async () => {
    setLoading(true)
    setResult(null)
    
    try {
      const res = await seedFirestore()
      setResult(res)
    } catch (error: any) {
      setResult({ success: false, error: error.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-off-white flex items-center justify-center p-8">
      <div className="max-w-2xl w-full bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-serif mb-4">🌱 Seed Firestore Database</h1>
        <p className="text-gray-600 mb-6">
          Esta página vai popular seu banco de dados Firebase Firestore com produtos, coleções e reviews de exemplo.
        </p>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-yellow-800">
            ⚠️ <strong>Atenção:</strong> Execute esta operação apenas uma vez! 
            Executar múltiplas vezes vai criar registros duplicados no banco.
          </p>
        </div>

        <button
          onClick={handleSeed}
          disabled={loading || (result && result.success)}
          className="w-full bg-deep-black text-white py-3 px-6 rounded-lg hover:bg-charcoal transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {loading ? '⏳ Populando banco...' : result && result.success ? '✅ Concluído!' : '🚀 Popular Banco de Dados'}
        </button>

        {result && (
          <div className={`mt-6 p-4 rounded-lg ${result.success ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
            <h3 className="font-semibold mb-2">
              {result.success ? '✅ Sucesso!' : '❌ Erro'}
            </h3>
            <pre className="text-sm overflow-auto">
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-gray-200">
          <h3 className="font-semibold mb-3">O que será criado:</h3>
          <ul className="space-y-2 text-sm">
            <li>📦 3 produtos de exemplo (Classic Tote, Mini Crossbody, Shoulder Luxe)</li>
            <li>🎨 3 coleções (Signature, Evening, Daily)</li>
            <li>⭐ 2 reviews de exemplo</li>
          </ul>
        </div>

        <div className="mt-6">
          <a 
            href="/" 
            className="text-sm text-charcoal hover:text-deep-black underline"
          >
            ← Voltar para home
          </a>
        </div>
      </div>
    </div>
  )
}
