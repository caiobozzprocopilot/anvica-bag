# Guia de Configuração - E-commerce Luxury Bags

## 📦 Instalação

1. **Instalar as dependências:**
```powershell
npm install
```

2. **Configurar variáveis de ambiente:**
   - Copie o arquivo `.env.example` para `.env.local`
   - Preencha com suas credenciais do Firebase e Stripe

## 🔥 Configuração do Firebase

1. Acesse [Firebase Console](https://console.firebase.google.com/)
2. Crie um novo projeto
3. Ative o Firestore Database
4. Ative o Firebase Storage
5. Copie as configurações e cole no `.env.local`

### Estrutura do Firestore:

```
products/
  {productId}/
    - name: string
    - price: number
    - description: string
    - images: array
    - colors: array
    - collection: string
    - featured: boolean
    - createdAt: timestamp

reviews/
  {reviewId}/
    - productId: string
    - userName: string
    - userImage: string
    - rating: number
    - comment: string
    - createdAt: timestamp

collections/
  {collectionId}/
    - name: string
    - description: string
    - image: string
    - slug: string
```

## 💳 Configuração do Stripe

1. Acesse [Stripe Dashboard](https://dashboard.stripe.com/)
2. Obtenha suas chaves de API (Publishable key e Secret key)
3. Configure os webhooks para eventos de pagamento
4. Adicione as chaves no `.env.local`

## 🎨 Adicionando Imagens

Crie a pasta `public/images/` e adicione:

- `hero-bg.jpg` - Imagem de fundo do hero (1920x1080px)
- `collection-[name].jpg` - Imagens das coleções (800x1200px)
- `product-[id]-[number].jpg` - Fotos dos produtos (800x1200px)
- `testimonial-[number].jpg` - Fotos dos depoimentos (200x200px)
- `logo-[publication].png` - Logos das publicações (300x100px)

**Recomendações:**
- Use imagens de alta qualidade
- Otimize para web (WebP quando possível)
- Mantenha proporção 3:4 para produtos
- Fundo branco ou neutro para produtos

## 🚀 Executar o Projeto

### Modo de Desenvolvimento:
```powershell
npm run dev
```
Acesse: http://localhost:3000

### Build de Produção:
```powershell
npm run build
npm start
```

## 📱 Recursos Implementados

### ✅ Design & UI/UX
- [x] Minimalismo moderno (estilo Apple/Polène)
- [x] Paleta de cores sofisticada
- [x] Tipografia Serif + Sans-Serif
- [x] Espaços em branco generosos
- [x] Glassmorphism no header
- [x] Hover effects nas imagens

### ✅ Funcionalidades
- [x] Menu sticky com glassmorphism
- [x] Carrinho lateral (Drawer)
- [x] Sistema de gerenciamento de estado (Zustand)
- [x] Galeria de fotos com thumbnails
- [x] Seletor de cores circular
- [x] Botão "Adicionar ao Carrinho" sticky no mobile
- [x] Micro-animações com Framer Motion

### ✅ Performance
- [x] Next.js com App Router
- [x] Otimização de imagens (Image component)
- [x] Lazy loading
- [x] Code splitting automático

### ✅ Mobile First
- [x] Design responsivo
- [x] Touch gestures friendly
- [x] Menu mobile otimizado

## 🎯 Próximos Passos

1. **Adicionar produtos reais:**
   - Popule o Firestore com seus produtos
   - Faça upload das imagens no Firebase Storage

2. **Implementar busca:**
   - Adicione Algolia ou ElasticSearch
   - Configure autocomplete

3. **Finalizar integração Stripe:**
   - Crie página de checkout
   - Configure webhooks
   - Implemente confirmação de pedido

4. **SEO:**
   - Adicione sitemap.xml
   - Configure robots.txt
   - Implemente structured data (JSON-LD)

5. **Analytics:**
   - Google Analytics 4
   - Facebook Pixel
   - Hotjar para heatmaps

## 🛠️ Scripts Disponíveis

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Cria build de produção
- `npm start` - Inicia servidor de produção
- `npm run lint` - Executa ESLint

## 📋 Checklist de Deploy

- [ ] Configurar variáveis de ambiente no hosting
- [ ] Fazer upload das imagens
- [ ] Configurar domínio customizado
- [ ] Ativar HTTPS
- [ ] Configurar CDN
- [ ] Testar pagamentos em modo teste
- [ ] Configurar emails transacionais
- [ ] Adicionar Google Search Console
- [ ] Adicionar política de privacidade
- [ ] Adicionar termos de uso

## 🌐 Deploy Recomendado

**Vercel** (Recomendado para Next.js):
1. Conecte seu repositório Git
2. Configure as variáveis de ambiente
3. Deploy automático a cada push

Ou use:
- Netlify
- AWS Amplify
- Azure Static Web Apps

## 📞 Suporte

Para dúvidas ou problemas:
- Consulte a [documentação do Next.js](https://nextjs.org/docs)
- Consulte a [documentação do Firebase](https://firebase.google.com/docs)
- Consulte a [documentação do Stripe](https://stripe.com/docs)

---

**Desenvolvido seguindo as melhores práticas de e-commerce de luxo** ✨
