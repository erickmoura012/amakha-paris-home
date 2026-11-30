import { heroSlides } from "@/data/content";
import { useCarousel } from "@/hooks/useCarousel";
import { cn } from "@/lib/cn";
import { CarouselArrow, CarouselDots } from "@/components/ui/CarouselControls";

/**
 * Banner principal: os slides ficam lado a lado e a faixa desliza com translateX.
 * Quem recorta é a seção (overflow hidden), nunca a faixa, senão o recorte se moveria junto.
 */
export function Hero() {
  const { trackRef, current, pageCount, goTo, next, prev, rootProps } = useCarousel({ mode: "slide", itemCount: heroSlides.length, autoplayMs: 6000 });

  return (
    <section id="hero" aria-roledescription="carrossel" aria-label="Destaques" className="relative mx-auto max-w-[1280px] overflow-hidden" {...rootProps}>
      <div
        ref={(el) => { trackRef.current = el; }}
        className="flex transition-transform duration-(--duration-slide) ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} de ${heroSlides.length}`}
            className={cn("min-w-0 flex-[0_0_100%]", index !== current && "invisible transition-[visibility] delay-(--duration-slide)")}
          >
            <a href={slide.href} tabIndex={index === current ? undefined : -1}>
              <picture>
                <source media="(max-width: 599px)" srcSet={slide.mobile} width={630} height={599} />
                <img
                  src={slide.desktop}
                  alt={slide.alt}
                  width={1280}
                  height={372}
                  fetchPriority={index === 0 ? "high" : undefined}
                  loading={index === 0 ? undefined : "lazy"}
                  className="aspect-[1280/372] w-full object-cover max-sm:aspect-[630/599]"
                />
              </picture>
            </a>
          </div>
        ))}
      </div>

      {/* No Figma as setas ficam a 158px do topo; no celular, no centro */}
      <CarouselArrow direction="prev" onClick={prev} label="Banner anterior" className="absolute top-[158px] left-14 max-lg:left-4 max-sm:top-1/2 max-sm:-translate-y-1/2 lg:max-xl:left-6" />
      <CarouselArrow direction="next" onClick={next} label="Próximo banner" className="absolute top-[158px] right-14 max-lg:right-4 max-sm:top-1/2 max-sm:-translate-y-1/2 lg:max-xl:right-6" />
      <CarouselDots count={pageCount} current={current} onSelect={goTo} variant="light" className="absolute bottom-[15px] left-1/2 z-2 -translate-x-1/2 -space-x-1" />
    </section>
  );
}
