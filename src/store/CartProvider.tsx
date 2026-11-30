import { createContext, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from "react";
import { readJson, writeJson } from "@/lib/storage";
import { cartReducer, countItems, resolveItems, subtotalOf, type CartAction, type CartItem } from "./cart";

const STORAGE_KEY = "amakha:carrinho";

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  dispatch: (action: CartAction) => void;
  open: () => void;
  close: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, dispatch] = useReducer(cartReducer, [], () => readJson(STORAGE_KEY, []));
  const [isOpen, setOpen] = useState(false);

  useEffect(() => writeJson(STORAGE_KEY, lines), [lines]);

  const value = useMemo<CartContextValue>(() => {
    const items = resolveItems(lines);
    return {
      items,
      count: countItems(lines),
      subtotal: subtotalOf(items),
      isOpen,
      dispatch,
      open: () => setOpen(true),
      close: () => setOpen(false),
    };
  }, [lines, isOpen]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart precisa estar dentro de <CartProvider>");
  return context;
}
