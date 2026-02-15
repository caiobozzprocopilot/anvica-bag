# 🎛️ Painel Administrativo - Luxury Bags

Painel completo para gerenciamento do e-commerce de bolsas artesanais.

## 📍 Acesso

```
http://localhost:3000/admin
```

## 🎨 Recursos Implementados

### ✅ Dashboard
- **URL:** `/admin`
- Métricas em tempo real:
  - Total de produtos cadastrados
  - Pedidos realizados
  - Receita total
  - Taxa de conversão
- Status do sistema (Firebase)
- Ações rápidas
- Última atualização

### ✅ Gerenciamento de Produtos
- **URL:** `/admin/produtos`
- Lista completa de produtos com:
  - Imagem miniatura
  - Nome e slug
  - Coleção
  - Preço formatado
  - Cores disponíveis
  - Status (Destaque/Normal)
- Filtros:
  - Busca por nome
  - Filtro por coleção
- Ações:
  - ✏️ Editar produto
  - 🗑️ Excluir produto

### ✅ Cadastro de Produto
- **URL:** `/admin/produtos/novo`
- Formulário completo com:
  - **Informações Básicas:**
    - Nome do produto *
    - Preço (R$) *
    - Coleção (Signature, Evening, Daily)
    - Descrição *
    - Produto em destaque (checkbox)
  
  - **Imagens:**
    - Múltiplas URLs de imagens
    - Adicionar/remover imagens dinamicamente
    - Suporte para imagens locais (/images/...)
  
  - **Cores Disponíveis:**
    - Nome da cor
    - Seletor de cor (color picker)
    - Adicionar/remover cores
  
  - **Dimensões e Capacidade:**
    - Largura, altura, profundidade
    - Descrição da capacidade
  
  - **Características:**
    - Lista dinâmica de features
    - Adicionar/remover características
  
  - **Materiais:**
    - Lista dinâmica de materiais
    - Adicionar/remover materiais

- Validações automáticas
- Geração automática de slug
- Conversão de preço para centavos
- Feedback de sucesso/erro

### ✅ Edição de Produto
- **URL:** `/admin/produtos/[id]/editar`
- Carrega dados existentes do Firebase
- Formulário idêntico ao cadastro
- Atualização em tempo real
- Validações automáticas

### 📋 Páginas Planejadas (TODO)
- `/admin/colecoes` - Gerenciar coleções
- `/admin/pedidos` - Visualizar pedidos
- `/admin/reviews` - Moderar avaliações
- `/admin/relatorios` - Relatórios e analytics

## 🎯 Como Usar

### 1. Cadastrar Novo Produto

1. Acesse `/admin/produtos`
2. Clique em **"Novo Produto"**
3. Preencha os campos obrigatórios (*)
4. Adicione URLs de imagens:
   - Para imagens locais: `/images/product-5-main.jpg`
   - Para imagens externas: URL completa
5. Configure cores disponíveis
6. Adicione características e materiais
7. Clique em **"Criar Produto"**

### 2. Editar Produto

1. Acesse `/admin/produtos`
2. Clique no ícone de edição ✏️
3. Modifique os campos desejados
4. Clique em **"Atualizar Produto"**

### 3. Excluir Produto

1. Acesse `/admin/produtos`
2. Clique no ícone de lixeira 🗑️
3. Confirme a exclusão

### 4. Filtrar Produtos

1. Use a barra de busca para pesquisar por nome
2. Use o dropdown para filtrar por coleção
3. Filtros são aplicados instantaneamente

## 📊 Estrutura de Dados

### Produto no Firestore

```typescript
{
  name: string                    // Nome do produto
  price: number                   // Preço em centavos (ex: 289000 = R$ 2.890,00)
  description: string             // Descrição detalhada
  images: string[]                // Array de URLs
  colors: {                       // Cores disponíveis
    name: string
    hex: string
  }[]
  collection: string              // "Signature" | "Evening" | "Daily"
  featured: boolean               // Produto em destaque?
  slug: string                    // URL amigável (gerado automaticamente)
  dimensions: {                   // Dimensões do produto
    width: string
    height: string
    depth: string
  }
  features: string[]              // Características
  capacity: string                // Descrição da capacidade
  materials: string[]             // Materiais utilizados
  createdAt: Timestamp            // Data de criação
  updatedAt: Timestamp            // Data da última atualização
}
```

## 🎨 Design System

### Cores
- **Primary:** `#0A0A0A` (Deep Black)
- **Secondary:** `#E8DCC8` (Sand Beige)
- **Background:** `#F9F9F9` (Off White)
- **Accent:** `#2C2C2C` (Charcoal)

### Componentes
- **Cards:** Fundo branco, borda cinza, shadow suave
- **Botões Primários:** Preto com hover charcoal
- **Botões Secundários:** Borda cinza com hover fundo cinza
- **Inputs:** Borda cinza com focus ring sand-beige
- **Tags:** Fundo sand-beige/30 com texto charcoal

## 🔒 Segurança

### Regras Atuais (Desenvolvimento)
```javascript
// Firestore Rules - MODO DESENVOLVIMENTO
match /{document=**} {
  allow read, write: if true;
}
```

### Regras para Produção (TODO)
```javascript
// Firestore Rules - MODO PRODUÇÃO
match /products/{productId} {
  allow read: if true;                    // Leitura pública
  allow write: if false;                  // Escrita apenas via Admin SDK
}
```

⚠️ **IMPORTANTE:** Alterar regras antes de colocar em produção!

## 🚀 Próximas Funcionalidades

### Alta Prioridade
- [ ] Upload real de imagens (Firebase Storage)
- [ ] Autenticação de admin (Firebase Auth)
- [ ] Gerenciamento de coleções
- [ ] Visualização de pedidos

### Média Prioridade
- [ ] Moderação de reviews
- [ ] Relatórios e analytics
- [ ] Gestão de estoque
- [ ] Notificações de pedidos

### Baixa Prioridade
- [ ] Exportação de dados (CSV/Excel)
- [ ] Importação em massa
- [ ] Histórico de alterações
- [ ] Multi-idioma

## 💡 Dicas

### Imagens
- Use proporção 4:5 (ex: 800x1000px)
- Formato: JPG ou WebP
- Qualidade: 85%
- Tamanho máximo: 500KB por imagem
- Nomeação: `product-X-main.jpg`, `product-X-detail.jpg`, `product-X-alt.jpg`

### Preços
- Digite o valor em reais (ex: 2990.00)
- Sistema converte automaticamente para centavos
- Formatação brasileira na exibição

### Slugs
- Gerados automaticamente a partir do nome
- Remove acentos e caracteres especiais
- Usa hífen (-) como separador

### Coleções
- **Signature:** Peças clássicas atemporais
- **Evening:** Bolsas para eventos noturnos
- **Daily:** Uso diário com praticidade

## 📞 Suporte

Em caso de dúvidas ou problemas:
1. Verifique o console do navegador (F12)
2. Verifique o Firebase Console
3. Consulte a documentação do Next.js e Firebase

---

**Desenvolvido com ❤️ para Luxury Bags E-commerce**
