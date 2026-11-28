// Catálogo da home. Em um projeto real viria de uma API; aqui é um array estático
// para a página funcionar sem servidor. Preços em reais (número); formatação, parcelas e
// percentual de desconto são calculados no front a partir desses dois valores.

const IMAGE_PATH = "assets/images/produtos";

const catalog = [
  { id: "athena-100", name: "Perfume Feminino Athena 100ml Amakha Paris", price: 255, oldPrice: 320, image: `${IMAGE_PATH}/athena.png`, flags: ["Cupom com 15%OFF", "Dia do consumidor"] },
  { id: "fortune-100", name: "Perfume Feminino Fortune 100ml Amakha Paris", price: 239.9, oldPrice: 289.9, image: `${IMAGE_PATH}/fortune.png` },
  { id: "rb-romantico-100", name: "Perfume Masculino RB Romântico 100ml Amakha Paris", price: 249.9, oldPrice: 299, image: `${IMAGE_PATH}/rb-romantico.png` },
  { id: "db-romantico-100", name: "Perfume Feminino DB Romântico 100ml Amakha Paris", price: 229.9, oldPrice: 279.9, image: `${IMAGE_PATH}/db-romantico.png` },
  { id: "chic-woman-100", name: "Perfume Feminino Chic Woman 100ml Amakha Paris", price: 264.9, oldPrice: 310, image: `${IMAGE_PATH}/chic-woman.png` },
  { id: "athena-15", name: "Perfume de Bolso Athena 15ml Amakha Paris", price: 59.9, oldPrice: 74.9, image: `${IMAGE_PATH}/athena.png` },
  { id: "fortune-15", name: "Perfume de Bolso Fortune 15ml Amakha Paris", price: 54.9, oldPrice: 69.9, image: `${IMAGE_PATH}/fortune.png` },
  { id: "rb-romantico-15", name: "Perfume de Bolso RB Romântico 15ml Amakha Paris", price: 62.9, oldPrice: 79.9, image: `${IMAGE_PATH}/rb-romantico.png` },
  { id: "db-romantico-15", name: "Perfume de Bolso DB Romântico 15ml Amakha Paris", price: 57.9, oldPrice: 72.9, image: `${IMAGE_PATH}/db-romantico.png` },
  { id: "chic-woman-15", name: "Perfume de Bolso Chic Woman 15ml Amakha Paris", price: 67.9, oldPrice: 84.9, image: `${IMAGE_PATH}/chic-woman.png` },
];

// Percentual de desconto calculado a partir dos preços, para o selo nunca "mentir"
export function discountOf({ price, oldPrice }) {
  return Math.round((1 - price / oldPrice) * 100);
}

// Cada vitrine mostra o catálogo a partir de um ponto diferente
function rotate(list, offset) {
  return [...list.slice(offset), ...list.slice(0, offset)];
}

export const shelves = {
  preferidos: catalog,
  perfumes: rotate(catalog, 3),
  rotina: rotate(catalog, 6),
};

export function findProduct(id) {
  return catalog.find((product) => product.id === id);
}
