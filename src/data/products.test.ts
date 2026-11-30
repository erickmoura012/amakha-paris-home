import { describe, expect, it } from "vitest";
import { catalog, discountOf, findProduct, rotate, shelves } from "./products";

describe("catálogo", () => {
  it("tem 20 produtos com ids únicos", () => {
    expect(catalog).toHaveLength(20);
    expect(new Set(catalog.map((p) => p.id)).size).toBe(20);
  });

  it("cada vitrine tem 20 produtos e começa pela mesma primeira página", () => {
    for (const list of Object.values(shelves)) {
      expect(list).toHaveLength(20);
      expect(list.slice(0, 5).map((p) => p.id)).toEqual(catalog.slice(0, 5).map((p) => p.id));
    }
  });

  it("rotate gira a lista sem perder itens", () => {
    expect(rotate([1, 2, 3, 4], 1)).toEqual([2, 3, 4, 1]);
    expect(rotate([1, 2, 3], 3)).toEqual([1, 2, 3]);
  });

  it("calcula o percentual de desconto a partir dos preços", () => {
    expect(discountOf({ price: 150, oldPrice: 199 })).toBe(25);
    expect(discountOf({ price: 355, oldPrice: 420 })).toBe(15);
  });

  it("encontra produto por id", () => {
    expect(findProduct("athena-100")?.name).toMatch(/Athena/);
    expect(findProduct("nao-existe")).toBeUndefined();
  });
});
