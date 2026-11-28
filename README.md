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
assets/           -> imagens, ícones e fontes
tools/            -> scripts de apoio (não vão para a página)
docs/             -> anotações de estudo
```

## Decisões

_Em construção._

## O que faria com mais tempo

_Em construção._
