// Favoritos: o coração do card alterna aria-pressed e guarda a lista no localStorage.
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

  // Marca os corações dos produtos já favoritados em visitas anteriores
  document.querySelectorAll("[data-product-id]").forEach((card) => {
    if (favorites.has(card.dataset.productId)) {
      card.querySelector("[data-wishlist]").setAttribute("aria-pressed", "true");
    }
  });

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-wishlist]");
    if (!button) return;

    const id = button.closest("[data-product-id]").dataset.productId;
    const isFavorite = !favorites.has(id);

    if (isFavorite) favorites.add(id);
    else favorites.delete(id);

    // O mesmo produto pode aparecer em mais de uma vitrine: atualiza todos os corações dele
    document.querySelectorAll(`[data-product-id="${id}"] [data-wishlist]`).forEach((heart) => {
      heart.setAttribute("aria-pressed", String(isFavorite));
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...favorites]));
  });
}
