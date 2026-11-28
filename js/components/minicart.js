// Mini cart (carrinho lateral): abre pelo ícone do cabeçalho ou ao adicionar um produto,
// lista os itens com controle de quantidade e mostra o subtotal e o progresso do frete grátis.
import { addItem, getCount, getItems, getSubtotal, removeItem, setQuantity } from "./cart.js";
import { formatPrice } from "../utils/format.js";

const FREE_SHIPPING_FROM = 199.9;
const OPEN_CLASS = "is-open";

export function initMinicart() {
  const drawer = document.getElementById("minicart");
  const backdrop = document.querySelector("[data-cart-backdrop]");
  const list = drawer.querySelector("[data-cart-items]");
  const empty = drawer.querySelector("[data-cart-empty]");
  const footer = drawer.querySelector("[data-cart-footer]");
  const subtotal = drawer.querySelector("[data-cart-subtotal]");
  const shippingText = drawer.querySelector("[data-cart-shipping]");
  const shippingBar = drawer.querySelector("[data-cart-shipping-bar]");
  const toggles = document.querySelectorAll("[data-cart-toggle]");
  const counters = document.querySelectorAll("[data-cart-count]");
  const itemTemplate = document.getElementById("cart-item-template");
  let lastFocused = null;

  // --- Abrir / fechar ---
  function open() {
    lastFocused = document.activeElement;
    drawer.classList.add(OPEN_CLASS);
    drawer.setAttribute("aria-hidden", "false");
    backdrop.hidden = false;
    toggles.forEach((toggle) => toggle.setAttribute("aria-expanded", "true"));
    document.body.style.overflow = "hidden";
    drawer.querySelector("[data-cart-close]").focus();
  }

  function close() {
    drawer.classList.remove(OPEN_CLASS);
    drawer.setAttribute("aria-hidden", "true");
    backdrop.hidden = true;
    toggles.forEach((toggle) => toggle.setAttribute("aria-expanded", "false"));
    document.body.style.overflow = "";
    lastFocused?.focus();
  }

  toggles.forEach((toggle) => toggle.addEventListener("click", () => (drawer.classList.contains(OPEN_CLASS) ? close() : open())));
  backdrop.addEventListener("click", close);
  drawer.querySelectorAll("[data-cart-close]").forEach((button) => button.addEventListener("click", close));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer.classList.contains(OPEN_CLASS)) close();
  });

  // Mantém o Tab dentro do painel enquanto ele está aberto
  drawer.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    const focusable = [...drawer.querySelectorAll("button, a[href], input")].filter((el) => !el.disabled && el.offsetParent !== null);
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

  // --- Renderização ---
  function renderItem({ product, quantity }) {
    const fragment = itemTemplate.content.cloneNode(true);
    const root = fragment.querySelector(".cart-item");
    root.dataset.productId = product.id;

    const image = fragment.querySelector("img");
    image.src = product.image;
    image.alt = "";

    fragment.querySelector(".cart-item__name").textContent = product.name;
    fragment.querySelector(".cart-item__price").textContent = formatPrice(product.price * quantity);
    fragment.querySelector("[data-cart-quantity]").textContent = quantity;
    fragment.querySelectorAll("[data-product-name]").forEach((el) => { el.textContent = product.name; });
    return fragment;
  }

  function render() {
    const items = getItems();
    const count = getCount();
    const total = getSubtotal();

    counters.forEach((counter) => { counter.textContent = count; });
    list.replaceChildren(...items.map(renderItem));

    const hasItems = items.length > 0;
    empty.hidden = hasItems;
    footer.hidden = !hasItems;
    list.hidden = !hasItems;

    subtotal.textContent = formatPrice(total);
    const missing = Math.max(0, FREE_SHIPPING_FROM - total);
    shippingBar.style.width = `${Math.min(100, (total / FREE_SHIPPING_FROM) * 100)}%`;
    shippingText.textContent = missing > 0
      ? `Faltam ${formatPrice(missing)} para ganhar frete grátis`
      : "Você ganhou frete grátis!";
  }

  // --- Ações dentro do painel (delegação: os itens são recriados a cada render) ---
  list.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const id = button.closest(".cart-item").dataset.productId;
    const current = getItems().find((item) => item.id === id)?.quantity ?? 0;

    if (button.matches("[data-cart-increase]")) setQuantity(id, current + 1);
    if (button.matches("[data-cart-decrease]")) setQuantity(id, current - 1);
    if (button.matches("[data-cart-remove]")) removeItem(id);
  });

  // --- Botão COMPRAR dos cards ---
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add-to-cart]");
    if (!button) return;

    addItem(button.closest("[data-product-id]").dataset.productId);

    // feedback rápido no próprio botão antes de abrir o painel
    const label = button.firstChild;
    const original = label.textContent;
    button.classList.add("is-added");
    label.textContent = "Adicionado ✓";
    setTimeout(() => {
      button.classList.remove("is-added");
      label.textContent = original;
    }, 1500);

    open();
  });

  document.addEventListener("cart:change", render);
  render();
}
