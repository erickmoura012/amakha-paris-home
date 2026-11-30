# Amakha Paris – Home (Teste Prático Wicomm)

Reprodução da home da Amakha Paris a partir do layout do Figma, usando apenas HTML, CSS e JavaScript.

- **Página publicada:** https://amakha-paris-home.vercel.app
- **Repositório:** https://github.com/erickmoura012/amakha-paris-home

## Como rodar

Não há etapa de build. Basta servir a pasta com qualquer servidor estático:

```bash
# opção 1: extensão Live Server do VS Code (clique em "Go Live")
# opção 2: Node
npx serve .
# opção 3: Python
python -m http.server 8080
```

Depois abra `http://localhost:8080` (ou a porta indicada). Abrir o `index.html` direto pelo arquivo não funciona porque os scripts usam módulos ES (`type="module"`), que exigem HTTP.

## Tecnologias

- **HTML5 semântico**: `header`, `nav`, `main`, `section`, `article`, `footer`, `address`, `template`.
- **CSS puro** com variáveis (design tokens), nomes de classe no padrão BEM e um arquivo por área da página.
- **JavaScript puro (ES Modules)**, sem bibliotecas. Um módulo por comportamento.

## Estrutura

```
index.html
css/
  tokens.css        -> variáveis de cor, fonte, espaçamento
  base.css          -> reset, utilitários (.container, .section, .sr-only)
  header.css        -> barra de anúncio, cabeçalho, mega menu, gaveta mobile
  hero.css          -> banner principal, contador, benefícios, botão do WhatsApp
  product-card.css  -> card de produto
  shelf.css         -> vitrines (carrossel de cards)
  banners.css       -> blocos de banners (lançamentos, cronograma, consultor)
  sections.css      -> blog, causas, redes sociais
  footer.css        -> newsletter e rodapé
  drawer.css        -> painéis laterais (carrinho e favoritos)
js/
  main.js           -> ponto de entrada: só importa e inicializa os módulos
  data/products.js  -> catálogo (em um projeto real viria de uma API)
  utils/format.js   -> formatação de preço e parcelas
  components/
    navigation.js   -> mega menu, dropdown de Revenda e gaveta mobile
    carousel.js     -> carrossel genérico (banner deslizando; vitrines em rolagem)
    countdown.js    -> contador regressivo da oferta
    shelf.js        -> monta os cards a partir do <template> e do catálogo
    cart.js         -> estado do carrinho (localStorage + evento cart:change)
    minicart.js     -> painel lateral do carrinho e botão COMPRAR
    wishlist.js     -> favoritos (coração dos cards + painel)
    search.js       -> busca ao vivo no catálogo
    newsletter.js   -> validação do formulário
    footer-accordion.js -> acordeão do rodapé no celular
    marquee.js      -> letreiro da barra de anúncio no celular
assets/
  icons/sprite.svg  -> todos os ícones (vuesax linear, exportados do Figma)
  images/           -> imagens otimizadas em 2x
tools/              -> scripts de apoio (não vão para a página)
docs/estudo.md      -> anotações explicando cada decisão
```

## Decisões

- **Sem framework e sem build.** O teste pede uma página só, sem estado complexo. React traria dependências e bundle para resolver um problema que não existe aqui. Sem build, o avaliador abre o código e vê exatamente o que roda no navegador.
- **Medidas e imagens direto da API do Figma.** Em vez de "chutar" valores olhando o layout, o script `tools/figma-export.mjs` baixa o JSON do arquivo (posições, cores, tipografia de cada camada) e exporta as imagens e os ícones em SVG. Todas as medidas do CSS vêm daí.
- **Imagens otimizadas em 2x.** As fontes do Figma vinham em até 2566px de largura (24 MB no total). O script `tools/optimize-images.ps1` redimensiona para o dobro do tamanho de exibição (telas retina) e comprime. Resultado: cerca de 1,2 MB para a página inteira.
- **Largura fixa de 1280px centralizada no desktop.** O Figma é um frame de 1280px; acima disso o conteúdo fica centralizado e só os fundos das faixas (barra de anúncio, ofertas, benefícios, causas, rodapé) se estendem.
- **Mega menu seguindo o site real.** O Figma não mostra o menu aberto, então copiei o padrão do site da Amakha: painel de largura total com colunas de links e banner à direita. O único submenu que o Figma mostra é o de Revenda (card com quatro botões), e esse foi reproduzido exatamente.
- **Gatilhos de menu são `<button aria-expanded>`**, não links: abrem e fecham um painel. Hover, clique, teclado (Enter, Esc, Tab) e toque funcionam.
- **Vitrines montadas por JavaScript** a partir de um `<template>` e de um catálogo em `data/products.js`, como uma loja real faria com uma API. Um único card serve para as três vitrines e para o mini cart.
- **Busca:** filtra o catálogo enquanto digita (sem diferenciar acentos), com navegação por setas e `aria-activedescendant`; Enter ou clique rola até o card do produto e o destaca.
- **Favoritos:** o coração do card guarda o produto, o ícone do cabeçalho mostra a contagem e abre um painel lateral de onde dá para comprar direto. Carrinho e favoritos compartilham o mesmo módulo de painel (`drawer.js`).
- **Conteúdo das vitrines:** cada produto tem nome e preço próprios (valores inteiros, como R$ 355 ou R$ 540); parcela em 12x e selo de desconto são calculados a partir do preço, nunca digitados. As caixas de texto ficam nas posições do Figma; só o conteúdo muda.
- **Card de produto:** o Figma mostra o primeiro card com botão COMPRAR e flags ("Cupom com 15%OFF", "Dia do consumidor"); interpretei o botão como estado de hover (ele sobe de baixo da imagem) e as flags como dado do produto (nem todo produto tem cupom). Em telas de toque o botão fica sempre visível.
- **Carrinho:** estado em módulo próprio, salvo no `localStorage`. Cada mudança dispara o evento `cart:change`; o contador do cabeçalho e o mini cart escutam esse evento sem conhecer um ao outro. O mini cart não existe no Figma; desenhei com as cores e raios do restante da página, com quantidade, remoção, subtotal e barra de progresso para o frete grátis que cresce com o subtotal até R$ 599.
- **Contador:** o prazo é calculado na primeira visita (10 dias, 12h, 25min, 45s) e guardado no `localStorage`, para não reiniciar a cada recarga.
- **Banner principal no celular:** o site oficial usa uma arte quase quadrada (630×599) para cada banner; os três banners que vieram do site usam essas artes originais. O banner do desafio só existe em desktop (1280×372), então montei uma versão no mesmo formato (mensagem em cima, foto embaixo). Servidas por `<picture>` só abaixo de 600px.
- **Cabeçalho no celular como no site oficial:** fixo ao rolar, logo centralizado, ícones de conta, favoritos e carrinho à direita, busca em linha própria e a barra de anúncio em letreiro contínuo. O botão de comprar vira um círculo amarelo com a sacola no canto do card.
- **Entre 1024 e 1279px** o layout de desktop continua, com margens menores e grades fluidas, para nada estourar em notebooks menores.
- **Celular como no site oficial:** "Nossas causas", o blog e o cronograma capilar viram faixas com rolagem lateral e barra fina visível; os lançamentos empilham; as vitrines mantêm setas e bolinhas; o rodapé vira acordeão (títulos clicáveis com +/−) e o selo de qualidade troca para a versão larga. É o padrão do site real da Amakha em 375px.
- **Responsivo em três faixas:** desktop (≥ 1024px) igual ao Figma; tablet (600 a 1023px) com menu em gaveta lateral, busca em linha própria e grades de banners em 2 colunas; celular (< 600px) seguindo o site oficial, como descrito acima. Varredura de 320 a 1920px sem rolagem horizontal.
- **Acessibilidade:** link "pular para o conteúdo", `:focus-visible`, texto alternativo em todas as imagens, botões de ícone com texto para leitor de tela, `aria-expanded`/`aria-controls` nos menus, `role="dialog"` com foco preso no mini cart, `prefers-reduced-motion` desliga animações e autoplay.
- **Ícones em sprite SVG** com `currentColor`: um arquivo, cacheado, e a cor segue o texto.
- **Fonte Poppins pelo Google Fonts** com `preconnect`, apenas nos pesos usados.

## O que faria com mais tempo

- Converter todas as imagens para WebP/AVIF (hoje só os banners novos são WebP) e hospedar a fonte localmente para melhorar ainda mais o Lighthouse.
- Testes automatizados dos módulos de carrinho, formatação e contador (Vitest) e um teste de ponta a ponta do fluxo de compra (Playwright).
- Páginas de categoria e produto para os links do menu, com a busca levando ao resultado em vez de rolar até o card.
- Artes mobile feitas por design para todos os banners (hoje o banner do desafio tem uma composição montada a partir da arte de desktop).
- Skeleton de carregamento nas vitrines e imagens dos produtos em `srcset` por densidade.
- Carrinho e favoritos ligados a um backend real (hoje vivem no `localStorage`).
