// Estado do carrinho como função pura: fácil de testar e sem depender do React.
import { findProduct, type Product } from "@/data/products";

export interface CartLine {
  id: string;
  quantity: number;
}

export type CartAction =
  | { type: "add"; id: string; quantity?: number }
  | { type: "setQuantity"; id: string; quantity: number }
  | { type: "remove"; id: string }
  | { type: "clear" };

export function cartReducer(lines: CartLine[], action: CartAction): CartLine[] {
  switch (action.type) {
    case "add": {
      const quantity = action.quantity ?? 1;
      const existing = lines.find((line) => line.id === action.id);
      return existing
        ? lines.map((line) => (line.id === action.id ? { ...line, quantity: line.quantity + quantity } : line))
        : [...lines, { id: action.id, quantity }];
    }
    case "setQuantity":
      if (action.quantity <= 0) return lines.filter((line) => line.id !== action.id);
      return lines.map((line) => (line.id === action.id ? { ...line, quantity: action.quantity } : line));
    case "remove":
      return lines.filter((line) => line.id !== action.id);
    case "clear":
      return [];
  }
}

export interface CartItem extends CartLine {
  product: Product;
}

/** Junta cada linha ao produto do catálogo (linhas de produtos inexistentes são ignoradas). */
export function resolveItems(lines: CartLine[]): CartItem[] {
  return lines.flatMap((line) => {
    const product = findProduct(line.id);
    return product ? [{ ...line, product }] : [];
  });
}

export const countItems = (lines: CartLine[]): number => lines.reduce((total, line) => total + line.quantity, 0);

export const subtotalOf = (items: CartItem[]): number =>
  items.reduce((total, item) => total + item.product.price * item.quantity, 0);
