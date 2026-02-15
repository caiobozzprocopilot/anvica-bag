# 📄 Mapa Completo do Site - Luxury Bags

Este documento lista todas as páginas disponíveis no site e suas funcionalidades.

## 🏠 FRONTEND (Público)

### Páginas Principais

#### `/` - Home Page
- Hero section com CTA
- Coleções em destaque (3 cards)
- Best sellers (grid de produtos)
- Seção de confiança (testemunhos + logos)
- Newsletter signup
- **Status:** ✅ Completo

#### `/produto/[id]` - Página de Produto
- Galeria de imagens (thumbnails + imagem principal)
- Informações do produto (nome, preço, descrição)
- Seletor de cores
- Botão adicionar ao carrinho
- Botão favoritar
- Dimensões, capacidade, características
- Materiais utilizados
- **Status:** ✅ Completo

#### `/colecoes` - Lista de Coleções
- Grid com todas as coleções cadastradas
- Imagem + nome + descrição de cada coleção
- Contador de produtos por coleção
- Badge "Em Destaque" para coleções featured
- Link para página individual da coleção
- CTA para ver todos os produtos
- **Status:** ✅ Completo

#### `/colecoes/[slug]` - Produtos por Coleção
- Header com nome e descrição da coleção
- Contador de produtos
- Grid de produtos filtrados pela coleção
- ProductCard para cada produto
- CTA para explorar outras coleções
- Breadcrumb para voltar
- **Status:** ✅ Completo

### Componentes Globais

#### Header
- Logo + menu de navegação
- Contador de itens no carrinho
- Menu mobile responsivo
- Glassmorphism effect on scroll
- **Status:** ✅ Completo

#### Footer
- Links de navegação
- Redes sociais
- Copyright
- **Status:** ✅ Completo

#### CartDrawer
- Sidebar animado
- Lista de produtos no carrinho
- Controles de quantidade (+/-)
- Botão remover item
- Total do carrinho
- Botão finalizar compra
- **Status:** ✅ Completo

---

## 🎛️ ADMIN (Dashboard)

### `/admin` - Dashboard Principal
- **Cards de métricas:**
  - Total de produtos
  - Pedidos realizados
  - Receita total
  - Taxa de conversão
- **Ações rápidas:** Novo produto, Coleções, Ver produtos
- **Status do sistema:** Firebase, produtos cadastrados
- **Status:** ✅ Completo

### `/admin/produtos` - Gerenciar Produtos
- **Tabela completa** com:
  - Miniatura da imagem
  - Nome e slug
  - Coleção (badge)
  - Preço formatado
  - Cores disponíveis (círculos)
  - Status (Destaque/Normal)
  - Ações: Editar e Excluir
- **Filtros:**
  - Busca por nome
  - Filtro por coleção
- **Botão:** Novo Produto
- **Status:** ✅ Completo

### `/admin/produtos/novo` - Cadastrar Produto
- **Formulário completo com:**
  - Informações básicas (nome, preço, descrição, coleção)
  - Múltiplas imagens (adicionar/remover)
  - Cores com color picker (adicionar/remover)
  - Dimensões (largura, altura, profundidade)
  - Capacidade
  - Características (lista dinâmica)
  - Materiais (lista dinâmica)
  - Checkbox "Produto em destaque"
- **Validações automáticas**
- **Geração de slug automática**
- **Status:** ✅ Completo

### `/admin/produtos/[id]/editar` - Editar Produto
- Carrega dados existentes do Firebase
- Mesmo formulário do cadastro
- Atualização em tempo real
- Validações e conversões automáticas
- **Status:** ✅ Completo

### `/admin/colecoes` - Gerenciar Coleções
- **Grid de cards** com:
  - Imagem da coleção
  - Nome e descrição
  - Slug (URL amigável)
  - Badge "Destaque"
  - Ações: Editar e Excluir
- **Modal de criação/edição:**
  - Nome da coleção
  - Descrição
  - URL da imagem
  - Slug (opcional, gera automaticamente)
  - Checkbox "Coleção em destaque"
- **Botão:** Nova Coleção
- **Status:** ✅ Completo

### `/admin/pedidos` - Visualizar Pedidos
- **Lista de pedidos** com:
  - Número do pedido (últimos 8 dígitos)
  - Status com badge colorido (Pendente, Processando, Enviado, Entregue, Cancelado)
  - Nome e email do cliente
  - Data e hora do pedido
  - Valor total
  - Lista de itens (quantidade + nome + preço)
  - Endereço de entrega
- **Ações rápidas:**
  - Processar
  - Enviar
  - Entregar
  - Cancelar
- **Filtro por status**
- **Status:** ✅ Completo

### `/admin/reviews` - Moderar Avaliações
- **Cards de estatísticas:**
  - Total de avaliações
  - Avaliação média (com estrelas)
  - Total de verificadas
- **Lista de reviews** com:
  - Avatar do usuário
  - Nome do usuário
  - Badge "Verificado"
  - Rating (estrelas)
  - Data da avaliação
  - Comentário
  - ID do produto
- **Ações:**
  - Verificar/Remover verificação
  - Excluir avaliação
- **Filtro:** Todas, Verificadas, Não Verificadas
- **Status:** ✅ Completo

### `/admin/relatorios` - Relatórios e Analytics
- **Cards principais:**
  - Receita total
  - Total de pedidos
  - Ticket médio
  - Avaliação média
- **Gráficos:**
  - Produtos por coleção (barra de progresso)
  - Pedidos por status (barra de progresso colorida)
- **Resumo geral:**
  - Produtos cadastrados
  - Clientes atendidos
  - Avaliações recebidas
- **Status:** ✅ Completo

### `/admin/seed` - Popular Banco de Dados
- Interface para popular Firestore com dados de exemplo
- Botão "Popular Banco de Dados"
- Feedback visual de sucesso/erro
- Lista do que será criado
- Aviso para executar apenas uma vez
- **Status:** ✅ Completo

---

## 📊 Resumo de Status

### ✅ Páginas Completas (11)
1. `/` - Home
2. `/produto/[id]` - Produto
3. `/colecoes` - Coleções
4. `/colecoes/[slug]` - Coleção Individual
5. `/admin` - Dashboard
6. `/admin/produtos` - Lista produtos
7. `/admin/produtos/novo` - Novo produto
8. `/admin/produtos/[id]/editar` - Editar produto
9. `/admin/colecoes` - Gerenciar coleções
10. `/admin/pedidos` - Pedidos
11. `/admin/reviews` - Reviews
12. `/admin/relatorios` - Relatórios
13. `/admin/seed` - Seed dados

### 🔄 Funcionalidades Pendentes
- [ ] Checkout real com Stripe
- [ ] Autenticação de usuários (Firebase Auth)
- [ ] Upload real de imagens (Firebase Storage)
- [ ] Busca de produtos
- [ ] Filtros avançados (preço, cor, tamanho)
- [ ] Página de perfil do usuário
- [ ] Histórico de pedidos do cliente
- [ ] Sistema de favoritos persistente
- [ ] Página "Sobre Nós"
- [ ] Página "Contato"
- [ ] Página "FAQ"
- [ ] Página "Política de Privacidade"
- [ ] Página "Termos de Uso"

---

## 🚀 Como Navegar

### Frontend
```
http://localhost:3000/              → Home
http://localhost:3000/colecoes      → Todas as coleções
http://localhost:3000/colecoes/signature → Coleção Signature
http://localhost:3000/produto/[id]  → Produto individual
```

### Admin
```
http://localhost:3000/admin                      → Dashboard
http://localhost:3000/admin/produtos             → Lista produtos
http://localhost:3000/admin/produtos/novo        → Novo produto
http://localhost:3000/admin/produtos/[id]/editar → Editar produto
http://localhost:3000/admin/colecoes             → Coleções
http://localhost:3000/admin/pedidos              → Pedidos
http://localhost:3000/admin/reviews              → Reviews
http://localhost:3000/admin/relatorios           → Relatórios
http://localhost:3000/admin/seed                 → Popular dados
```

---

## 🎨 Padrões e Convenções

### Cores
- **Primary:** #0A0A0A (Deep Black)
- **Secondary:** #E8DCC8 (Sand Beige)
- **Background:** #F9F9F9 (Off White)
- **Accent:** #2C2C2C (Charcoal)

### Typography
- **Títulos:** Playfair Display (serif)
- **Corpo:** Inter (sans-serif)

### Responsividade
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)

### Animações
- Framer Motion para transições suaves
- AnimatePresence para montagem/desmontagem
- Hover effects em cards e botões

---

**Última atualização:** 14 de fevereiro de 2026
**Versão:** 1.0.0
