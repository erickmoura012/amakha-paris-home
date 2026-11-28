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
