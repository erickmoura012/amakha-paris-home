import { useState, type CSSProperties } from "react";
import { discountOf, type Product } from "@/data/products";
import { formatInstallments, formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";
import { useCart } from "@/store/CartProvider";
import { useWishlist } from "@/store/WishlistProvider";
import { Icon } from "@/components/ui/Icon";

const FEEDBACK_MS = 1500;

/** Card de produto (226×400 no Figma): imagem com selo e favorito, flags, frete, nome e preços. */
export function ProductCard({ product }: { product: Product }) {
  const cart = useCart();
  const wishlist = useWishlist();
  const [added, setAdded] = useState(false);
  const favorite = wishlist.isFavorite(product.id);

  const addToCart = () => {
    cart.dispatch({ type: "add", id: product.id });
    setAdded(true);
    setTimeout(() => setAdded(false), FEEDBACK_MS);
    if (wishlist.isOpen) wishlist.close();
    cart.open();
  };

  return (
    <article
      data-product-id={product.id}
      className="group relative flex min-h-[400px] w-[226px] flex-col gap-3 rounded-lg bg-white p-2 shadow-card transition-[box-shadow,transform] duration-(--duration-base) hover:-translate-y-0.5 hover:shadow-card-hover focus-within:-translate-y-0.5 focus-within:shadow-card-hover"
    >
      <div className="relative size-[210px] overflow-hidden">
        <a href={`#produto-${product.id}`} className="block p-5">
          <img
            src={product.image}
            alt={product.name}
            width={170}
            height={170}
            loading="lazy"
            className="size-[170px] object-contain transition-transform duration-(--duration-zoom) ease-in-out group-hover:scale-110 group-focus-within:scale-110"
          />
        </a>
        <span className="absolute top-0 left-0 flex h-[18px] min-w-[35px] items-center justify-center rounded bg-yellow px-1.5 font-alt text-[13px] font-medium tracking-[-0.12em] text-white">
          {discountOf(product)}%
        </span>
        <button
          type="button"
          aria-pressed={favorite}
          onClick={() => wishlist.toggle(product.id)}
          style={{ "--icon-fill": favorite ? "currentColor" : "none" } as CSSProperties}
          className="absolute top-px right-px flex size-6 items-center justify-center rounded-full bg-white shadow-badge transition-transform duration-(--duration-fast) hover:scale-110"
        >
          <Icon name="heart" size={18} />
          <span className="sr-only">Favoritar {product.name}</span>
        </button>
      </div>

      <div className="flex flex-col gap-1">
        {product.flags && (
          <div className="flex flex-col items-start gap-1">
            {product.flags.map((flag, index) => (
              <span key={flag} className={cn("inline-flex h-[18px] items-center rounded px-2 text-[13px] leading-[17px] tracking-[-0.04em] text-white uppercase whitespace-nowrap", index === 0 ? "bg-black" : "bg-gold")}>
                {flag}
              </span>
            ))}
          </div>
        )}
        <p className="text-sm leading-[18px] font-medium text-yellow uppercase">Frete grátis</p>
      </div>

      <h3 className="clamp-2 min-h-9 text-sm leading-[18px] font-medium">
        <a href={`#produto-${product.id}`} className="hover:underline">{product.name}</a>
      </h3>

      <div className="flex flex-col gap-1 max-lg:pr-10">
        <p className="flex items-baseline gap-1">
          <s className="text-[13px] leading-[17px] font-light"><span className="sr-only">De </span>{formatPrice(product.oldPrice)}</s>{" "}
          <strong className="text-sm leading-[18px] font-bold"><span className="sr-only">por </span>{formatPrice(product.price)}</strong>
        </p>
        <p className="text-sm leading-[18px] font-light">{formatInstallments(product.price)}</p>
      </div>

      {/* Desktop: barra "COMPRAR" que sobe de dentro da imagem no hover (recortada pela própria caixa).
          Celular: círculo amarelo com a sacola no pé do card, sempre visível, como no site oficial. */}
      <button
        type="button"
        onClick={addToCart}
        className={cn(
          "absolute top-[188px] left-2 h-[30px] w-[210px] overflow-hidden bg-black text-sm font-semibold tracking-[-0.04em] text-white uppercase",
          "translate-y-full [clip-path:inset(0_0_100%_0)] transition-[transform,clip-path,background-color] duration-(--duration-base)",
          "group-hover:translate-y-0 group-hover:[clip-path:inset(0)] group-focus-within:translate-y-0 group-focus-within:[clip-path:inset(0)] hover:bg-gray-900",
          added && "bg-yellow text-black",
          "max-lg:top-auto max-lg:right-2 max-lg:bottom-2 max-lg:left-auto max-lg:size-[34px] max-lg:translate-y-0 max-lg:overflow-visible max-lg:rounded-full max-lg:bg-transparent max-lg:[clip-path:none] max-lg:hover:bg-transparent max-lg:active:scale-[0.94]",
        )}
      >
        <Icon name="bag-add" size={34} className="hidden max-lg:block" />
        <span className="max-lg:hidden">{added ? "Adicionado ✓" : "Comprar"}</span>
        <span className="sr-only">: {product.name}</span>
      </button>
    </article>
  );
}
