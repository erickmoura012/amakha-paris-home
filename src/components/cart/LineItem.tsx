import type { ReactNode } from "react";
import type { Product } from "@/data/products";
import { Icon } from "@/components/ui/Icon";

interface LineItemProps {
  product: Product;
  price: string;
  onRemove: () => void;
  removeLabel: string;
  children?: ReactNode;
}

/** Linha de produto usada pelo carrinho e pelos favoritos: imagem, nome, ação e botão de remover. */
export function LineItem({ product, price, onRemove, removeLabel, children }: LineItemProps) {
  return (
    <li className="grid grid-cols-[64px_1fr_auto] gap-3 border-b border-gray-200 py-4">
      <img src={product.image} alt="" width={64} height={64} className="size-16 rounded bg-gray-100 object-contain" />
      <div className="flex min-w-0 flex-col gap-2">
        <p className="text-[13px] leading-[1.3] font-medium">{product.name}</p>
        {children}
        <p className="text-sm font-bold">{price}</p>
      </div>
      <button type="button" onClick={onRemove} className="flex size-8 items-start justify-center text-gray-700 transition-colors duration-(--duration-fast) hover:text-error">
        <Icon name="trash" size={20} />
        <span className="sr-only">{removeLabel}</span>
      </button>
    </li>
  );
}
