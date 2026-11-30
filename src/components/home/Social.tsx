import { instagramPhotos } from "@/data/content";
import { useCarousel } from "@/hooks/useCarousel";
import { CarouselArrow } from "@/components/ui/CarouselControls";
import { Section } from "@/components/ui/Section";

/** Redes sociais: card de chamada + carrossel de fotos de 249×249. */
export function Social() {
  const { trackRef, next, prev, rootProps } = useCarousel({ mode: "scroll", itemCount: instagramPhotos.length });

  return (
    <Section id="social" ariaLabel="Redes sociais">
      <div className="flex items-center gap-5 max-lg:flex-col max-lg:items-stretch">
        <p className="flex h-[249px] w-[248px] shrink-0 items-center rounded bg-white px-[33px] py-6 text-xl leading-[26px] font-light shadow-social max-lg:h-auto max-lg:w-auto max-lg:justify-center max-lg:text-center">
          <span className="max-w-[171px]">
            Fique por dentro das nossas redes sociais{" "}
            <a href="https://www.instagram.com/amakhaoficial" target="_blank" rel="noopener" className="font-medium hover:underline">@amakhaoficial</a>
          </span>
        </p>
        <div className="flex min-w-0 flex-1 items-center gap-5" aria-label="Fotos do Instagram" onKeyDown={rootProps.onKeyDown}>
          <CarouselArrow direction="prev" onClick={prev} label="Fotos anteriores" className="shrink-0 max-lg:hidden" />
          <ul ref={(el) => { trackRef.current = el; }} className="scrollbar-none flex flex-1 snap-x snap-mandatory gap-5 overflow-x-auto">
            {instagramPhotos.map((photo, index) => (
              <li key={index} className="w-[249px] shrink-0 snap-start">
                <a href={`#instagram-${index + 1}`} className="group block overflow-hidden rounded">
                  <img src={photo.src} alt={photo.alt} width={249} height={249} loading="lazy" className="size-[249px] object-cover transition-transform duration-(--duration-base) group-hover:scale-[1.04]" />
                </a>
              </li>
            ))}
          </ul>
          <CarouselArrow direction="next" onClick={next} label="Próximas fotos" className="shrink-0 max-lg:hidden" />
        </div>
      </div>
    </Section>
  );
}
