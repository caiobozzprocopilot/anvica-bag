# 🎨 Setup de Imagens Placeholder

Este guia ajuda você a configurar imagens temporárias para o site funcionar durante o desenvolvimento.

## 📦 Opção 1: Usar Placeholders Online (Mais Rápido)

Não precisa fazer nada! As imagens já estão configuradas com placeholders:

```typescript
// Os componentes já usam paths como:
'/images/hero-bg.jpg'
'/images/product-1-1.jpg'

// Se a imagem não existir, o Next.js irá mostrar um fallback
```

## 📦 Opção 2: Download de Imagens de Exemplo

### Passo 1: Criar estrutura de pastas

```powershell
# Na raiz do projeto
New-Item -ItemType Directory -Force -Path "public\images"
```

### Passo 2: Download de imagens do Unsplash (gratuito)

Use os seguintes links para baixar imagens de alta qualidade:

#### Hero Background:
```
https://unsplash.com/photos/[search: luxury handbag white background]
```
Salve como: `public/images/hero-bg.jpg`

#### Produtos (exemplo para 4 produtos):

**Produto 1:**
- https://source.unsplash.com/800x1200/?leather-bag,luxury → `product-1-1.jpg`
- https://source.unsplash.com/800x1200/?handbag-interior → `product-1-2.jpg`
- https://source.unsplash.com/800x1200/?leather-detail → `product-1-3.jpg`
- https://source.unsplash.com/800x1200/?bag-handle → `product-1-4.jpg`

**Produto 2:**
- https://source.unsplash.com/800x1200/?crossbody-bag → `product-2-1.jpg`
- https://source.unsplash.com/800x1200/?mini-bag → `product-2-2.jpg`
- https://source.unsplash.com/800x1200/?evening-bag → `product-2-3.jpg`

#### Coleções:
- https://source.unsplash.com/800x1200/?designer-handbag → `collection-signature.jpg`
- https://source.unsplash.com/800x1200/?evening-clutch → `collection-evening.jpg`
- https://source.unsplash.com/800x1200/?tote-bag → `collection-daily.jpg`

#### Depoimentos:
- https://source.unsplash.com/200x200/?portrait,woman → `testimonial-1.jpg`
- https://randomuser.me/api/portraits/women/1.jpg → `testimonial-2.jpg`
- https://randomuser.me/api/portraits/women/2.jpg → `testimonial-3.jpg`

### Passo 3: Logos das publicações

Use logos em vetor (PNG com transparência):

```powershell
# Busque no Google: "[publication name] logo png transparent"
# Ou use o site brandslogos.com
```

Salve como:
- `public/images/logo-vogue.png`
- `public/images/logo-elle.png`
- `public/images/logo-harpers.png`
- `public/images/logo-marie-claire.png`

## 📦 Opção 3: Script Automático de Download

Crie um arquivo `scripts/download-images.ps1`:

```powershell
# Script para download de imagens placeholder
$imagesDir = "public\images"
New-Item -ItemType Directory -Force -Path $imagesDir

# Função para download
function Download-Image {
    param($url, $output)
    Write-Host "Baixando: $output"
    Invoke-WebRequest -Uri $url -OutFile "$imagesDir\$output"
}

# Hero
Download-Image "https://picsum.photos/1920/1080" "hero-bg.jpg"

# Produtos
for ($i = 1; $i -le 4; $i++) {
    for ($j = 1; $j -le 4; $j++) {
        Download-Image "https://picsum.photos/800/1200" "product-$i-$j.jpg"
        Start-Sleep -Milliseconds 500
    }
}

# Coleções
Download-Image "https://picsum.photos/800/1200" "collection-signature.jpg"
Download-Image "https://picsum.photos/800/1200" "collection-evening.jpg"
Download-Image "https://picsum.photos/800/1200" "collection-daily.jpg"

# Depoimentos
for ($i = 1; $i -le 3; $i++) {
    Download-Image "https://picsum.photos/200/200" "testimonial-$i.jpg"
    Start-Sleep -Milliseconds 500
}

Write-Host "✅ Download concluído!"
```

Execute:
```powershell
.\scripts\download-images.ps1
```

## 📦 Opção 4: Usar Dados Dinâmicos

Se não quiser usar imagens locais inicialmente, você pode usar serviços de placeholder dinâmicos.

Edite os componentes para usar:

```typescript
// Exemplo no ProductCard.tsx
const placeholderImage = `https://placehold.co/800x1200/F9F9F9/2C2C2C?text=${encodeURIComponent(name)}`

<Image
  src={images.main || placeholderImage}
  alt={name}
  fill
  className="object-cover"
/>
```

## 🎯 Checklist Rápido

Para o site funcionar visualmente, você precisa de **no mínimo**:

- [ ] 1 imagem hero (`hero-bg.jpg`)
- [ ] 3 imagens de coleções
- [ ] 12 imagens de produtos (3 produtos × 4 imagens)
- [ ] 3 fotos de depoimentos
- [ ] 4 logos (opcional para MVP)

**Total:** ~23 imagens para o site funcionar completamente.

## 🚀 Pronto para Usar

Depois de adicionar as imagens:

```powershell
# Reinicie o servidor de desenvolvimento
npm run dev
```

As imagens devem aparecer automaticamente!

## 💡 Dicas Importantes

1. **Nomes dos arquivos:** Mantenha os nomes exatamente como especificado
2. **Dimensões:** Tente manter as proporções corretas
3. **Otimização:** Use TinyPNG para comprimir antes de adicionar
4. **Formato:** JPG para fotos, PNG para logos com transparência

## ⚠️ Nota sobre Direitos Autorais

- Imagens do Unsplash: Gratuitas para uso comercial
- Imagens do Picsum: Apenas para testes/desenvolvimento
- Logos: Use apenas para mockup, substitua por versões oficiais

---

**Dúvidas?** Consulte `IMAGES_GUIDE.md` para especificações detalhadas.
