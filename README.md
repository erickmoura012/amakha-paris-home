# Amakha Paris – Home (Teste Prático Wicomm)

Reprodução da home da Amakha Paris a partir do layout do Figma, com React, TypeScript e Tailwind CSS.

- **Página publicada:** https://amakha-paris-home.vercel.app
- **Repositório:** https://github.com/erickmoura012/amakha-paris-home

A primeira versão foi feita em HTML, CSS e JavaScript puros e está preservada na tag `v1-vanilla`. Esta versão é a mesma página, pixel a pixel, migrada para componentes.

## Como rodar

Requer Node 20 ou mais novo.

```bash
npm install
npm run dev        # http://localhost:5173
```

Outros comandos:

```bash
npm run build      # checagem de tipos + build de produção em dist/
npm run preview    # serve o build de produção
npm test           # testes unitários e de componente (Vitest)
npm run typecheck  # só a checagem de tipos
npm run lint       # oxlint
```

## Tecnologias

| Camada | Escolha | Por quê |
|---|---|---|
| UI | React 19 | Componentização: um `ProductCard` serve às três vitrines e ao painel de favoritos. |
| Linguagem | TypeScript (strict) | Catálogo, props e estado do carrinho tipados; erros aparecem no editor, não no navegador. |
| Estilo | Tailwind CSS 4 | Tokens do Figma em `@theme`; nenhuma cor escrita fora de `src/styles/index.css`. |
| Build | Vite 8 | Dev server instantâneo, build com hash nos arquivos e fontes auto-hospedadas. |
| Testes | Vitest + Testing Library | Reducer do carrinho, formatação, hooks e componentes com interação. |
| Fontes | `@fontsource` (Poppins e Inter) | Sem ida ao Google Fonts: zero requisição bloqueante de renderização. |
| Imagens | WebP | Todas as fotos convertidas; a página inteira pesa cerca de 1,9 MB em imagens, com lazy loading fora da primeira dobra. |

## Estrutura

```
index.html                     -> entrada do Vite (só o #root e o <script type="module">)
public/
  favicon.svg
  assets/icons/sprite.svg      -> todos os ícones (vuesax linear, exportados do Figma)
  assets/images/               -> imagens em WebP (2x) e logos em SVG
src/
  main.tsx                     -> monta <App/>; importa fontes e CSS
  App.tsx                      -> providers + ordem das seções da home
  styles/index.css             -> @theme (cores, fontes, breakpoints, durações, sombras) e utilitários
  data/
    products.ts                -> catálogo e vitrines (em um projeto real viria de uma API)
    navigation.ts              -> categorias do menu e dropdown de Revenda
    content.ts                 -> banners, benefícios, posts, causas, rodapé
  lib/
    format.ts                  -> preço, parcelas, normalização de texto, duração
    cn.ts                      -> junta classes condicionais
    storage.ts                 -> leitura/escrita segura no localStorage
  store/
    cart.ts                    -> reducer puro do carrinho (testável sem React)
    CartProvider.tsx           -> contexto do carrinho + persistência
    WishlistProvider.tsx       -> contexto dos favoritos + persistência
  hooks/
    useCarousel.ts             -> carrossel em dois modos (slide e scroll), autoplay, swipe
    useCountdown.ts            -> contador regressivo com prazo persistido
    useMediaQuery.ts           -> media queries no React (useSyncExternalStore)
  components/
    ui/                        -> Button, Drawer, Icon, Section, CarouselControls
    layout/                    -> AnnouncementBar, Header, MainNav, SearchBar, Newsletter, Footer
    home/                      -> Hero, OfferBar, Perks, ProductCard, ProductShelf, Banners, Blog, Causes, Social
    cart/                      -> MiniCart, LineItem, WishlistDrawer
  test/setup.ts                -> jest-dom + matchMedia para o jsdom
tools/figma-export.mjs         -> baixa JSON, imagens e ícones do Figma (apoio local, fora do bundle)
docs/estudo.md                 -> caderno explicando cada decisão
```

Arquivos de teste ficam ao lado do que testam (`cart.test.ts`, `ProductCard.test.tsx`).

## Decisões

- **Medidas direto da API do Figma.** O script `tools/figma-export.mjs` baixa o JSON do arquivo (posição, cor e tipografia de cada camada) e exporta as imagens. Todas as medidas das classes vêm daí, e a página foi conferida contra as coordenadas do Figma em 1280px: seções, cards, títulos e rodapé batem com 1px de tolerância.
- **Tokens no Tailwind, não em classes soltas.** O bloco `@theme` zera a paleta padrão e declara só as cores do Figma (`yellow`, `peach`, `gray-100` a `gray-950`, `ink`…), os breakpoints (600, 1024, 1280), as durações de animação e as sombras. Uma cor fora dos tokens simplesmente não existe como classe.
- **Sem `!important`.** O caso que exigia isso na primeira versão (`[hidden]` perdendo para `display: flex`) sumiu: componente fechado não é renderizado. E `prefers-reduced-motion` zera as variáveis de duração em um lugar só, em vez de sobrescrever cada transição.
- **Componentes pequenos.** O maior arquivo tem cerca de 200 linhas (`MainNav.tsx`, que cuida de mega menu, dropdown e gaveta mobile). Dados saem dos componentes e ficam em `src/data`.
- **Estado com reducer puro.** `cartReducer(lines, action)` é uma função sem React e sem DOM, testada isoladamente. O `CartProvider` só a conecta ao contexto e ao `localStorage`. Carrinho e favoritos são contextos separados; o botão COMPRAR usa os dois (fecha favoritos, abre carrinho).
- **Hooks para comportamento repetido.** `useCarousel` serve ao banner (modo slide, com `translateX`) e às vitrines (modo scroll, com `scroll-snap`); `useMediaQuery` decide no React o que o CSS decide com media query, usando a mesma regra, então os dois nunca discordam.
- **Acessibilidade.** Link "pular para o conteúdo" apontando para ids reais, `:focus-visible`, texto alternativo em todas as imagens, botões de ícone com rótulo, `aria-expanded`/`aria-controls` nos menus, busca como `combobox` + `listbox`, painéis com `role="dialog"`, foco preso e devolvido ao fechar, bolinhas de carrossel com área de toque de 24px.
- **Layout fiel ao Figma no desktop e ao site oficial no celular.** Desktop (a partir de 1024px) igual ao Figma, com grades fluidas entre 1024 e 1279px. Celular (abaixo de 600px) segue o site da Amakha: cabeçalho fixo com letreiro, banner quase quadrado via `<picture>`, causas, blog e cronograma em faixas com rolagem lateral, rodapé em acordeão, botão redondo de compra. Varredura de 320 a 1920px sem rolagem horizontal.
- **Comportamentos de loja.** Busca ao vivo sem diferenciar acentos, favoritos com contagem e painel, carrinho com quantidade, subtotal e barra de frete grátis até R$ 599, contador de oferta com prazo persistido, newsletter com validação. Tudo o que viveria em uma API está isolado em `src/data`.

## Qualidade

- `npm test`: 29 testes (reducer do carrinho, formatação, hooks, catálogo, `ProductCard` e `Newsletter` com interação do usuário).
- `npm run typecheck` e `npm run lint` passam sem avisos.
- Lighthouse mobile da versão publicada: performance 97, acessibilidade 93, boas práticas 100 e SEO 100. Os avisos restantes são decisões de fidelidade ao layout: o contraste do amarelo `#FFB802` sobre branco (cor da marca no Figma) e o espaçamento de 20px entre as bolinhas dos carrosséis (o WCAG pede 24px entre alvos; os botões têm 24px, mas ficam na distância do Figma).

## O que faria com mais tempo

- Páginas de categoria e produto para os links do menu, com roteamento, e a busca levando ao resultado em vez de rolar até o card.
- Carrinho e favoritos em um backend real (hoje vivem no `localStorage`).
- Teste de ponta a ponta do fluxo de compra (Playwright) e testes visuais de regressão a partir das coordenadas do Figma.
- Imagens dos produtos em `srcset` por densidade e skeleton de carregamento nas vitrines.
- Artes mobile feitas por design para todos os banners.
