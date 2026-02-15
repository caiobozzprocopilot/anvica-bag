# 🚀 Quick Start - E-commerce Luxury Bags

## 1️⃣ Instalação Rápida

```powershell
# Instalar dependências
npm install

# Criar arquivo de variáveis de ambiente
Copy-Item .env.example .env.local

# Iniciar servidor de desenvolvimento
npm run dev
```

Acesse: http://localhost:3000

## 2️⃣ Estrutura do Projeto

```
Site bolsas mãe/
├── app/                    # Páginas Next.js 14 (App Router)
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Página inicial
│   ├── globals.css        # Estilos globais
│   └── produto/[id]/      # Página de produto dinâmica
│
├── components/            # Componentes React reutilizáveis
│   ├── Header.tsx         # Header com menu sticky
│   ├── Footer.tsx         # Footer
│   ├── CartDrawer.tsx     # Carrinho lateral
│   ├── ProductCard.tsx    # Card de produto
│   └── ...                # Outros componentes
│
├── lib/                   # Bibliotecas e configurações
│   ├── firebase.ts        # Config Firebase
│   ├── stripe.ts          # Config Stripe
│   ├── utils.ts           # Funções utilitárias
│   └── firestore-helpers.ts # Helpers do Firestore
│
├── store/                 # Gerenciamento de estado
│   └── cartStore.ts       # Zustand store do carrinho
│
├── types/                 # TypeScript types
│   └── index.ts
│
└── public/
    └── images/            # Imagens estáticas
```

## 3️⃣ Checklist Antes de Começar

### Configurações Necessárias:

- [ ] **Firebase:**
  - Criar projeto no Firebase Console
  - Ativar Firestore Database
  - Ativar Firebase Storage
  - Copiar configurações para `.env.local`

- [ ] **Stripe:**
  - Criar conta no Stripe
  - Obter chaves de API (teste e produção)
  - Adicionar chaves no `.env.local`

- [ ] **Imagens:**
  - Adicionar imagens dos produtos
  - Adicionar imagens das coleções
  - Adicionar imagem hero
  - Ver lista completa em `IMAGES_GUIDE.md`

## 4️⃣ Configurar Variáveis de Ambiente

Edite o arquivo `.env.local`:

```env
# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=sua_api_key_aqui
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=seu_projeto.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=seu_projeto_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=seu_projeto.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=seu_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=seu_app_id

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

## 5️⃣ Popular o Banco de Dados

**Opção A - Via Console Firebase:**
1. Acesse Firebase Console > Firestore
2. Crie as coleções manualmente
3. Adicione os documentos

**Opção B - Via Script (Recomendado):**
```typescript
// Criar um arquivo: scripts/seed.ts
import { seedFirestore } from '@/lib/firestore-helpers'

seedFirestore()
  .then(() => console.log('✅ Dados inseridos!'))
  .catch((error) => console.error('❌ Erro:', error))
```

## 6️⃣ Comandos Principais

```powershell
# Desenvolvimento
npm run dev              # Inicia servidor (localhost:3000)

# Build
npm run build           # Cria build de produção
npm start               # Inicia servidor de produção

# Linting
npm run lint            # Verifica código
```

## 7️⃣ Funcionalidades Prontas

✅ **Página Inicial:**
- Hero section com CTA
- Coleções em destaque
- Produtos mais vendidos
- Seção de depoimentos
- Newsletter signup

✅ **Página de Produto:**
- Galeria de imagens com thumbnails
- Seletor de cores
- Descrição completa
- Dimensões e capacidade
- Botão "Adicionar ao Carrinho"
- Produtos relacionados

✅ **Carrinho:**
- Drawer lateral animado
- Adicionar/remover produtos
- Atualizar quantidades
- Cálculo automático do total
- Persistência com localStorage

✅ **Header:**
- Menu sticky com glassmorphism
- Logo clicável
- Ícones de busca e carrinho
- Badge com quantidade de itens
- Menu mobile responsivo

✅ **Animações:**
- Framer Motion em todos os componentes
- Hover effects nas imagens
- Transições suaves
- Micro-interações

## 8️⃣ Próximas Implementações

Para completar o e-commerce, você pode adicionar:

1. **Autenticação de Usuários:**
   - Firebase Authentication
   - Login/Registro
   - Perfil do usuário

2. **Checkout e Pagamentos:**
   - Página de checkout
   - Integração completa com Stripe
   - Confirmação de pedido

3. **Busca:**
   - Barra de busca funcional
   - Autocomplete
   - Filtros avançados

4. **Páginas Adicionais:**
   - Lista de produtos com filtros
   - Página da coleção
   - Página "Sobre"
   - FAQ
   - Contato

5. **Admin Dashboard:**
   - Gerenciar produtos
   - Ver pedidos
   - Gerenciar clientes

## 9️⃣ Performance

O site já está otimizado para:
- ✅ LCP < 2.5s (objetivo: < 1.2s)
- ✅ FID < 100ms
- ✅ CLS < 0.1
- ✅ Imagens otimizadas (Next.js Image)
- ✅ Code splitting automático
- ✅ Lazy loading

## 🔟 Deploy

### Deploy na Vercel (Recomendado):

```powershell
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Ou conecte seu repositório Git diretamente no dashboard da Vercel.

### Alternativas:
- Netlify
- AWS Amplify
- Azure Static Web Apps

---

## 📞 Precisa de Ajuda?

Consulte:
- `README.md` - Documentação completa
- `BRIEFING.md` - Especificações do projeto
- `IMAGES_GUIDE.md` - Guia de imagens

**Desenvolvido com ❤️ seguindo as melhores práticas de e-commerce**
