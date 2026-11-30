# Caderno de estudo – Teste Wicomm

Anotações para entender (e conseguir explicar) cada decisão do projeto. A ordem segue a ordem em que as coisas foram construídas.

O projeto teve duas fases:

- **Parte 1 (seções 1 a 22):** a página em HTML, CSS e JavaScript puros. Esse código está preservado na tag `v1-vanilla` do repositório; os nomes de arquivo citados nessas seções (`css/header.css`, `js/components/cart.js`…) são dessa versão. As lições de CSS, acessibilidade e medição continuam valendo, porque o layout final é o mesmo.
- **Parte 2 (seções 23 em diante):** a migração para React + TypeScript + Tailwind CSS, com testes. A seção 24 tem a tabela "onde cada coisa está hoje".

## 1. Por que a primeira versão foi HTML + CSS puro + JavaScript puro?

- O teste aceita qualquer combinação e diz que "uma página bem feita em JavaScript puro vale tanto quanto uma em React".
- É uma página só, sem estado complexo compartilhado entre muitas telas. Sem build significa zero configuração e o avaliador vê exatamente o que roda no navegador.
- CSS puro com **variáveis** (`:root { --color-yellow: ... }`) dá o principal benefício do Sass (reaproveitar valores) sem precisar compilar.

## 2. Organização dos arquivos (v1)

- `css/tokens.css`: só variáveis. Se a cor do botão mudar, muda em um lugar.
- `css/base.css`: reset enxuto e regras globais (fonte, foco visível, `.container`, `.section`, `.sr-only`).
- Um arquivo CSS por área da página. Vários `<link>` carregam em paralelo com HTTP/2; usar `@import` dentro do CSS seria pior porque baixa em cadeia.
- `js/main.js` só importa e inicializa módulos. Cada comportamento vive em seu arquivo.

## 3. Nomes de classe (BEM, v1)

`bloco__elemento--modificador`. Exemplo: `.product-card__price--old`.
Evita conflito de estilos e deixa claro, só pelo nome, a que componente o elemento pertence. Na v2 o Tailwind dispensa nomes de classe: o estilo fica no próprio componente, e o "nome" passa a ser o nome do componente (`ProductCard`).

## 4. Como tirei as medidas do Figma

O Figma estava em modo de visualização (sem Dev Mode). Dava para clicar camada por camada e ler o painel de propriedades, mas é lento e não entrega imagens. A alternativa foi a **API REST do Figma**:

- `GET /v1/files/:key` devolve o arquivo inteiro em JSON: cada camada com posição absoluta, tamanho, preenchimentos, bordas, sombras, fonte, peso, tamanho, altura de linha e o texto.
- `GET /v1/files/:key/images` devolve a URL de cada imagem usada como preenchimento.
- `GET /v1/images/:key?ids=...&format=svg` exporta camadas vetoriais (ícones, logos) em SVG.

O script `tools/figma-export.mjs` faz os três passos e salva tudo em `.figma/` (fora do git). O token de acesso vai por variável de ambiente, nunca no código. Depois, um script em Python (`.figma/outline.py`, local) percorre o JSON e gera um resumo texto do frame com `nome (x,y largura×altura) fill=... font=...` por linha. Foi dessa lista que saíram todos os números do CSS.

Exemplos do que o JSON revelou e que a olho nu passaria batido:
- o cabeçalho tem 139px = 15 (cima) + 55 (linha do logo) + 16 (gap) + 36 (menu) + 17 (baixo);
- as pílulas do menu têm padding 8/18, raio 4 e espaço de 8 entre texto e seta;
- a barra de anúncio tem cinco elipses claras (#FEC3A7) sobre o pêssego (#F3A07A), reproduzidas com `radial-gradient`;
- a seção de Revenda é o único submenu desenhado: card 172×192 com quatro botões de 152×40.

## 5. Otimização de imagens

As fontes vieram em 2x (ex.: banner 2566×744, 1,2 MB em PNG). `tools/optimize-images.ps1` usa o `System.Drawing` do Windows (nada para instalar) para:
1. redimensionar para **o dobro da largura de exibição** (telas retina mostram 2 pixels físicos por pixel CSS; menos que isso fica borrado, mais que isso é desperdício);
2. salvar foto como JPEG qualidade 82 e imagens com transparência como PNG.

De 24 MB para ~1,2 MB. Todas as imagens têm `width`/`height` no HTML (evita "pulo" de layout, o CLS do Lighthouse) e `loading="lazy"` fora da primeira dobra. O banner principal tem `fetchpriority="high"` porque é o maior elemento visível (LCP).

## 6. Tokens retirados do Figma

| Token | Valor | Onde aparece |
|---|---|---|
| Fonte | Poppins | Toda a página |
| Preto | `#000000` | Textos principais |
| Gray-2 | `#FAFAFA` | Pílulas do menu, borda da busca |
| Gray-3 | `#F5F5F5` | Fundo da busca, benefícios |
| Gray-8 | `#595959` | "OFERTAS LIMITADAS" e contador |
| Yellow/Normal | `#FFB802` | Botões e destaques |
| Pêssego | `#F3A07A` | Barra de anúncio |
| Cinza do rodapé | `#EEEEEE` | Rodapé e "Nossas causas" |

Ritmo vertical: as seções têm 32px entre si (o Figma repete esse valor do início ao fim). Título de seção: Poppins 600 20px centralizado, 16px acima do conteúdo.

## 7. Acessibilidade

- `skip-link` ("Pular para o conteúdo"): primeiro elemento focável, aparece só com Tab.
- `:focus-visible` em vez de `:focus`: contorno só para teclado, não para clique.
- `.sr-only`: texto que existe para leitor de tela mas não aparece (ex.: "Abrir carrinho, 2 itens").
- `aria-hidden="true"` nos SVGs decorativos; `alt` descritivo nas imagens que carregam mensagem (banners) e `alt=""` nas puramente decorativas ao lado de um título.
- `prefers-reduced-motion`: desliga animações e o autoplay do banner.
- `[hidden] { display: none !important }`: sem isso, uma classe com `display: flex` "vence" o atributo `hidden` e o elemento aparece mesmo escondido. Foi um bug real do mini cart.

## 8. Cabeçalho e menu (header.css + navigation.js)

**Por que `<button>` e não `<a>` nas categorias?**
O elemento abre e fecha um painel, não leva a outra página. Botão já vem com Enter/Espaço e foco por teclado. `aria-expanded` avisa ao leitor de tela se o submenu está aberto e `aria-controls` aponta para o painel.

**Como o submenu abre?**
- CSS: o painel existe sempre no HTML, mas fica com `opacity: 0; visibility: hidden`. A classe `.is-open` no `<li>` o revela com uma transição curta.
- JS: adiciona/remove `.is-open` em três situações: clique no botão, `mouseenter` no item (só no desktop, checado com `matchMedia`) e saída de foco (`focusout`) para fechar quando o Tab passa para o próximo item. `Escape` fecha e devolve o foco ao botão.
- O `::before` do painel cria uma "ponte" invisível de 17px: sem ela o mouse "cai" no vão entre a pílula e o painel e o menu fecha.

**Por que o mega menu ocupa a largura toda?**
`.megamenu` tem `position: absolute; left: 0; right: 0`. Um elemento absoluto se posiciona em relação ao ancestral mais próximo com `position` diferente de `static`. Esse ancestral é o `<nav>` (`position: relative`), e não o `<li>`. Já o dropdown de Revenda precisa ficar embaixo da própria pílula, então só aquele `<li>` recebe `position: relative`.

**Por que `visibility` junto com `opacity`?**
`opacity: 0` sozinho deixa os links invisíveis mas ainda clicáveis e focáveis. `visibility: hidden` tira isso.

**Por que `<p>` e não `<h3>` nos títulos das colunas do menu?**
Títulos de coluna de menu não fazem parte do conteúdo da página. Se fossem `<h3>`, apareceriam no "sumário" que leitores de tela montam a partir dos headings.

**Gaveta no celular**
Abaixo de 1024px o `<nav>` recebe `position: fixed` e `transform: translateX(-100%)`. Abrir é só tirar o translate. `transform` em vez de animar `left` porque roda na GPU e não força relayout. Com a gaveta aberta o `body` recebe `overflow: hidden`.

**`matchMedia` no JS**
`window.matchMedia("(min-width: 1024px)")` responde se a media query está ativa. É a mesma regra do CSS, então JS e CSS nunca discordam sobre o que é "desktop".

## 9. Carrossel (carousel.js)

Um módulo só, com dois modos escolhidos pelo `data-mode`:
- **slide** (banner): os slides ficam lado a lado em uma faixa `flex`, cada um com `flex: 0 0 100%`. Avançar é aplicar `transform: translateX(-N × 100%)` na faixa, com `transition` de 600ms. Quem recorta o que sobra é o `.hero` (`overflow: hidden`), nunca a própria faixa: se o recorte estivesse nela, ele se moveria junto e a imagem sumiria. Foi um bug real.
- **scroll** (vitrines e Instagram): a faixa é um `overflow-x: auto` com `scroll-snap-type: x mandatory`. As setas chamam `track.scrollTo({ left: página × largura })`. No celular o dedo rola a faixa nativamente, sem JS, e um `scroll` listener só atualiza a bolinha ativa.

Por que `scroll-snap`? O navegador faz o "encaixe" no card mais próximo com física nativa, sem eu calcular posições.

Autoplay: só no banner (`data-autoplay="6000"`). Pausa com mouse em cima, com foco dentro (teclado) e quando a aba fica oculta (`visibilitychange`). Desligado se o usuário prefere menos movimento.

Número de páginas no modo scroll: contado por **itens inteiros**, não por largura. `itensPorPágina = floor((larguraDaFaixa + gap) / (larguraDoItem + gap))` e `páginas = ceil(total / itensPorPágina)`. Com 10 cards e 5 por vez, 2 páginas. A primeira versão dividia `scrollWidth / clientWidth` e criava uma terceira página "fantasma" de 1px: a terceira bolinha não tinha para onde rolar e a animação parecia quebrada. Rolar para uma página é rolar até o `offsetLeft` do primeiro item dela, o que também casa com o `scroll-snap`.

## 10. Contador (countdown.js)

- O prazo vem de `data-duration="10d 12h 25m 45s"`, convertido em milissegundos com uma regex. É calculado uma vez e salvo no `localStorage`; nas próximas visitas, continua de onde parou.
- `setInterval` de 1s chama `render()`, que calcula dias/horas/minutos/segundos com divisão e resto (`%`).
- `padStart(2, "0")` garante "05" em vez de "5".
- Cada algarismo é uma "janela" (`.digit`, 44px de altura, `overflow: hidden`). Quando muda, o novo número é adicionado embaixo do antigo e a pilha recebe `translateY(-100%)` com transição: o antigo sai por cima e o novo entra por baixo, como no layout. No `transitionend`, o antigo é removido e a classe sai (sem transição, para o novo não "voltar").
- Detalhe importante: entre adicionar o elemento e ligar a classe, o código lê `digit.offsetWidth`. Isso força o navegador a calcular o estilo do número recém-criado parado na posição inicial; sem isso ele já nasceria deslocado e não animaria.

## 11. Card de produto e vitrines (shelf.js)

- O HTML tem um `<template id="product-card-template">`. O conteúdo de um `<template>` não é renderizado nem carrega imagens; o JS clona (`template.content.cloneNode(true)`) e preenche.
- Por que montar por JS? Três vitrines com os mesmos cards: em HTML estático seriam 30 blocos repetidos. Com dados + template, o card existe uma vez e os dados ficam em `data/products.js`, como viriam de uma API.
- `Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" })` formata R$ do jeito certo (vírgula, espaço fino). "R$ 320" sem centavos quando o valor é inteiro, como no layout.
- O botão COMPRAR fica `transform: translateY(100%)` (escondido abaixo da imagem, com `overflow: hidden` no container) e sobe no hover/`focus-within`. Em telas de toque (`@media (hover: none)`) não existe hover, então fica sempre visível.
- `-webkit-line-clamp: 2` corta o nome em duas linhas com reticências.

**Bug que vale lembrar:** o texto `.sr-only` é `position: absolute`. Dentro do card, seu "ancestral posicionado" era o `.shelf__carousel` (fora da faixa rolável), então esses spans escapavam da faixa e criavam uma barra de rolagem horizontal na página inteira. Solução: `position: relative` no `.product-card`, para o texto invisível ficar contido no card.

## 12. Carrinho (cart.js + minicart.js)

Separação em dois módulos:
- `cart.js` é o **estado**: um array `{ id, quantity }` salvo no `localStorage`. Expõe `addItem`, `setQuantity`, `removeItem`, `getItems`, `getSubtotal`. Não sabe nada de HTML.
- `minicart.js` é a **interface**: escuta o evento `cart:change` e redesenha a lista.

Por que um evento (`document.dispatchEvent(new CustomEvent("cart:change"))`)? O contador do cabeçalho, o mini cart e qualquer coisa futura (ex.: um toast) reagem à mudança sem o `cart.js` precisar conhecer nenhum deles. É o padrão observador, com a API nativa do navegador.

Delegação de eventos: os itens do painel são recriados a cada render, então em vez de registrar um clique por botão, registro **um** listener na lista e descubro o alvo com `event.target.closest("button")`. O mesmo vale para os botões COMPRAR dos cards.

Acessibilidade do painel: `role="dialog"`, `aria-modal="true"`, foco vai para o botão de fechar ao abrir e volta ao elemento que abriu ao fechar, Tab fica preso dentro do painel enquanto aberto, Esc fecha.

## 13. Git

Commits pequenos, no imperativo e em inglês (padrão da maioria dos times e do próprio Git), um por "pedaço" entregue:
`feat:` nova funcionalidade, `style:` só CSS/visual, `fix:` correção, `docs:` README/estudo, `chore:` configuração.
`.gitattributes` com `* text=auto eol=lf` para o repositório guardar sempre LF, mesmo editando no Windows.

## 14. Busca ao vivo (search.js)

- A cada `input`, filtra o catálogo por nome. A comparação é feita sem acento e sem maiúsculas: `text.normalize("NFD").replace(/[̀-ͯ]/g, "")` separa as letras dos acentos e apaga os acentos. Assim "romantico" encontra "Romântico".
- A lista usa `role="listbox"` e cada resultado `role="option"`. O campo tem `aria-controls`, `aria-expanded` e `aria-activedescendant`, que é como um leitor de tela sabe qual opção está "selecionada" enquanto o foco continua no input. Setas sobem e descem, Enter escolhe, Esc fecha.
- Ao escolher, `card.scrollIntoView({ block: "center" })` rola até o produto e a classe `.is-highlighted` desenha um anel amarelo por 2,5s.
- O trecho digitado é envolvido em `<mark>` para destacar o que bateu.

## 15. Painel lateral genérico (drawer.js)

Carrinho e favoritos têm o mesmo comportamento de abrir/fechar. Em vez de duplicar, `createDrawer({ id, toggles, backdrop, closeSelector })` devolve `{ open, close, isOpen }` e cuida de: classe `.is-open`, `aria-expanded` nos botões que abrem, `aria-hidden` no painel, travar a rolagem do `body`, prender o Tab dentro e devolver o foco ao elemento que abriu. O CSS também é um só (`drawer.css`); o que muda é o conteúdo.

## 16. Favoritos (wishlist.js)

- Um `Set` de ids salvo no `localStorage`. `Set` porque não aceita repetido e `has/add/delete` deixam o código direto.
- O mesmo produto aparece em mais de uma vitrine; por isso `render()` percorre **todos** os corações e sincroniza o `aria-pressed` pelo id, em vez de alterar só o botão clicado.
- O balão de contagem no cabeçalho usa `hidden` quando é zero. O painel lista os favoritos com botão COMPRAR, que reaproveita o mesmo `data-add-to-cart` dos cards: o `minicart.js` ouve esse clique em qualquer lugar da página.
- Comprar a partir dos favoritos fecha esse painel antes de abrir o carrinho: `main.js` passa `onBeforeOpen` para o mini cart, porque dois painéis `aria-modal` abertos ao mesmo tempo seria errado.

**Coração preenchido**
O ícone vem de um sprite externo via `<use>`. CSS da página não alcança o interior desse clone, mas **variáveis CSS são herdadas** e atravessam essa barreira. Por isso o `<path>` do coração tem `style="fill: var(--icon-fill, none)"` e o botão favoritado só define `--icon-fill: currentColor`. Sem a variável, teria que duplicar o ícone ou colocá-lo inline.

## 17. Banners em WebP

Os três banners novos vieram em WebP de 1,1 MB a 1,4 MB. O `System.Drawing` do Windows não lê WebP, então a recompressão foi feita no próprio navegador: desenhar a imagem em um `<canvas>` de 2560px e exportar com `canvas.toBlob(cb, "image/webp", 0.78)`. É a mesma técnica que um editor de imagens online usa.

## 18. Conferência pixel a pixel (Perfect Pixel)

Com o print do Figma sobreposto no modo Difference, a página tinha o topo alinhado e ia "descendo" até 160px no rodapé. O método: medir com JS o `getBoundingClientRect().top + scrollY` de cada seção e comparar com o `y` do JSON do Figma. Achados que valem lembrar:

- **Grid com imagens esticando**: `grid-template-rows: 1fr 1fr` com `img { height: 100% }` deixou as linhas crescerem. Travar a proporção com `aspect-ratio: 556 / 681` resolveu e ainda evita pulo de layout antes da imagem carregar.
- **Margens que se fundem (margin collapse)**: a margem de 16px do título e a de 8px do grid abaixo não somam 24, valem 16 (a maior). Para ter 20px de distância, a margem do grid precisou ser 20.
- **`1fr` não é "um quinto"**: `1fr` equivale a `minmax(auto, 1fr)`, e `auto` respeita o conteúdo mínimo. Um e-mail sem espaços alargou a 4ª coluna do rodapé e empurrou as outras. `repeat(5, minmax(0, 1fr))` força colunas iguais.
- **Altura de linha padrão arredonda diferente**: 14px × 1,31 = 18,34px por linha; em blocos de várias linhas sobra 1 a 2px por bloco. Onde o layout é apertado (card, blog, rodapé) fixei `line-height` em pixels.
- **Fonte certa importa na largura**: endereços, telefone, newsletter e "formas de pagamento" usam Inter no Figma. Em Poppins, o texto é mais largo e quebra em uma linha a mais.
- **`max-width: 100%` do reset vale para toda `img`**: a imagem do blog que precisa passar da caixa (recorte do Figma) só funcionou com `max-width: none` nela.
- **Botão COMPRAR no modo responsivo do DevTools**: o emulador de dispositivo responde `(hover: none)`, então a regra "sempre visível no toque" mostrava o botão em todos os cards durante a conferência. Troquei por revelar no `:focus-within`: no celular, o primeiro toque na imagem foca o link e mostra o botão.
- **O print exportado tem borda**: o frame do Figma tem sombra, então a imagem exportada veio maior (1288×5967 em vez de 1280×5959). Medindo os pixels, a margem é de 4px só à esquerda (em cima é 0; o resto fica embaixo e à direita). Na extensão, a origem correta é X = -4 e Y = 0; com Y = -4 tudo parece 4px mais alto no Figma do que na página.

## 19. Últimos ajustes finos

- **Larguras que não são 1168**: no Figma a grade do cronograma tem 1165px (4 × 280 + 3 × 15) e a do consultor 1167px (575 + 20 + 572). Com `1fr` o navegador distribuía 1168 e as imagens ficavam 0,75px mais largas, logo 1px mais altas, e o erro ia se somando. Colunas em pixel resolvem.
- **Preços por produto**: cada item tem `price` e `oldPrice` inteiros; parcela (`price / 12`) e selo de desconto (`1 - price / oldPrice`) são derivados, então nunca desencontram. Na conferência pixel a pixel o conteúdo diferente aparece "dobrado", mas as caixas de texto estão nas coordenadas do Figma.
- **Zoom do produto**: `transform: scale(1.1)` só na imagem, dentro de uma área com `overflow: hidden`, com curva `cubic-bezier(0.4, 0, 0.2, 1)` (acelera e desacelera suave). `transform` não dispara relayout, então a animação fica leve mesmo com 60 cards.
- **Especificidade que engole a exceção**: `.launches .banner-link img` (duas classes) vencia `.launches__main img` (uma classe), e a imagem grande do bloco de lançamentos ficava com a proporção das pequenas, recortada pela metade. A regra da exceção precisa ter pelo menos a mesma especificidade: `.launches .launches__main img`.
- **Ícones do rodapé**: um `svg` dentro de um `li` flex estica até a altura do item (`align-items: stretch` é o padrão) e o desenho fica centralizado nele. No Figma os ícones ficam no topo do texto; `align-items: flex-start` resolve, com exceção do telefone, que o layout centraliza.

## 20. Celular: causas em faixa e rodapé em acordeão

- **Causas**: no celular o grid vira `display: flex` com `overflow-x: auto` e `scroll-snap-type: x proximity`. Os cards têm largura fixa de 180px e `flex: 0 0 180px` (não encolhem). O `padding` lateral de 16px na faixa, junto com `scroll-padding-inline`, faz o primeiro card começar alinhado à margem e ainda assim a rolagem ir até a borda.
- **Acordeão do rodapé**: o título é um `<button aria-expanded aria-controls>` dentro do `<h3>`. O mesmo HTML serve para os dois tamanhos: no desktop o CSS deixa o botão com cara de texto e a lista sempre visível; no celular o botão ganha o ícone e a lista fica com `max-height: 0`. O seletor `.footer-nav__title:has(.footer-nav__toggle[aria-expanded="true"]) + .footer-nav__list` abre a lista irmã quando o botão dentro do título está expandido. `:has()` é o "seletor de pai": sem ele seria preciso o JS trocar uma classe no `<nav>`.
- **Ícone +/−** desenhado com `::before` e `::after` (duas barras); ao abrir, a barra vertical gira para 0° e some. Zero imagens.
- **Ordem no celular**: o selo precisa aparecer entre a marca e o acordeão, mas no HTML ele está dentro do grupo da segunda coluna. `display: contents` no grupo "solta" os filhos para o container pai, e aí `order: -1` no selo resolve sem duplicar HTML.
- **Selo em duas versões**: `<picture>` com `<source media="(max-width: 1023px)">` entrega a imagem larga no celular e a quadrada no desktop. O navegador baixa só a que vai usar. Os atributos `width`/`height` do `<img>` continuam os do desktop, por isso o CSS do celular redefine o tamanho.
- **Barra de rolagem fina**: `::-webkit-scrollbar` (Chrome, Safari, Edge) com 4px e a cor da marca; para Firefox, `scrollbar-width: thin` dentro de `@supports not selector(::-webkit-scrollbar)`. Quando as duas formas existem juntas o Chrome ignora a versão webkit, por isso a condicional.

## 21. Celular: cabeçalho fixo, letreiro e botão redondo

- **`position: sticky; top: 0`** no cabeçalho só abaixo de 1024px. Sticky é "relativo até encostar no topo, depois fixo", e não tira o elemento do fluxo (ao contrário de `fixed`), então nada precisa de margem compensatória.
- **Letreiro**: o conteúdo da barra é duplicado uma vez pelo JS (a cópia é `aria-hidden` e seus links saem do Tab). As duas cópias ficam lado a lado e cada uma anima `translateX(-100%)` em loop; quando a primeira sai, a segunda está exatamente onde a primeira começou. Pausa no hover e para com `prefers-reduced-motion` (regra global).
- **Grid no cabeçalho**: `grid-template-columns: 44px 1fr auto` deixa o logo centralizado na coluna do meio e a busca ocupa as três colunas com `grid-column: 1 / -1`. Com flex, o logo ficaria deslocado porque os grupos da esquerda e da direita têm larguras diferentes.
- **Mesmo botão, duas aparências**: o `Comprar` do card tem texto e ícone no HTML; no desktop o CSS esconde o ícone (barra preta que sobe no hover), no celular esconde o texto (círculo amarelo com a sacola, sempre visível). O JS troca só o rótulo marcado com `data-buy-label`.
- **Faixa 1024 a 1279px**: o layout de desktop tem grades em pixel (4 × 280, 575 + 572, 5 × 218) que estourariam em telas de 1024. Uma media query intermediária reduz a margem para 24px e torna essas grades fluidas.
- **Rolagem lateral fantasma no celular**: os painéis fechados (carrinho e favoritos) ficam fora da tela com `translateX(100%)` e, em telas estreitas, esticavam a largura rolável da página. `overflow-x: clip` no `html` corta esse excesso sem criar um contêiner de rolagem, então o cabeçalho `sticky` continua funcionando (com `overflow: hidden` ele pararia de grudar). Verificado com uma varredura de 320 a 1920px: nenhuma largura rola na horizontal.
- **Grid com posições explícitas**: no cabeçalho do celular, a busca é o terceiro filho e ocupa a linha inteira; sem `grid-area` fixo nos quatro itens, o posicionamento automático jogava os ícones para uma terceira linha.
- **Faixa de lançamentos com alturas diferentes**: um banner é retrato (556×681) e dois são paisagem (597×333). Na faixa, os dois paisagem ficam num grupo com `grid-template-rows: 1fr 1fr` e `align-items: stretch` na faixa, então o grupo tem a altura do retrato e cada imagem preenche a metade com `object-fit: cover`. O mesmo grupo serve ao desktop (coluna da direita do grid).

## 22. Celular de verdade (iPhone): banner e rolagem lateral

- **Arte mobile do banner**: a arte de desktop é 3,4 vezes mais larga que alta; em 375px, inteira ela teria 109px de altura e recortada perdia metade da mensagem. O site oficial resolve com uma arte quase quadrada (630×599) por banner, e as três que vieram do site têm versão mobile pública: usei as originais. O banner do desafio não tem, então montei uma no mesmo formato com `<canvas>` (mensagem em cima, foto embaixo, fundo na cor do painel medida pixel a pixel). O `<picture>` com `<source media="(max-width: 599px)">` entrega essas versões só no celular; o desktop continua com a arte original.
- **A página "andava" para o lado no iPhone**: os painéis de carrinho e favoritos fechados ficavam fora da tela à direita (`translateX(100%)`); o `overflow-x: clip` resolve no Chrome, mas o Safari ainda deixava arrastar até eles. Agora o painel fechado recebe `hidden` (sai do layout) e só volta ao DOM no momento de abrir; a transição de entrada continua porque o JS força um reflow entre tirar o `hidden` e adicionar a classe `is-open`. Ao fechar, espera o `transitionend` e esconde de novo. Como segunda trava, `touch-action: pan-y pinch-zoom` no `html` diz ao navegador que o gesto horizontal não rola a página; as faixas (vitrines, causas, blog, lançamentos) continuam rolando porque o gesto é resolvido no contêiner de rolagem mais próximo.
- **Painel abrindo "cortado" no celular**: a página tinha 690px de largura interna e o painel fixo (`right: 0`, `100vw`) se posicionava em relação a ela. A origem era o texto `.sr-only` ("Leia mais sobre…") dos cards do blog: `.sr-only` é `position: absolute`, e sem um ancestral posicionado ele se ancora na página inteira, escapando da faixa rolável. `position: relative` no card contém o texto. Mesma lição do card de produto, agora no blog e nas causas. O painel também passou a usar `100%` em vez de `100vw`, porque `100vw` inclui a barra de rolagem.
- **Hover que "gruda" no toque**: em telas de toque o `:hover` fica ativo depois do toque até o próximo toque em outro lugar. O botão da sacola herdava o hover preto do desktop; no celular a cor foi fixada em amarelo para todos os estados.
- **Botão de comprar em dois lugares**: no desktop a barra "COMPRAR" sobe de dentro da imagem; no celular o círculo da sacola fica no pé do card, na linha do parcelamento. O mesmo `<button>` serve aos dois: ele é filho do card (não da imagem) e posicionado com `top` no desktop e `bottom` no celular. Como saiu da área de `overflow: hidden` da imagem, o recorte enquanto está escondido passou a ser feito com `clip-path: inset(0 0 100% 0)`, animado junto com o `transform`.

---

# Parte 2 – Migração para React + TypeScript + Tailwind

## 23. Por que migrar, e por que agora

A v1 funcionava e batia com o Figma, mas tinha sinais de que não escalaria bem:

- `index.html` com 834 linhas e cinco arquivos acima de 300 linhas. Para achar o card de produto era preciso procurar em três lugares: o `<template>` no HTML, o `product-card.css` e o `shelf.js`.
- 55 cores escritas fora de `tokens.css` (sombras em `rgb(...)`, cinzas pontuais, hover). Cada uma era um lugar a mais para errar quando a marca mudar.
- Quatro `!important`, todos para vencer disputas de especificidade (`[hidden]` contra `display: flex`, `prefers-reduced-motion` contra cada transição).
- Nenhum teste automatizado: o carrinho e o contador só eram conferidos à mão.

React resolve o primeiro ponto (um card = um arquivo, com HTML, estilo e comportamento juntos), Tailwind com tokens resolve o segundo e o terceiro, e Vitest o quarto. A regra da migração foi **não mudar um pixel**: a nova versão foi comparada com a antiga no mesmo viewport, elemento por elemento, em 1280, 768 e 375px (ver seção 34).

## 24. Onde cada coisa está hoje

| v1 | v2 |
|---|---|
| `index.html` (834 linhas) | `index.html` (18 linhas: `#root`, metadados e o preload do primeiro banner) + `src/App.tsx` com a ordem das seções |
| `css/tokens.css` | bloco `@theme` em `src/styles/index.css` |
| `css/base.css` | `@layer base` e `@utility` no mesmo arquivo |
| `css/header.css` + `js/components/navigation.js` | `components/layout/Header.tsx`, `MainNav.tsx`, `AnnouncementBar.tsx` |
| `js/components/search.js` | `components/layout/SearchBar.tsx` |
| `css/hero.css` + `carousel.js` + `countdown.js` | `components/home/Hero.tsx`, `OfferBar.tsx`, `Perks.tsx` + `hooks/useCarousel.ts`, `useCountdown.ts` |
| `<template>` do card + `product-card.css` + `shelf.js` | `components/home/ProductCard.tsx` e `ProductShelf.tsx` |
| `css/banners.css` | `components/home/Banners.tsx` (três componentes no mesmo arquivo, mesma família) |
| `css/sections.css` | `Blog.tsx`, `Causes.tsx`, `Social.tsx` |
| `css/footer.css` + `newsletter.js` + `footer-accordion.js` | `components/layout/Footer.tsx`, `Newsletter.tsx` |
| `css/drawer.css` + `drawer.js` | `components/ui/Drawer.tsx` |
| `cart.js` + `minicart.js` | `store/cart.ts` (reducer) + `store/CartProvider.tsx` + `components/cart/MiniCart.tsx` |
| `wishlist.js` | `store/WishlistProvider.tsx` + `components/cart/WishlistDrawer.tsx` |
| `js/data/products.js` | `src/data/products.ts` (+ `navigation.ts` e `content.ts`, que antes eram HTML) |
| `js/utils/format.js` | `src/lib/format.ts` |
| `marquee.js` | não existe mais: a duplicação do conteúdo é feita no JSX da `AnnouncementBar` |

## 25. Vite, TypeScript e a estrutura do projeto

- **Vite** é o servidor de desenvolvimento e o empacotador. Em dev, ele serve cada arquivo como módulo ES e troca só o que mudou (HMR). No build, gera `dist/` com os arquivos com hash no nome (`index-Bj4x8KnI.js`), o que permite cache infinito no CDN: mudou o conteúdo, muda o nome.
- `npm run build` roda `tsc -b` antes do `vite build`. O Vite não checa tipos (só remove as anotações); quem checa é o `tsc`. Separar os dois deixa o dev server rápido e o build seguro.
- **TypeScript em modo `strict`**: `null` e `undefined` precisam ser tratados, parâmetros não podem ser `any` implícito. Exemplo prático: `findProduct(id)` devolve `Product | undefined`, então quem chama é obrigado a tratar o caso "não achei".
- **Alias `@/`**: `import { cn } from "@/lib/cn"` em vez de `../../lib/cn`. Precisa ser declarado em dois lugares: `tsconfig.app.json` (`paths`, para o editor e o `tsc`) e `vite.config.ts` (`resolve.alias`, para o bundler).
- Três `tsconfig`: `tsconfig.json` só referencia os outros dois; `tsconfig.app.json` é o código do navegador (`lib: DOM`, `jsx: react-jsx`); `tsconfig.node.json` é o `vite.config.ts`, que roda no Node.
- `public/` é copiado como está para a raiz do site (`/assets/images/...`, `/favicon.svg`). O que passa pelo bundler (CSS, fontes, TS) fica em `src/`.
- Dependências: React e as fontes em `dependencies`; Vite, Tailwind, TypeScript, Vitest e Testing Library em `devDependencies`, porque não vão para o navegador.

## 26. Pensando em componentes

- Um componente é uma função que recebe **props** e devolve JSX. `ProductCard({ product })` renderiza um card; `ProductShelf` chama `products.map((p) => <ProductCard key={p.id} product={p} />)`. Na v1 o mesmo card era um `<template>` clonado por JS.
- **`key`** em listas: o React usa para saber qual item é qual quando a lista muda. Sem key, ele reaproveita elementos pela posição e estados internos (como o coração favoritado) pulariam de um card para outro.
- **Composição em vez de configuração**: `Section` recebe `title` e `children`; `Drawer` recebe `title`, `children` e `footer`. O mesmo `Drawer` vira carrinho ou favoritos só pelo que é passado dentro.
- **Dados fora dos componentes**: `src/data/*.ts` são arrays tipados. Trocar por uma API seria trocar o `import` por um `fetch`, sem mexer nos componentes.
- **Estado local com `useState`** quando só o componente se importa (feedback da newsletter, categoria aberta no menu). **Estado compartilhado com Context** quando vários componentes precisam ler/escrever (carrinho, favoritos).
- Arquivos pequenos de propósito: o maior (`MainNav.tsx`) tem cerca de 200 linhas. `Banners.tsx` junta três componentes porque são da mesma família e nenhum passa de 40 linhas.

## 27. Estado: reducer, Context e persistência

- `cartReducer(lines, action)` é uma **função pura**: recebe o estado atual e uma ação (`{ type: "add", id }`, `{ type: "setQuantity", id, quantity }`…) e devolve o novo estado, sem tocar em DOM nem em `localStorage`. Por isso é testável em quatro linhas e sem React.
- `useReducer(cartReducer, [], () => readJson(STORAGE_KEY, []))`: o terceiro argumento é o inicializador preguiçoso; lê o `localStorage` uma vez só, na montagem. Um `useEffect` escreve de volta a cada mudança.
- O **Context** (`CartContext.Provider value={...}`) entrega `items`, `count`, `subtotal`, `dispatch`, `open`, `close` a quem chamar `useCart()`. O valor é memorizado com `useMemo` para não recriar o objeto (e re-renderizar todo mundo) a cada render do provider.
- `useCart()` lança erro se usado fora do provider. Falha cedo, com mensagem clara, em vez de um `undefined.items` em produção.
- Carrinho e favoritos são **dois contextos** independentes. O botão COMPRAR usa os dois: `wishlist.close()` e depois `cart.open()`. Na v1 isso era um callback `onBeforeOpen` passado pelo `main.js`; aqui o componente simplesmente chama os dois hooks.
- `storage.ts` embrulha `localStorage` em `try/catch`: no modo anônimo do Safari e com cota cheia, `setItem` lança exceção. A página segue funcionando só em memória.

## 28. Hooks: comportamento reaproveitável

- **`useCarousel({ mode, itemCount, autoplayMs })`** devolve `trackRef`, `current`, `pageCount`, `goTo/next/prev` e `rootProps` (handlers de teclado, toque e pausa). O `Hero` usa o modo `slide` (faixa com `translateX`); as vitrines usam o modo `scroll` (faixa rolável com `scroll-snap`). A conta de páginas por **itens inteiros** da v1 (seção 9) virou duas funções puras exportadas, `itemsPerPage` e `pageCountOf`, com testes.
  - Bug que a comparação pegou: no modo `slide` a função de medir devolvia "itens por página = total", então `pageCountOf(4, 4)` dava 1 página e as bolinhas do banner sumiam. No modo slide é sempre 1 item por página.
- **`useCountdown(duration)`**: o prazo é calculado uma vez (`useState(() => getDeadline(...))`) e guardado no `localStorage`; um `setInterval` atualiza o estado a cada segundo e o `useEffect` devolve `clearInterval` como limpeza, para o timer morrer com o componente.
- **`useMediaQuery(query)`** usa `useSyncExternalStore`: o React assina o `matchMedia("change")` e lê `.matches` quando precisa. É o hook certo para "fontes externas" (o navegador), em vez de `useState` + `useEffect`, porque evita um render com valor errado no primeiro quadro. O terceiro argumento (`() => false`) é o valor no servidor/testes, onde não há `window`.
- **Regra dos hooks**: só no topo do componente, nunca dentro de `if` ou `map`. O React identifica cada hook pela ordem de chamada.
- **Limpeza de efeitos**: todo `addEventListener`, `setInterval` e `requestAnimationFrame` dentro de `useEffect` devolve uma função que desfaz. Sem isso, cada re-render empilharia um listener a mais.

## 29. Tailwind CSS 4: tokens primeiro

- Tailwind 4 configura-se no próprio CSS, sem `tailwind.config.js`. O bloco `@theme { ... }` declara variáveis que viram **utilitários e variáveis CSS ao mesmo tempo**: `--color-yellow: #ffb802` gera `bg-yellow`, `text-yellow`, `border-yellow` e `var(--color-yellow)`.
- `--color-*: initial` **apaga a paleta padrão** (blue-500, slate-200…). Só existem as cores do Figma. Se alguém escrever `bg-blue-500`, a classe não é gerada. É assim que "zero cores fora dos tokens" é garantido pela ferramenta, não por disciplina.
- Mesma ideia para breakpoints (`--breakpoint-sm: 600px`, `lg: 1024px`, `xl: 1280px`), durações (`--duration-fast/base/zoom/roll/slide/marquee`) e sombras (`--shadow-card`, `--shadow-drawer`…).
- **Variantes responsivas**: `max-sm:` é "abaixo de 600" (celular), `max-lg:` "abaixo de 1024" (celular e tablet), `lg:max-xl:` "entre 1024 e 1279" (notebooks pequenos, grades fluidas). Mobile-first não fazia sentido aqui porque o layout de referência é o desktop do Figma; as exceções são do celular.
- **Valores arbitrários** entre colchetes (`w-[226px]`, `top-[158px]`, `grid-cols-[repeat(5,218px)]`) para medidas que vêm do Figma e não cabem na escala (a escala de 4px não tem 226). Isso é preferível a inventar um token para um número usado uma vez.
- **Variáveis em classes**: `duration-(--duration-fast)` lê a variável do tema. Com isso, `prefers-reduced-motion` zera as seis variáveis em um só `@media` e toda transição da página para, sem `!important` e sem repetir a regra em cada componente.
- **Altura de linha**: o Tailwind dá a cada `text-*` uma altura de linha própria (`text-sm` = 20px). O Figma usa 131% em quase tudo (14px → 18,34px). Redefini `--text-sm--line-height: 1.31` etc. no `@theme`; onde o layout é apertado, `leading-[18px]` fixa em pixel inteiro (seção 18, mesma lição).
- **`@utility`** para o que não cabe em classe solta: `scroll-strip` (faixa rolável com barra fina, inclusive o `::-webkit-scrollbar`), `scrollbar-none`, `clamp-2/5`.
- **Estados**: `hover:`, `focus-visible:`, `group-hover:` (o card é `group`; a imagem reage ao hover do card inteiro) e atributos `aria-*`/`data-*` substituem as classes `.is-open`/`.is-active` da v1.
- Por que não CSS Modules ou styled-components? Módulos continuariam exigindo nomes e arquivos separados; CSS-in-JS gera estilo em runtime. Tailwind gera CSS estático no build (52 KB, 10 KB comprimido) e deixa o estilo ao lado do HTML que ele afeta.

## 30. O que ficou mais simples no React

- **`[hidden]` e o `!important`**: na v1 o painel fechado existia no DOM e precisava de `[hidden] { display: none !important }`. Agora `Drawer` recebe `hidden={!isOpen}` e o backdrop só é renderizado quando aberto (`{isOpen && <div .../>}`). Não há disputa de especificidade porque não há duas regras.
- **Animação de entrada do painel**: `motion-safe:starting:translate-x-full` usa `@starting-style`, que define o estilo "de onde a transição começa" quando um elemento passa de `display: none` para visível. Na v1 isso exigia forçar um reflow no JS entre tirar o `hidden` e adicionar a classe.
- **Letreiro**: o JSX renderiza o conteúdo duas vezes (`aria-hidden` na cópia) em vez de clonar nós por JS.
- **Coração preenchido**: a variável `--icon-fill` continua sendo a ponte para dentro do `<use>` (seção 16); só mudou quem a define: `style={{ "--icon-fill": favorite ? "currentColor" : "none" }}`.
- **Contador**: cada algarismo é um componente `Digit` com dois estados (`previous` e `rolling`). A troca usa dois `requestAnimationFrame` encadeados: o primeiro deixa o novo número nascer parado embaixo; o segundo liga a classe que desloca a pilha. É a mesma lição do `offsetWidth` da v1 (seção 10), escrita do jeito React.
- **Delegação de eventos** sumiu: cada botão tem seu `onClick`. O React já delega internamente (um listener na raiz), então não há custo em ter um handler por card.
- **`useMediaQuery` no lugar do `matchMedia` solto**: o rodapé em acordeão passa `expanded = isDesktop || open`, então no desktop a lista é sempre visível e no celular depende do clique, com o mesmo JSX.

## 31. Acessibilidade revisada

Pontos do Lighthouse e do leitor de tela que a migração aproveitou para corrigir:

- Link "pular para o conteúdo" e os links do menu apontavam para `#` ou para ids inexistentes; agora apontam para seções reais (`#vitrine-perfumes`, `#lancamentos`, `#rodape`…).
- O campo de busca tinha `aria-expanded`, que não é permitido em `input` simples; com `role="combobox"` passa a ser, e descreve exatamente o que ele é (campo que controla uma lista).
- O link da conta era só um ícone: ganhou `aria-label`.
- Bolinhas do carrossel: o visual continua 12px (8px no celular), mas o botão tem **24px de área de toque** (`size-6` com o ponto centralizado). A faixa das bolinhas mede 12px (`h-3`, `max-sm:h-2`), então os botões "vazam" para cima e para baixo sem mover o layout. Alvos de toque menores que 24px são apontados pelo Lighthouse.
- Contagem no plural: "1 item" e "2 itens".
- Favicon em SVG (antes dava 404 no console).
- O que **não** mudou de propósito: o amarelo `#FFB802` sobre branco tem contraste baixo para texto, e o Lighthouse aponta cada ocorrência. É a cor da marca no Figma; escurecê-la mudaria a identidade. Fica registrado como decisão consciente, com o token `yellow-text` (#D99C00) disponível caso a decisão mude.

## 32. Imagens e fontes

- **Todas as fotos em WebP** (produtos ~5 KB cada; banners de 40 a 120 KB). Antes só os banners novos eram WebP. A conversão foi feita com `<canvas>` + `toBlob("image/webp")`, como na seção 17, e um pequeno servidor local salvou os arquivos na pasta certa.
- A foto do post de dermocosméticos era exibida recortada por CSS (`max-width: none` + deslocamento). Agora o arquivo já vem recortado na região que o Figma mostra (752×340), e a tag `<img>` tem a proporção certa. Resolve o aviso de "proporção incorreta" e economiza bytes.
- **Fontes auto-hospedadas** com `@fontsource/poppins` e `@fontsource/inter`: só os pesos usados e **só o subconjunto latino** (`latin-400.css`, não `400.css`, que traria devanágari e outros alfabetos). O Vite copia os `.woff2` para `dist/assets` com hash. Sem a ida ao Google Fonts, não há requisição que bloqueie a renderização nem dependência de terceiro.
- `fetchPriority="high"` no primeiro banner (é o LCP) e `loading="lazy"` em tudo abaixo da primeira dobra continuam.

## 33. Testes (Vitest + Testing Library)

- **Vitest** usa a mesma configuração do Vite (alias, plugins), roda em jsdom e tem a API do Jest (`describe`, `it`, `expect`). Os testes ficam ao lado do código (`cart.test.ts` perto de `cart.ts`).
- O que é testado e por quê:
  - `cartReducer`: adicionar, somar quantidade, zerar remove a linha, limpar. É a regra de negócio mais sensível.
  - `format.ts`: `formatPrice(355)` → "R$ 355", `formatInstallments` → "12x R$ 29,58 sem juros", `normalize("Romântico")` → "romantico", `parseDuration("10d 12h 25m 45s")`.
  - `itemsPerPage`/`pageCountOf` e `splitTime`: as contas dos hooks, sem precisar renderizar nada.
  - `products.ts`: ids únicos, preço menor que o antigo, desconto entre 0 e 100.
  - `ProductCard`: renderiza nome, preço, parcelas e selo de desconto; clicar em COMPRAR coloca o item no carrinho (o teste embrulha o componente nos providers reais).
  - `Newsletter`: envio vazio mostra o erro, envio válido mostra a confirmação (com `userEvent`, que simula digitação de verdade).
- **Testing Library** incentiva buscar elementos como o usuário faz (`getByRole("button", { name: /comprar/i })`), não por classe ou id. Se o teste passa, o botão é acessível.
- `src/test/setup.ts` liga os matchers do `jest-dom` (`toBeInTheDocument`, `toHaveTextContent`). A opção `css: false` no Vitest evita processar Tailwind nos testes (não testamos estilo, testamos comportamento).

## 34. Como garanti que nada mudou de lugar

- Servi a versão antiga (`git archive HEAD`) e a nova no mesmo origin, cada uma em um `<iframe>` de 1297px (1280 de viewport + barra de rolagem), e um script leu `getBoundingClientRect()` de **todos** os elementos visíveis (seções, títulos, imagens, parágrafos, links, botões), casando-os por tag e texto e comparando posição e tamanho.
- Em 1280px a única diferença acima de 1px foi intencional: os ícones da faixa de benefícios ficaram 2px mais perto das coordenadas do Figma (345, 494, 645, 802) do que na v1.
- Em 375 e 768px apareceram três desvios reais, todos corrigidos: a faixa das bolinhas com 12px em vez de 8px no celular (+4px por vitrine), as setas das vitrines escondidas no celular (a v1 as mostrava) e a altura das bandeiras de pagamento (23 em vez de 24px).
- Uma diferença ficou e é melhoria: no celular o rodapé da v1 tinha o bloco de pagamentos com altura fixa de 34px que transbordava, e o padding inferior de 64px era "engolido". Agora o bloco tem altura automática e o padding aparece.
- Depois do layout, um segundo script exercitou os comportamentos: hover e clique no mega menu, busca com clique no resultado (anel amarelo no card), COMPRAR abrindo o carrinho com contagem no cabeçalho, Esc fechando, coração alternando `aria-pressed`, newsletter com erro e sucesso, gaveta do menu no celular, acordeão do rodapé (abrir um fecha o outro), largura do carrinho (82%), header sticky e `scrollWidth` igual à largura da tela de 320 a 1920px.

## 35. Perguntas prováveis na entrevista

- **"Por que React se a v1 funcionava?"** Para que cada parte da página tenha um dono (um arquivo com HTML, estilo e comportamento), para tipar os dados e para testar. A v1 fica na tag `v1-vanilla` como prova de que sei fazer sem framework.
- **"O que é um hook?"** Função que começa com `use` e permite a um componente usar estado, efeitos e contexto. Hooks próprios (`useCarousel`) juntam vários hooks do React em um comportamento reaproveitável.
- **"Quando usar Context e quando usar props?"** Props para o que é local e desce um ou dois níveis; Context quando muitos componentes distantes precisam do mesmo estado (carrinho). Context não é um gerenciador de estado global para tudo: cada mudança re-renderiza todo consumidor.
- **"Por que `useReducer` e não `useState` no carrinho?"** Porque há várias transições (adicionar, mudar quantidade, remover, limpar) sobre o mesmo array. Um reducer deixa cada transição nomeada e testável.
- **"Tailwind não deixa o HTML sujo?"** As classes ficam no componente, junto do elemento que afetam, e não se repetem porque o componente é reaproveitado. O que mais ajuda a ler é o tema: `bg-yellow` diz mais que `#ffb802`.
- **"Como garante consistência de cores?"** `--color-*: initial` apaga a paleta padrão; só as cores do Figma existem como classe.
- **"O que faria diferente com mais tempo?"** Roteamento para categoria/produto, API real, Playwright no fluxo de compra, `srcset` por densidade.
