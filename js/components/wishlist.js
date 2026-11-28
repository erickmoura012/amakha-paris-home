// Favoritos: o coração do card alterna aria-pressed, o ícone do cabeçalho mostra
// quantos produtos estão guardados e abre um painel lateral com a lista.
import { findProduct } from "../data/products.js";
import { formatPrice } from "../utils/format.js";
import { createDrawer } from "./drawer.js";

const STORAGE_KEY = "amakha:favoritos";

function load() {
  try {
    return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []);
  } catch {
    return new Set();
  }
}

export function initWishlist() {
  const favorites = load();
  const drawer = createDrawer({
    id: "favoritos",
    toggles: document.querySelectorAll("[data-wishlist-toggle]"),
    backdrop: document.querySelector("[data-wishlist-backdrop]"),
    closeSelector: "[data-wishlist-close]",
  });
  const list = document.querySelector("[data-wishlist-items]");
  const empty = document.querySelector("[data-wishlist-empty]");
  const counters = document.querySelectorAll("[data-wishlist-count]");
  const template = document.getElementById("wishlist-item-template");

  function renderItem(product) {
    const fragment = template.content.cloneNode(true);
    fragment.querySelector(".cart-item").dataset.productId = product.id;
    fragment.querySelector("img").src = product.image;
    fragment.querySelector(".cart-item__name").textContent = product.name;
    fragment.querySelector(".cart-item__price").textContent = formatPrice(product.price);
    fragment.querySelectorAll("[data-product-name]").forEach((el) => { el.textContent = product.name; });
    return fragment;
  }

  function render() {
    const products = [...favorites].map(findProduct).filter(Boolean);
    counters.forEach((counter) => {
      counter.textContent = products.length;
      // o balão do cabeçalho só aparece quando há favoritos
      if (counter.classList.contains("icon-button__count")) counter.hidden = products.length === 0;
    });
    list.replaceChildren(...products.map(renderItem));
    list.hidden = products.length === 0;
    empty.hidden = products.length > 0;

    // Sincroniza todos os corações (o mesmo produto aparece em mais de uma vitrine)
    document.querySelectorAll("[data-product-id] [data-wishlist]").forEach((heart) => {
      const id = heart.closest("[data-product-id]").dataset.productId;
      heart.setAttribute("aria-pressed", String(favorites.has(id)));
    });
  }

  function toggle(id) {
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...favorites]));
    render();
  }

  document.addEventListener("click", (event) => {
    const heart = event.target.closest("[data-wishlist]");
    if (heart) toggle(heart.closest("[data-product-id]").dataset.productId);

    const remove = event.target.closest("[data-wishlist-remove]");
    if (remove) toggle(remove.closest("[data-product-id]").dataset.productId);
  });

  render();
  return drawer;
}
