import { shelves, type ShelfKey } from "@/data/products";
import { useCarousel } from "@/hooks/useCarousel";
import { cn } from "@/lib/cn";
import { CarouselArrow, CarouselDots } from "@/components/ui/CarouselControls";
import { Section } from "@/components/ui/Section";
import { ProductCard } from "./ProductCard";

interface ShelfProps {
  id: string;
  shelf: ShelfKey;
  title: string;
  className?: string;
}

/** Vitrine: faixa rolável com 5 cards por página no desktop, setas nas bordas e bolinhas. */
export function ProductShelf({ id, shelf, title, className }: ShelfProps) {
  const products = shelves[shelf];
  const { trackRef, current, pageCount, goTo, next, prev, rootProps } = useCarousel({ mode: "scroll", itemCount: products.length });

  return (
    <Section id={id} title={title} className={className}>
      <div className="relative" onKeyDown={rootProps.onKeyDown}>
        {/* 4px verticais para a sombra do card não ser cortada; 1px lateral porque no Figma
            os 5 cards (1166px) ficam centralizados na faixa de 1168px */}
        <ul
          ref={(el) => { trackRef.current = el; }}
          className="scrollbar-none -my-1 flex snap-x snap-mandatory gap-[9px] overflow-x-auto px-px py-1 [scroll-padding-inline:1px] max-lg:-mx-1 max-lg:gap-3 max-lg:px-1"
        >
          {products.map((product) => (
            <li key={product.id} className="shrink-0 snap-start">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>

        {/* Setas a 147px da faixa (o Figma varia entre 141 e 145px abaixo dos cards) */}
        <CarouselArrow direction="prev" onClick={prev} label="Produtos anteriores" className="absolute top-[147px] left-0" />
        <CarouselArrow direction="next" onClick={next} label="Próximos produtos" className="absolute top-[147px] right-0" />
        <CarouselDots count={pageCount} current={current} onSelect={goTo} className={cn("mt-4 justify-center -space-x-0.5 max-sm:mt-3 max-sm:flex-wrap max-sm:px-4")} />
      </div>
    </Section>
  );
}
