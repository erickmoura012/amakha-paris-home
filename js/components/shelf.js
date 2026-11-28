// Vitrines: monta os cards a partir do <template> do HTML e dos dados em data/products.js.
import { discountOf, shelves } from "../data/products.js";
import { formatInstallments, formatPrice } from "../utils/format.js";

const template = document.getElementById("product-card-template");

export function createProductCard(product) {
  const fragment = template.content.cloneNode(true);
  const card = fragment.querySelector(".product-card");
  const image = fragment.querySelector("img");
  const links = fragment.querySelectorAll("a");

  card.dataset.productId = product.id;
  links.forEach((link) => { link.href = `#produto-${product.id}`; });

  image.src = product.image;
  image.alt = product.name;

  fragment.querySelector(".product-card__discount").textContent = `${discountOf(product)}%`;
  fragment.querySelector(".product-card__name a").textContent = product.name;
  fragment.querySelector(".product-card__old-price").append(formatPrice(product.oldPrice));
  fragment.querySelector(".product-card__price").append(formatPrice(product.price));
  fragment.querySelector(".product-card__installments").textContent = formatInstallments(product.price);

  const flags = fragment.querySelector(".product-card__flags");
  (product.flags ?? []).forEach((text, index) => {
    const flag = document.createElement("span");
    flag.className = index === 0 ? "flag" : "flag flag--gold";
    flag.textContent = text;
    flags.append(flag);
  });

  // Nome do produto nos textos só lidos por leitor de tela
  fragment.querySelectorAll("[data-product-name]").forEach((el) => { el.textContent = product.name; });

  return fragment;
}

export function renderShelves() {
  document.querySelectorAll("[data-shelf]").forEach((section) => {
    const list = section.querySelector("[data-products-list]");
    const products = shelves[section.dataset.shelf] ?? [];
    list.append(...products.map(createProductCard));
  });
}
