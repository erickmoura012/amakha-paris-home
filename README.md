# Amakha Paris – Home (Teste Prático Wicomm)

Reprodução da home da Amakha Paris a partir do layout do Figma, usando apenas HTML, CSS e JavaScript.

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

- **HTML5 semântico**
- **CSS puro** com variáveis (design tokens) e metodologia BEM nos nomes de classe
- **JavaScript puro (ES Modules)**, sem bibliotecas

## Estrutura

```
index.html
css/
  tokens.css      -> variáveis de cor, fonte, espaçamento
  base.css        -> reset e estilos globais
  header.css      -> cabeçalho e navegação
js/
  main.js         -> ponto de entrada
  components/     -> um módulo por comportamento (navigation.js, ...)
assets/           -> imagens, ícones e fontes
tools/            -> scripts de apoio (não vão para a página)
docs/             -> anotações de estudo
```

## Decisões

- **Mega menu**: o Figma não mostra o menu aberto, então segui o site real da Amakha Paris: um painel de largura total com colunas de links (ex.: Perfumaria, Corpo e banho, Tamanho, Família olfativa) e um banner à direita. Abre com hover, clique e teclado. O gatilho é um `<button aria-expanded>` em vez de link, porque aqui não há páginas de categoria e o botão é a forma acessível de "abrir/fechar" algo.
- **Conteúdo dos submenus**: copiado da navegação real do site para o menu não ficar com links falsos.
- **Celular e tablet (abaixo de 1024px)**: logo e ícones ficam na primeira linha, a busca ocupa a linha inteira e o menu vira uma gaveta lateral com acordeão. O botão "Minha conta" some nessa faixa (como no site real, o acesso fica dentro do menu).
- **Ícones**: um único sprite SVG (`assets/icons/sprite.svg`) referenciado por `<use>`. Um arquivo só, cacheado, e a cor segue o texto via `currentColor`.
- **Fonte**: Poppins pelo Google Fonts com `preconnect`, só nos pesos usados no layout.

## O que faria com mais tempo

_Em construção._
