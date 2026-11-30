import { describe, expect, it } from "vitest";
import { cartReducer, countItems, resolveItems, subtotalOf, type CartLine } from "./cart";

describe("cartReducer", () => {
  it("adiciona um produto novo com quantidade 1", () => {
    expect(cartReducer([], { type: "add", id: "athena-100" })).toEqual([{ id: "athena-100", quantity: 1 }]);
  });

  it("soma a quantidade quando o produto já está no carrinho", () => {
    const lines: CartLine[] = [{ id: "athena-100", quantity: 2 }];
    expect(cartReducer(lines, { type: "add", id: "athena-100" })).toEqual([{ id: "athena-100", quantity: 3 }]);
  });

  it("não altera o array original (função pura)", () => {
    const lines: CartLine[] = [{ id: "athena-100", quantity: 1 }];
    cartReducer(lines, { type: "add", id: "athena-100" });
    expect(lines).toEqual([{ id: "athena-100", quantity: 1 }]);
  });

  it("remove a linha quando a quantidade chega a zero", () => {
    const lines: CartLine[] = [{ id: "athena-100", quantity: 1 }];
    expect(cartReducer(lines, { type: "setQuantity", id: "athena-100", quantity: 0 })).toEqual([]);
  });

  it("remove e limpa", () => {
    const lines: CartLine[] = [{ id: "a", quantity: 1 }, { id: "b", quantity: 2 }];
    expect(cartReducer(lines, { type: "remove", id: "a" })).toEqual([{ id: "b", quantity: 2 }]);
    expect(cartReducer(lines, { type: "clear" })).toEqual([]);
  });
});

describe("totais", () => {
  it("conta itens somando as quantidades", () => {
    expect(countItems([{ id: "a", quantity: 2 }, { id: "b", quantity: 3 }])).toBe(5);
  });

  it("calcula o subtotal com os preços do catálogo e ignora ids desconhecidos", () => {
    const items = resolveItems([{ id: "fortune-100", quantity: 2 }, { id: "nao-existe", quantity: 9 }]);
    expect(items).toHaveLength(1);
    expect(subtotalOf(items)).toBe(300);
  });
});
