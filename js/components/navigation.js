// Navegação: submenus por hover/clique/teclado no desktop e gaveta + acordeão no celular.

const DESKTOP_QUERY = "(min-width: 1024px)";
const OPEN_CLASS = "is-open";

const isDesktop = () => window.matchMedia(DESKTOP_QUERY).matches;

function setItemOpen(item, open) {
  item.classList.toggle(OPEN_CLASS, open);
  item.querySelector("[aria-expanded]").setAttribute("aria-expanded", String(open));
}

export function initNavigation() {
  const nav = document.getElementById("menu-principal");
  const items = [...nav.querySelectorAll("[data-nav-item]")];
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const menuClose = document.querySelector("[data-menu-close]");
  const backdrop = document.querySelector("[data-menu-backdrop]");

  const closeAll = (except = null) => {
    items.forEach((item) => item !== except && setItemOpen(item, false));
  };

  items.forEach((item) => {
    const trigger = item.querySelector("[aria-expanded]");

    // Clique/toque alterna o submenu (vale para desktop e mobile)
    trigger.addEventListener("click", () => {
      const willOpen = !item.classList.contains(OPEN_CLASS);
      closeAll(item);
      setItemOpen(item, willOpen);
    });

    // No desktop o mouse também abre, como em qualquer e-commerce
    item.addEventListener("mouseenter", () => {
      if (!isDesktop()) return;
      closeAll(item);
      setItemOpen(item, true);
    });
    item.addEventListener("mouseleave", () => {
      if (isDesktop()) setItemOpen(item, false);
    });

    // Ao sair do último link com Tab, fecha o submenu
    item.addEventListener("focusout", (event) => {
      if (isDesktop() && !item.contains(event.relatedTarget)) setItemOpen(item, false);
    });
  });

  // Esc fecha tudo e devolve o foco para o item que estava aberto
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const openItem = items.find((item) => item.classList.contains(OPEN_CLASS));
    if (openItem) {
      setItemOpen(openItem, false);
      openItem.querySelector("[aria-expanded]").focus();
    } else if (nav.classList.contains(OPEN_CLASS)) {
      setDrawerOpen(false);
      menuToggle.focus();
    }
  });

  // Clique fora fecha os submenus
  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target)) closeAll();
  });

  // --- Gaveta (mobile) ---
  function setDrawerOpen(open) {
    nav.classList.toggle(OPEN_CLASS, open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.querySelector(".sr-only").textContent = open ? "Fechar menu" : "Abrir menu";
    backdrop.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  }

  menuToggle.addEventListener("click", () => setDrawerOpen(!nav.classList.contains(OPEN_CLASS)));
  backdrop.addEventListener("click", () => setDrawerOpen(false));
  menuClose.addEventListener("click", () => {
    setDrawerOpen(false);
    menuToggle.focus();
  });

  // Se a janela crescer com a gaveta aberta, limpa o estado
  window.matchMedia(DESKTOP_QUERY).addEventListener("change", (event) => {
    if (event.matches) {
      setDrawerOpen(false);
      closeAll();
    }
  });
}
