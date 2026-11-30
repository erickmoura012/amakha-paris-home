import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { findProduct, type Product } from "@/data/products";
import { readJson, writeJson } from "@/lib/storage";

const STORAGE_KEY = "amakha:favoritos";

interface WishlistContextValue {
  ids: string[];
  products: Product[];
  isFavorite: (id: string) => boolean;
  toggle: (id: string) => void;
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(() => readJson(STORAGE_KEY, []));
  const [isOpen, setOpen] = useState(false);

  useEffect(() => writeJson(STORAGE_KEY, ids), [ids]);

  const toggle = useCallback((id: string) => {
    setIds((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }, []);

  const value = useMemo<WishlistContextValue>(
    () => ({
      ids,
      products: ids.flatMap((id) => findProduct(id) ?? []),
      isFavorite: (id) => ids.includes(id),
      toggle,
      isOpen,
      open: () => setOpen(true),
      close: () => setOpen(false),
    }),
    [ids, isOpen, toggle],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist(): WishlistContextValue {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist precisa estar dentro de <WishlistProvider>");
  return context;
}
