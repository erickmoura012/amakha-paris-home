// Painel lateral genérico (usado pelo carrinho e pelos favoritos):
// abre/fecha, trava a rolagem da página, prende o Tab dentro e devolve o foco ao fechar.

const OPEN_CLASS = "is-open";
const FOCUSABLE = "button, a[href], input";

export function createDrawer({ id, toggles, backdrop, closeSelector }) {
  const panel = document.getElementById(id);
  let lastFocused = null;

  const isOpen = () => panel.classList.contains(OPEN_CLASS);

  function open() {
    lastFocused = document.activeElement;
    panel.classList.add(OPEN_CLASS);
    panel.setAttribute("aria-hidden", "false");
    backdrop.hidden = false;
    toggles.forEach((toggle) => toggle.setAttribute("aria-expanded", "true"));
    document.body.style.overflow = "hidden";
    panel.querySelector(closeSelector).focus();
  }

  function close() {
    panel.classList.remove(OPEN_CLASS);
    panel.setAttribute("aria-hidden", "true");
    backdrop.hidden = true;
    toggles.forEach((toggle) => toggle.setAttribute("aria-expanded", "false"));
    document.body.style.overflow = "";
    lastFocused?.focus();
  }

  toggles.forEach((toggle) => toggle.addEventListener("click", () => (isOpen() ? close() : open())));
  backdrop.addEventListener("click", close);
  panel.querySelectorAll(closeSelector).forEach((button) => button.addEventListener("click", close));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) close();
  });

  // Mantém o Tab dentro do painel enquanto ele está aberto
  panel.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    const focusable = [...panel.querySelectorAll(FOCUSABLE)].filter((el) => !el.disabled && el.offsetParent !== null);
    const first = focusable[0];
    const last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  return { open, close, isOpen };
}
