// Mini cart (carrinho lateral): abre pelo ícone do cabeçalho ou ao adicionar um produto,
// lista os itens com controle de quantidade e mostra o subtotal e o progresso do frete grátis.
import { addItem, getCount, getItems, getSubtotal, removeItem, setQuantity } from "./cart.js";
import { createDrawer } from "./drawer.js";
import { formatPrice } from "../utils/format.js";

// A barra de progresso cresce com o subtotal até este valor
const FREE_SHIPPING_FROM = 599;

export function initMinicart({ onBeforeOpen } = {}) {
  const drawer = createDrawer({
    id: "minicart",
    toggles: document.querySelectorAll("[data-cart-toggle]"),
    backdrop: document.querySelector("[data-cart-backdrop]"),
    closeSelector: "[data-cart-close]",
  });
  const panel = document.getElementById("minicart");
  const list = panel.querySelector("[data-cart-items]");
  const empty = panel.querySelector("[data-cart-empty]");
  const footer = panel.querySelector("[data-cart-footer]");
  const subtotal = panel.querySelector("[data-cart-subtotal]");
  const shippingText = panel.querySelector("[data-cart-shipping]");
  const shippingBar = panel.querySelector("[data-cart-shipping-bar]");
  const counters = document.querySelectorAll("[data-cart-count]");
  const itemTemplate = document.getElementById("cart-item-template");

  // --- Renderização ---
  function renderItem({ product, quantity }) {
    const fragment = itemTemplate.content.cloneNode(true);
    fragment.querySelector(".cart-item").dataset.productId = product.id;
    fragment.querySelector("img").src = product.image;
    fragment.querySelector(".cart-item__name").textContent = product.name;
    fragment.querySelector(".cart-item__price").textContent = formatPrice(product.price * quantity);
    fragment.querySelector("[data-cart-quantity]").textContent = quantity;
    fragment.querySelectorAll("[data-product-name]").forEach((el) => { el.textContent = product.name; });
    return fragment;
  }

  function render() {
    const items = getItems();
    const total = getSubtotal();

    counters.forEach((counter) => { counter.textContent = getCount(); });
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

  // --- Botão COMPRAR (cards das vitrines e lista de favoritos) ---
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add-to-cart]");
    if (!button) return;

    addItem(button.closest("[data-product-id]").dataset.productId);

    // feedback rápido no próprio botão antes de abrir o painel
    const label = button.querySelector("[data-buy-label]");
    const original = label.textContent;
    button.classList.add("is-added");
    label.textContent = "Adicionado ✓";
    setTimeout(() => {
      button.classList.remove("is-added");
      label.textContent = original;
    }, 1500);

    onBeforeOpen?.();
    drawer.open();
  });

  document.addEventListener("cart:change", render);
  render();
  return drawer;
}
