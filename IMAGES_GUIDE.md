# 📸 Guia de Imagens - Luxury Bags E-commerce

## 📁 Estrutura de Pastas

Crie a seguinte estrutura na pasta `public/images/`:

```
public/
└── images/
    ├── hero-bg.jpg
    ├── collection-signature.jpg
    ├── collection-evening.jpg
    ├── collection-daily.jpg
    ├── product-1-1.jpg
    ├── product-1-2.jpg
    ├── product-1-3.jpg
    ├── product-1-4.jpg
    ├── product-1-5.jpg
    ├── product-1-6.jpg
    ├── product-2-1.jpg
    ├── product-2-2.jpg
    ├── ...
    ├── testimonial-1.jpg
    ├── testimonial-2.jpg
    ├── testimonial-3.jpg
    ├── logo-vogue.png
    ├── logo-elle.png
    ├── logo-harpers.png
    └── logo-marie-claire.png
```

## 🎨 Especificações das Imagens

### Hero Section

**hero-bg.jpg**
- Dimensões: 1920x1080px (Full HD)
- Formato: JPG ou WebP
- Peso máximo: 300KB
- Conteúdo: Bolsa de luxo em fundo minimalista
- Estilo: Alta qualidade, iluminação suave, fundo neutro

---

### Coleções (3 imagens)

**collection-signature.jpg**
**collection-evening.jpg**
**collection-daily.jpg**

- Dimensões: 800x1200px (Proporção 3:4)
- Formato: JPG ou WebP
- Peso máximo: 200KB cada
- Conteúdo: Bolsa representativa da coleção
- Estilo: Editorial, fundo clean ou lifestyle

---

### Produtos

Para cada produto, você precisa de 4-6 imagens:

**product-[id]-[número].jpg**

Exemplos de ângulos necessários:

1. **Imagem Principal** (product-1-1.jpg)
   - Modelo usando a bolsa
   - Dimensões: 800x1200px
   - Ângulo: Frontal/3/4

2. **Detalhe Interno** (product-1-2.jpg)
   - Interior aberto da bolsa
   - Mostrar compartimentos e organização
   - Dimensões: 800x1200px

3. **Detalhe da Costura** (product-1-3.jpg)
   - Close-up da qualidade do couro
   - Costuras visíveis
   - Dimensões: 800x1200px

4. **Alças/Correntes** (product-1-4.jpg)
   - Detalhe das alças ou correntes
   - Hardware/metais
   - Dimensões: 800x1200px

5. **Ângulo Lateral** (product-1-5.jpg)
   - Vista lateral da bolsa
   - Mostrar profundidade
   - Dimensões: 800x1200px

6. **Uso Real** (product-1-6.jpg)
   - Bolsa em contexto
   - Lifestyle shot
   - Dimensões: 800x1200px

**Especificações técnicas:**
- Formato: JPG otimizado ou WebP
- Peso máximo: 150KB por imagem
- Fundo: Branco (#FFFFFF) ou neutro claro
- Iluminação: Natural, sem sombras duras
- Qualidade: Alta resolução

---

### Depoimentos/Testemunhos

**testimonial-1.jpg**
**testimonial-2.jpg**
**testimonial-3.jpg**

- Dimensões: 200x200px (Quadrado)
- Formato: JPG ou WebP
- Peso máximo: 50KB cada
- Conteúdo: Foto da cliente (ou modelo representando)
- Estilo: Retrato natural, fundo neutro

---

### Logos de Publicações

**logo-vogue.png**
**logo-elle.png**
**logo-harpers.png**
**logo-marie-claire.png**

- Dimensões: 300x100px (ou proporcional)
- Formato: PNG com transparência
- Peso máximo: 30KB cada
- Conteúdo: Logo oficial da publicação
- Cores: Preferencialmente em preto ou cinza

---

## 🎯 Dicas de Fotografia de Produto

### Para Bolsas de Luxo:

1. **Iluminação:**
   - Use luz natural difusa ou softbox
   - Evite reflexos excessivos no couro
   - Iluminação lateral para dar volume

2. **Fundo:**
   - Branco puro ou cinza claro
   - Use infinity background para fotos principais
   - Lifestyle: ambientes minimalistas

3. **Ângulos Essenciais:**
   - Frontal (0°)
   - 3/4 (45°)
   - Lateral (90°)
   - Superior (flat lay)
   - Detalhe interno

4. **Composição:**
   - Centralize o produto
   - Deixe espaço ao redor (negative space)
   - Mantenha proporção 3:4

5. **Edição:**
   - Ajustar exposição e contraste
   - Correção de cor (fidelidade ao produto)
   - Remover imperfeições do fundo
   - Nitidez suave

---

## 📱 Otimização de Imagens

### Ferramentas Recomendadas:

1. **Compressão:**
   - TinyPNG (https://tinypng.com)
   - Squoosh (https://squoosh.app)
   - ImageOptim (Mac)

2. **Conversão para WebP:**
   - Squoosh
   - CloudConvert
   - cwebp (CLI)

3. **Edição:**
   - Adobe Photoshop
   - GIMP (gratuito)
   - Photopea (online, gratuito)

### Comandos Úteis:

```powershell
# Converter para WebP (requer cwebp instalado)
cwebp -q 85 input.jpg -o output.webp

# Redimensionar imagens (requer ImageMagick)
magick convert input.jpg -resize 800x1200 output.jpg
```

---

## 🎨 Paleta de Cores para Referência

Use estas cores como guia para consistência visual:

- **Fundo principal:** #F9F9F9 (Off-white)
- **Fundo alternativo:** #FFFFFF (Branco puro)
- **Acentos:** #E8DCC8 (Bege areia)
- **Texto:** #0A0A0A (Preto profundo)
- **Texto secundário:** #2C2C2C (Cinza carvão)

---

## 📊 Checklist de Imagens

### Mínimo necessário para o site funcionar:

- [ ] 1 Hero background
- [ ] 3 Imagens de coleções
- [ ] 12 Imagens de produtos (3 produtos × 4 imagens cada)
- [ ] 3 Fotos de depoimentos
- [ ] 4 Logos de publicações

### Recomendado para melhor experiência:

- [ ] 1 Hero background
- [ ] 3 Imagens de coleções
- [ ] 24+ Imagens de produtos (4+ produtos × 6 imagens cada)
- [ ] 3-5 Fotos de depoimentos
- [ ] 4-6 Logos de publicações

---

## 🔍 Fontes de Imagens Temporárias

Enquanto não tiver as fotos profissionais, use:

1. **Unsplash** (https://unsplash.com)
   - Buscar: "luxury handbag", "leather bag", "designer bag"
   - Gratuito, alta qualidade

2. **Pexels** (https://pexels.com)
   - Similar ao Unsplash
   - Gratuito

3. **Adobe Stock** (https://stock.adobe.com)
   - Imagens pagas de altíssima qualidade
   - Trial gratuito disponível

**⚠️ IMPORTANTE:** Sempre verifique as licenças das imagens!

---

## 📦 Placeholder Images

Para desenvolvimento inicial, você pode usar placeholders:

- **Placehold.co:** https://placehold.co/800x1200/F9F9F9/2C2C2C?text=Product+Image
- **Lorem Picsum:** https://picsum.photos/800/1200

---

## ✨ Dicas Finais

1. **Consistência é chave:** Todas as fotos devem ter o mesmo estilo
2. **Qualidade > Quantidade:** Melhor ter 4 fotos excelentes do que 10 medianas
3. **Mostre detalhes:** O cliente não pode tocar, então mostre texturas
4. **Contexto é importante:** Mostre a bolsa sendo usada
5. **Otimize sempre:** Imagens pesadas matam a performance

---

**Boa sorte com as fotos! 📸✨**
