import { useCallback, useEffect, useRef, useState } from "react";
import { useCart } from "@/store/CartProvider";
import { useWishlist } from "@/store/WishlistProvider";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "@/components/ui/Icon";
import { AnnouncementBar } from "./AnnouncementBar";
import { SearchBar } from "./SearchBar";
import { MainNav } from "./MainNav";

interface IconButtonProps {
  icon: IconName;
  label: string;
  count?: number;
  showZero?: boolean;
  controls: string;
  expanded: boolean;
  onClick: () => void;
}

/** Botão redondo de 30px com o balão de contagem (carrinho e favoritos). */
function IconButton({ icon, label, count = 0, showZero = false, controls, expanded, onClick }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-controls={controls}
      aria-expanded={expanded}
      onClick={onClick}
      className="relative inline-flex size-[30px] items-center justify-center rounded-full transition-transform duration-(--duration-fast) hover:scale-[1.08]"
    >
      <Icon name={icon} size={22} />
      {(count > 0 || showZero) && (
        <span aria-hidden="true" className="absolute -right-0.5 top-0.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-black px-[3px] font-alt text-[8px] font-semibold text-white">
          {count}
        </span>
      )}
      <span className="sr-only">{label}, {count} {count === 1 ? "item" : "itens"}</span>
    </button>
  );
}

/** Barra de anúncio + linha principal + navegação. Fixo ao rolar no celular, como no site oficial. */
export function Header() {
  const cart = useCart();
  const wishlist = useWishlist();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeMobile = useCallback(() => setMenuOpen(false), []);

  // Gaveta aberta trava a rolagem da página de trás
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (!menuOpen) toggleRef.current?.focus({ preventScroll: true });
  }, [menuOpen]);

  return (
    <header className="relative z-50 bg-white shadow-header max-lg:sticky max-lg:top-0">
      <AnnouncementBar />

      <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-14 pt-[15px] pb-[17px] max-lg:gap-3 max-lg:px-4 max-lg:py-3 lg:max-xl:px-6">
        <div className="flex min-h-[55px] items-center gap-2 max-lg:grid max-lg:grid-cols-[44px_1fr_auto] max-lg:gap-3">
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="menu-principal"
            onClick={() => setMenuOpen(true)}
            className="-ml-2.5 hidden size-11 items-center justify-center max-lg:flex"
          >
            <Icon name="menu" />
            <span className="sr-only">Abrir menu</span>
          </button>

          <a href="/" aria-label="Amakha Paris - página inicial" className="mr-[52px] shrink-0 max-lg:mr-0 max-lg:justify-self-center">
            <img src="/assets/images/logo-amakha.svg" alt="" width={108} height={54} className="max-lg:w-[88px]" />
          </a>

          <SearchBar />

          <div className="ml-auto flex items-center gap-2 pr-2 max-lg:gap-1 max-lg:pr-0">
            <a
              href="#rodape"
              aria-label="Minha conta: entre ou cadastre-se"
              className={cn(
                "flex h-[52px] items-center gap-2 rounded bg-yellow px-[18px] py-2 text-xs whitespace-nowrap transition-[filter] duration-(--duration-fast) hover:brightness-95",
                "max-lg:size-[30px] max-lg:justify-center max-lg:bg-transparent max-lg:p-0",
              )}
            >
              <Icon name="profile-circle" size={22} />
              <span className="flex flex-col max-lg:hidden">
                <strong className="font-normal uppercase">Minha conta</strong>
                <span>Entre ou cadastra-se</span>
              </span>
            </a>
            <IconButton icon="heart" label="Abrir favoritos" count={wishlist.ids.length} controls="favoritos" expanded={wishlist.isOpen} onClick={wishlist.open} />
            <IconButton icon="bag" label="Abrir carrinho" count={cart.count} showZero controls="minicart" expanded={cart.isOpen} onClick={cart.open} />
          </div>
        </div>

        <MainNav mobileOpen={menuOpen} onCloseMobile={closeMobile} />
      </div>

      {menuOpen && <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={closeMobile} aria-hidden="true" />}
    </header>
  );
}
