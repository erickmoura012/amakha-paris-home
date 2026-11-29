// Catálogo da home. Em um projeto real viria de uma API; aqui é um array estático
// para a página funcionar sem servidor. Preços em reais (número); formatação, parcelas e
// percentual de desconto são calculados no front a partir desses dois valores.

const IMAGE_PATH = "assets/images/produtos";

// Os cinco primeiros reproduzem a primeira página do layout (mesmo nome e preço em todos,
// como está no Figma); o selo "10%" é o do desenho e vem por "badge". Os demais formam
// as páginas seguintes do carrossel, com produtos e preços variados.
const featured = [
  { id: "athena-100", name: "Perfume Feminino Athena 100ml Amakha Paris", price: 255, oldPrice: 320, badge: "10%", image: `${IMAGE_PATH}/athena.png`, flags: ["Cupom com 15%OFF", "Dia do consumidor"] },
  { id: "fortune-100", name: "Perfume Feminino Athena 100ml Amakha Paris", price: 255, oldPrice: 320, badge: "10%", image: `${IMAGE_PATH}/fortune.png` },
  { id: "rb-romantico-100", name: "Perfume Feminino Athena 100ml Amakha Paris", price: 255, oldPrice: 320, badge: "10%", image: `${IMAGE_PATH}/rb-romantico.png` },
  { id: "db-romantico-100", name: "Perfume Feminino Athena 100ml Amakha Paris", price: 255, oldPrice: 320, badge: "10%", image: `${IMAGE_PATH}/db-romantico.png` },
  { id: "chic-woman-100", name: "Perfume Feminino Athena 100ml Amakha Paris", price: 255, oldPrice: 320, badge: "10%", image: `${IMAGE_PATH}/chic-woman.png` },
];

const more = [
  { id: "athena-15", name: "Perfume de Bolso Athena 15ml Amakha Paris", price: 59.9, oldPrice: 74.9, image: `${IMAGE_PATH}/athena.png` },
  { id: "fortune-15", name: "Perfume de Bolso Fortune 15ml Amakha Paris", price: 54.9, oldPrice: 69.9, image: `${IMAGE_PATH}/fortune.png` },
  { id: "rb-romantico-15", name: "Perfume de Bolso RB Romântico 15ml Amakha Paris", price: 62.9, oldPrice: 79.9, image: `${IMAGE_PATH}/rb-romantico.png` },
  { id: "db-romantico-15", name: "Perfume de Bolso DB Romântico 15ml Amakha Paris", price: 57.9, oldPrice: 72.9, image: `${IMAGE_PATH}/db-romantico.png` },
  { id: "chic-woman-15", name: "Perfume de Bolso Chic Woman 15ml Amakha Paris", price: 67.9, oldPrice: 84.9, image: `${IMAGE_PATH}/chic-woman.png` },
  { id: "athena-kit", name: "Kit Presente Athena 100ml + 15ml Amakha Paris", price: 289.9, oldPrice: 394.9, image: `${IMAGE_PATH}/athena.png`, flags: ["Kit presente"] },
  { id: "fortune-kit", name: "Kit Presente Fortune 100ml + 15ml Amakha Paris", price: 269.9, oldPrice: 359.8, image: `${IMAGE_PATH}/fortune.png`, flags: ["Kit presente"] },
  { id: "rb-romantico-kit", name: "Kit Presente RB Romântico 100ml + 15ml Amakha Paris", price: 279.9, oldPrice: 378.9, image: `${IMAGE_PATH}/rb-romantico.png`, flags: ["Kit presente"] },
  { id: "db-romantico-kit", name: "Kit Presente DB Romântico 100ml + 15ml Amakha Paris", price: 259.9, oldPrice: 352.8, image: `${IMAGE_PATH}/db-romantico.png`, flags: ["Kit presente"] },
  { id: "chic-woman-kit", name: "Kit Presente Chic Woman 100ml + 15ml Amakha Paris", price: 299.9, oldPrice: 394.9, image: `${IMAGE_PATH}/chic-woman.png`, flags: ["Kit presente"] },
  { id: "athena-splash", name: "Body Splash Athena 200ml Amakha Paris", price: 79.9, oldPrice: 99.9, image: `${IMAGE_PATH}/athena.png` },
  { id: "fortune-splash", name: "Body Splash Fortune 200ml Amakha Paris", price: 74.9, oldPrice: 94.9, image: `${IMAGE_PATH}/fortune.png` },
  { id: "rb-romantico-splash", name: "Body Splash RB Romântico 200ml Amakha Paris", price: 84.9, oldPrice: 104.9, image: `${IMAGE_PATH}/rb-romantico.png` },
  { id: "db-romantico-splash", name: "Body Splash DB Romântico 200ml Amakha Paris", price: 77.9, oldPrice: 97.9, image: `${IMAGE_PATH}/db-romantico.png` },
  { id: "chic-woman-splash", name: "Body Splash Chic Woman 200ml Amakha Paris", price: 89.9, oldPrice: 109.9, image: `${IMAGE_PATH}/chic-woman.png` },
];

const catalog = [...featured, ...more];

// Texto do selo: o que vier em "badge" ou, se não houver, o desconto calculado a partir dos preços
export function badgeOf({ badge, price, oldPrice }) {
  return badge ?? `${Math.round((1 - price / oldPrice) * 100)}%`;
}

// Cada vitrine mostra o catálogo a partir de um ponto diferente
function rotate(list, offset) {
  return [...list.slice(offset), ...list.slice(0, offset)];
}

// 20 produtos por vitrine = 4 páginas de 5 no desktop, como as 4 bolinhas do layout.
// A primeira página é sempre a do layout; as outras três mudam de ordem em cada vitrine.
export const shelves = {
  preferidos: [...featured, ...more],
  perfumes: [...featured, ...rotate(more, 5)],
  rotina: [...featured, ...rotate(more, 10)],
};

export function findProduct(id) {
  return catalog.find((product) => product.id === id);
}
