// Estado do carrinho. Guarda só {id, quantidade}; os dados do produto vêm do catálogo.
// Persiste no localStorage e avisa a página com o evento "cart:change" a cada mudança,
// para o contador do cabeçalho e o mini cart se atualizarem sem conhecer um ao outro.
import { findProduct } from "../data/products.js";

const STORAGE_KEY = "amakha:carrinho";

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

let items = load();

function commit(lastAddedId = null) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  document.dispatchEvent(new CustomEvent("cart:change", { detail: { items: getItems(), lastAddedId } }));
}

export function getItems() {
  return items
    .map((item) => ({ ...item, product: findProduct(item.id) }))
    .filter((item) => item.product);
}

export function getCount() {
  return items.reduce((total, item) => total + item.quantity, 0);
}

export function getSubtotal() {
  return getItems().reduce((total, item) => total + item.product.price * item.quantity, 0);
}

export function addItem(id, quantity = 1) {
  const existing = items.find((item) => item.id === id);
  if (existing) existing.quantity += quantity;
  else items.push({ id, quantity });
  commit(id);
}

export function setQuantity(id, quantity) {
  if (quantity <= 0) return removeItem(id);
  const item = items.find((entry) => entry.id === id);
  if (item) item.quantity = quantity;
  commit();
}

export function removeItem(id) {
  items = items.filter((item) => item.id !== id);
  commit();
}

export function clearCart() {
  items = [];
  commit();
}
