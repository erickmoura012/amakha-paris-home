// Busca ao vivo no catálogo: lista os produtos que batem com o texto digitado
// (ignorando acentos e maiúsculas). Enter ou clique leva até o card do produto na página.
import { shelves } from "../data/products.js";
import { formatPrice } from "../utils/format.js";

const MIN_CHARS = 2;
const MAX_RESULTS = 6;

// "Romântico" -> "romantico": compara sem acento
const normalize = (text) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

const catalog = shelves.preferidos;

function highlight(name, term) {
  const index = normalize(name).indexOf(normalize(term));
  if (index < 0) return name;
  const end = index + term.length;
  return `${name.slice(0, index)}<mark>${name.slice(index, end)}</mark>${name.slice(end)}`;
}

export function initSearch() {
  const form = document.querySelector("[data-search]");
  if (!form) return;

  const input = form.querySelector("input");
  const results = form.querySelector("[data-search-results]");
  let matches = [];
  let activeIndex = -1;

  function close() {
    results.hidden = true;
    input.setAttribute("aria-expanded", "false");
    activeIndex = -1;
  }

  function render(term) {
    matches = catalog.filter((product) => normalize(product.name).includes(normalize(term))).slice(0, MAX_RESULTS);

    results.innerHTML = matches.length
      ? matches
          .map(
            (product, i) => `
          <button class="search-results__item" type="button" role="option" id="busca-opcao-${i}" aria-selected="false" data-product-id="${product.id}">
            <img src="${product.image}" alt="" width="44" height="44">
            <span class="search-results__name">${highlight(product.name, term)}</span>
            <span class="search-results__price">${formatPrice(product.price)}</span>
          </button>`
          )
          .join("")
      : `<p class="search-results__empty">Nenhum produto encontrado para "${term}".</p>`;

    results.hidden = false;
    input.setAttribute("aria-expanded", "true");
    activeIndex = -1;
  }

  // Rola até o card do produto e destaca por alguns segundos
  function goToProduct(id) {
    const card = document.querySelector(`.product-card[data-product-id="${id}"]`);
    if (!card) return;
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    card.classList.add("is-highlighted");
    setTimeout(() => card.classList.remove("is-highlighted"), 2500);
    close();
    input.blur();
  }

  function setActive(index) {
    const options = [...results.querySelectorAll("[role=option]")];
    if (!options.length) return;
    activeIndex = (index + options.length) % options.length;
    options.forEach((option, i) => option.setAttribute("aria-selected", String(i === activeIndex)));
    input.setAttribute("aria-activedescendant", options[activeIndex].id);
    options[activeIndex].scrollIntoView({ block: "nearest" });
  }

  input.addEventListener("input", () => {
    const term = input.value.trim();
    term.length >= MIN_CHARS ? render(term) : close();
  });

  input.addEventListener("keydown", (event) => {
    if (results.hidden) return;
    if (event.key === "ArrowDown") { event.preventDefault(); setActive(activeIndex + 1); }
    if (event.key === "ArrowUp") { event.preventDefault(); setActive(activeIndex - 1); }
    if (event.key === "Escape") close();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const term = input.value.trim();
    if (term.length < MIN_CHARS) return;
    if (results.hidden) render(term);
    const chosen = matches[activeIndex] ?? matches[0];
    if (chosen) goToProduct(chosen.id);
  });

  results.addEventListener("click", (event) => {
    const option = event.target.closest("[data-product-id]");
    if (option) goToProduct(option.dataset.productId);
  });

  // Clique fora fecha a lista
  document.addEventListener("click", (event) => {
    if (!form.contains(event.target)) close();
  });
}
