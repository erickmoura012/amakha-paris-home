// Catálogo da home. Em um projeto real viria de uma API; aqui é um array estático
// para a página funcionar sem servidor. Preços inteiros, em reais; parcela e selo
// de desconto são calculados a partir deles.

export interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice: number;
  image: string;
  flags?: string[];
}

export type ShelfKey = "preferidos" | "perfumes" | "rotina";

const IMAGE_PATH = "/assets/images/produtos";

// Os cinco primeiros são a primeira página de cada vitrine (as imagens do layout);
// os demais formam as páginas seguintes do carrossel.
const featured: Product[] = [
  { id: "athena-100", name: "Perfume Feminino Athena 100ml Amakha Paris", price: 355, oldPrice: 420, image: `${IMAGE_PATH}/athena.webp`, flags: ["Cupom com 15%OFF", "Dia do consumidor"] },
  { id: "fortune-100", name: "Perfume Feminino Fortune 100ml Amakha Paris", price: 150, oldPrice: 199, image: `${IMAGE_PATH}/fortune.webp` },
  { id: "rb-romantico-100", name: "Perfume Masculino RB Romântico 100ml Amakha Paris", price: 540, oldPrice: 640, image: `${IMAGE_PATH}/rb-romantico.webp` },
  { id: "db-romantico-100", name: "Perfume Feminino DB Romântico 100ml Amakha Paris", price: 280, oldPrice: 350, image: `${IMAGE_PATH}/db-romantico.webp` },
  { id: "chic-woman-100", name: "Perfume Feminino Chic Woman 100ml Amakha Paris", price: 420, oldPrice: 499, image: `${IMAGE_PATH}/chic-woman.webp` },
];

const more: Product[] = [
  { id: "athena-15", name: "Perfume de Bolso Athena 15ml Amakha Paris", price: 60, oldPrice: 75, image: `${IMAGE_PATH}/athena.webp` },
  { id: "fortune-15", name: "Perfume de Bolso Fortune 15ml Amakha Paris", price: 55, oldPrice: 70, image: `${IMAGE_PATH}/fortune.webp` },
  { id: "rb-romantico-15", name: "Perfume de Bolso RB Romântico 15ml Amakha Paris", price: 65, oldPrice: 80, image: `${IMAGE_PATH}/rb-romantico.webp` },
  { id: "db-romantico-15", name: "Perfume de Bolso DB Romântico 15ml Amakha Paris", price: 58, oldPrice: 73, image: `${IMAGE_PATH}/db-romantico.webp` },
  { id: "chic-woman-15", name: "Perfume de Bolso Chic Woman 15ml Amakha Paris", price: 68, oldPrice: 85, image: `${IMAGE_PATH}/chic-woman.webp` },
  { id: "athena-kit", name: "Kit Presente Athena 100ml + 15ml Amakha Paris", price: 390, oldPrice: 495, image: `${IMAGE_PATH}/athena.webp`, flags: ["Kit presente"] },
  { id: "fortune-kit", name: "Kit Presente Fortune 100ml + 15ml Amakha Paris", price: 190, oldPrice: 269, image: `${IMAGE_PATH}/fortune.webp`, flags: ["Kit presente"] },
  { id: "rb-romantico-kit", name: "Kit Presente RB Romântico 100ml + 15ml Amakha Paris", price: 580, oldPrice: 720, image: `${IMAGE_PATH}/rb-romantico.webp`, flags: ["Kit presente"] },
  { id: "db-romantico-kit", name: "Kit Presente DB Romântico 100ml + 15ml Amakha Paris", price: 320, oldPrice: 423, image: `${IMAGE_PATH}/db-romantico.webp`, flags: ["Kit presente"] },
  { id: "chic-woman-kit", name: "Kit Presente Chic Woman 100ml + 15ml Amakha Paris", price: 470, oldPrice: 584, image: `${IMAGE_PATH}/chic-woman.webp`, flags: ["Kit presente"] },
  { id: "athena-splash", name: "Body Splash Athena 200ml Amakha Paris", price: 80, oldPrice: 100, image: `${IMAGE_PATH}/athena.webp` },
  { id: "fortune-splash", name: "Body Splash Fortune 200ml Amakha Paris", price: 75, oldPrice: 95, image: `${IMAGE_PATH}/fortune.webp` },
  { id: "rb-romantico-splash", name: "Body Splash RB Romântico 200ml Amakha Paris", price: 85, oldPrice: 105, image: `${IMAGE_PATH}/rb-romantico.webp` },
  { id: "db-romantico-splash", name: "Body Splash DB Romântico 200ml Amakha Paris", price: 78, oldPrice: 98, image: `${IMAGE_PATH}/db-romantico.webp` },
  { id: "chic-woman-splash", name: "Body Splash Chic Woman 200ml Amakha Paris", price: 90, oldPrice: 110, image: `${IMAGE_PATH}/chic-woman.webp` },
];

export const catalog: Product[] = [...featured, ...more];

/** Gira a lista: cada vitrine mostra as páginas seguintes em ordem diferente. */
export function rotate<T>(list: T[], offset: number): T[] {
  const start = offset % list.length;
  return [...list.slice(start), ...list.slice(0, start)];
}

// 20 produtos por vitrine = 4 páginas de 5 no desktop, como as 4 bolinhas do layout.
export const shelves: Record<ShelfKey, Product[]> = {
  preferidos: [...featured, ...more],
  perfumes: [...featured, ...rotate(more, 5)],
  rotina: [...featured, ...rotate(more, 10)],
};

export function findProduct(id: string): Product | undefined {
  return catalog.find((product) => product.id === id);
}

/** Percentual de desconto calculado a partir dos preços, para o selo nunca "mentir". */
export function discountOf({ price, oldPrice }: Pick<Product, "price" | "oldPrice">): number {
  return Math.round((1 - price / oldPrice) * 100);
}
