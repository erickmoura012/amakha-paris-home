# Caderno de estudo – Teste Wicomm

Anotações para entender (e conseguir explicar) cada decisão do projeto.

## 1. Por que HTML + CSS puro + JavaScript puro?

- O teste aceita qualquer combinação e diz que "uma página bem feita em JavaScript puro vale tanto quanto uma em React".
- É uma página só, sem estado complexo compartilhado entre muitas telas. React traria build, dependências e bundle para resolver um problema que não existe aqui.
- Sem build significa: zero configuração, deploy direto em qualquer host estático e o avaliador abre o código e vê exatamente o que roda no navegador.
- CSS puro com **variáveis** (`:root { --color-yellow: ... }`) dá o principal benefício do Sass (reaproveitar valores) sem precisar compilar.

## 2. Organização dos arquivos

- `css/tokens.css`: só variáveis. Se a cor do botão mudar, muda em um lugar.
- `css/base.css`: reset enxuto e regras globais (fonte, foco visível, `.container`, `.sr-only`).
- Um arquivo CSS por área da página (`header.css`, `product-card.css`, ...). Vários `<link>` carregam em paralelo com HTTP/2; usar `@import` dentro do CSS seria pior porque baixa em cadeia.
- `js/main.js` só importa e inicializa módulos. Cada comportamento (menu, carrossel, carrinho, contador) vive em seu arquivo.

## 3. Nomes de classe (BEM)

`bloco__elemento--modificador`. Exemplo: `.product-card__price--old`.
Evita conflito de estilos e deixa claro, só pelo nome, a que componente o elemento pertence.

## 4. Tokens retirados do Figma

| Token | Valor | Onde aparece |
|---|---|---|
| Fonte | Poppins | Toda a página |
| Preto | `#000000` | Textos principais |
| Gray-2 | `#FAFAFA` | Borda do campo de busca |
| Gray-3 | `#F5F5F5` | Fundo do campo de busca |
| Gray-8 | `#595959` | Títulos como "OFERTAS LIMITADAS" |
| Yellow/Normal | `#FFB802` | Botão de busca, "Minha conta", "Promoções" |
| Pêssego | `#F3A07A` | Barra de anúncio |

Medidas do cabeçalho: barra de anúncio 47px de altura, cabeçalho 139px, campo de busca 703×52px com raio 5px, itens do menu Poppins 500 14px.

## 5. Acessibilidade

- `skip-link` ("Pular para o conteúdo"): primeiro elemento focável, aparece só com Tab. Ajuda quem navega por teclado a não passar por todo o menu.
- `:focus-visible` em vez de `:focus`: mostra o contorno só para teclado, não para clique do mouse.
- `.sr-only`: texto que existe para leitor de tela mas não aparece (ex.: nome de um botão que só tem ícone).
- `prefers-reduced-motion`: desliga animações para quem configurou isso no sistema.

## 6. Git

Commits pequenos, no imperativo e em português, um por "pedaço" entregue:
`feat:` nova funcionalidade, `style:` só CSS/visual, `fix:` correção, `docs:` README/estudo, `chore:` configuração.

## 7. Cabeçalho e menu (header.css + navigation.js)

**Por que `<button>` e não `<a>` nas categorias?**
O elemento abre e fecha um painel, não leva a outra página. Botão já vem com Enter/Espaço e foco por teclado. `aria-expanded` avisa ao leitor de tela se o submenu está aberto e `aria-controls` aponta para o painel.

**Como o submenu abre?**
- CSS: o painel existe sempre no HTML, mas fica com `opacity: 0; visibility: hidden`. A classe `.is-open` no `<li>` o revela com uma transição curta.
- JS (`navigation.js`): adiciona/remove `.is-open` em três situações: clique no botão, `mouseenter` no item (só no desktop, checado com `matchMedia`) e saída de foco (`focusout`) para fechar quando o Tab passa para o próximo item. `Escape` fecha e devolve o foco ao botão.
- O `::before` do `.submenu` cria uma "ponte" invisível de 8px: sem ela o mouse "cai" no vão entre a pílula e o painel e o menu fecha.

**Por que o mega menu ocupa a largura toda?**
O painel `.megamenu` tem `position: absolute; left: 0; right: 0`. Um elemento absoluto se posiciona em relação ao ancestral mais próximo que tenha `position` diferente de `static`. Esse ancestral é o `<nav class="main-nav">` (que recebeu `position: relative`), e não o `<li>`. Por isso o `<li>` NÃO pode ter `position: relative`, senão o painel ficaria estreito, preso à largura da pílula. Foi exatamente o bug que apareceu na primeira versão.

**Por que `<p>` e não `<h3>` nos títulos das colunas?**
Títulos de coluna de menu não fazem parte do conteúdo da página. Se fossem `<h3>`, apareceriam no "sumário" que leitores de tela montam a partir dos headings, antes mesmo do `<h1>`. Um `<p>` estilizado resolve o visual sem poluir a estrutura.

**Por que `visibility` junto com `opacity`?**
`opacity: 0` sozinho deixa os links invisíveis mas ainda clicáveis e focáveis. `visibility: hidden` tira isso.

**Gaveta no celular**
Abaixo de 1024px o `<nav>` recebe `position: fixed` e `transform: translateX(-100%)`. Abrir é só tirar o translate. Usei `transform` em vez de animar `left` porque transform roda na GPU e não força relayout. Enquanto a gaveta está aberta o `body` recebe `overflow: hidden` para a página de trás não rolar.

**`matchMedia` no JS**
Em vez de ler `window.innerWidth` a cada evento, `window.matchMedia("(min-width: 1024px)")` responde se a media query está ativa. É a mesma regra do CSS, então JS e CSS nunca discordam sobre o que é "desktop".

**Sprite SVG**
Todos os ícones ficam em `assets/icons/sprite.svg` como `<symbol id="icon-x">`. No HTML: `<svg><use href="assets/icons/sprite.svg#icon-x"></use></svg>`. Com `stroke="currentColor"` o ícone herda a cor do texto, então o hover muda tudo junto.

**`aria-hidden="true"` nos ícones + `.sr-only`**
Um ícone sozinho não diz nada ao leitor de tela. Escondo o SVG e coloco um texto invisível ("Buscar", "Favoritos", "Abrir carrinho, 0 itens") que só o leitor lê.
