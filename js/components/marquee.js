// Letreiro da barra de anúncio (só no celular): duplica o conteúdo uma vez para o
// loop ser contínuo. A animação e a exibição da cópia ficam por conta do CSS.

export function initMarquee() {
  const bar = document.querySelector("[data-marquee]");
  if (!bar) return;

  const inner = bar.querySelector(".announcement__inner");
  const clone = inner.cloneNode(true);
  clone.classList.add("announcement__inner--clone");
  clone.setAttribute("aria-hidden", "true");             // leitor de tela lê o aviso uma vez só
  clone.querySelectorAll("a").forEach((link) => link.setAttribute("tabindex", "-1"));
  bar.append(clone);
}
