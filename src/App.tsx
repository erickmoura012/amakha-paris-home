import { CartProvider } from "@/store/CartProvider";
import { WishlistProvider } from "@/store/WishlistProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { OfferBar } from "@/components/home/OfferBar";
import { Perks } from "@/components/home/Perks";
import { ProductShelf } from "@/components/home/ProductShelf";
import { ConsultantBanners, LaunchBanners, RoutineBanners } from "@/components/home/Banners";
import { Blog } from "@/components/home/Blog";
import { Causes } from "@/components/home/Causes";
import { Social } from "@/components/home/Social";
import { MiniCart } from "@/components/cart/MiniCart";
import { WishlistDrawer } from "@/components/cart/WishlistDrawer";
import { Icon } from "@/components/ui/Icon";

export function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <a href="#conteudo" className="absolute -top-full left-4 z-100 rounded bg-yellow px-4 py-2 font-medium focus:top-2">
          Pular para o conteúdo
        </a>

        <Header />

        <main id="conteudo">
          <h1 className="sr-only">Amakha Paris: perfumes e cosméticos</h1>
          <Hero />
          <OfferBar />
          <Perks />
          {/* No Figma as duas primeiras vitrines ficam a 33px da seção anterior; a terceira, a 32px */}
          <ProductShelf id="vitrine-preferidos" shelf="preferidos" title="Os Preferidos da Amakha Paris" className="mt-[33px]" />
          <LaunchBanners />
          <ProductShelf id="vitrine-perfumes" shelf="perfumes" title="Perfumes que despertam emoções: Experimente a magia da Amakha Paris" className="mt-[33px]" />
          <RoutineBanners />
          <ProductShelf id="vitrine-rotina" shelf="rotina" title="Sua rotina de beleza e bem estar para brilhar todos os dias" />
          <ConsultantBanners />
          <Blog />
          <Causes />
          <Social />
        </main>

        <Footer />

        <a
          href="https://wa.me/551123888203"
          target="_blank"
          rel="noopener"
          className="fixed right-14 bottom-8 z-30 flex size-[46px] items-center justify-center rounded-full border border-white bg-whatsapp text-white shadow-[0_2px_8px_rgb(0_0_0/0.2)] transition-transform duration-(--duration-fast) hover:scale-[1.08] max-lg:right-4 max-lg:bottom-4"
        >
          <Icon name="whatsapp" size={22} />
          <span className="sr-only">Fale conosco pelo WhatsApp (abre em nova aba)</span>
        </a>

        <MiniCart />
        <WishlistDrawer />
      </WishlistProvider>
    </CartProvider>
  );
}
