// Acordeão do rodapé (só no celular): os títulos das colunas viram botões que
// mostram e escondem a lista. No desktop o CSS ignora o estado e mostra tudo.

const MOBILE_QUERY = "(max-width: 1023px)";

export function initFooterAccordion() {
  const toggles = [...document.querySelectorAll(".footer-nav__toggle")];
  if (!toggles.length) return;

  toggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      if (!window.matchMedia(MOBILE_QUERY).matches) return;   // no desktop o título não faz nada
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
    });
  });

  // Ao voltar para o desktop, nada fica "fechado" por acidente
  window.matchMedia(MOBILE_QUERY).addEventListener("change", (event) => {
    if (!event.matches) toggles.forEach((toggle) => toggle.setAttribute("aria-expanded", "false"));
  });
}
