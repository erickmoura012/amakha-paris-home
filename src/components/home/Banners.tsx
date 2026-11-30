import { consultantBanners, launchBanners, routineBanners, type Banner } from "@/data/content";
import { cn } from "@/lib/cn";
import { Section } from "@/components/ui/Section";

function BannerLink({ banner, className, imgClassName }: { banner: Banner; className?: string; imgClassName?: string }) {
  return (
    <a href={banner.href} className={cn("group block overflow-hidden rounded", className)}>
      <img
        src={banner.src}
        alt={banner.alt}
        width={banner.width}
        height={banner.height}
        loading="lazy"
        className={cn("size-full object-cover transition-transform duration-(--duration-base) group-hover:scale-[1.02] group-focus-visible:scale-[1.02]", imgClassName)}
      />
    </a>
  );
}

/** Lançamentos: 556×681 à esquerda e duas de 597×333 empilhadas à direita; no celular, uma abaixo da outra. */
export function LaunchBanners() {
  return (
    <Section id="lancamentos" title="Potencialize sua saúde com os nossos lançamentos">
      <div className="grid grid-cols-[556fr_597fr] gap-[15px] max-lg:grid-cols-2 max-sm:grid-cols-1 max-sm:gap-4">
        <BannerLink banner={launchBanners.main} imgClassName="aspect-[556/681] h-auto" />
        <div className="grid gap-[15px] max-sm:gap-4">
          {launchBanners.side.map((banner) => (
            <BannerLink key={banner.src} banner={banner} imgClassName="aspect-[597/333] h-auto" />
          ))}
        </div>
      </div>
    </Section>
  );
}

/** Cronograma capilar: quatro banners de 280×416; faixa rolável com barra fina no celular. */
export function RoutineBanners() {
  return (
    <Section id="cronograma" title="Desvende o segredo dos cabelos perfeitos com nosso cronograma capilar">
      <div className="grid grid-cols-[repeat(4,280px)] gap-[15px] max-lg:grid-cols-2 max-sm:scroll-strip max-sm:-mx-4 max-sm:flex max-sm:gap-4 max-sm:px-4 max-sm:pb-3 lg:max-xl:grid-cols-4">
        {routineBanners.map((banner) => (
          <BannerLink key={banner.src} banner={banner} className="max-sm:w-[280px] max-sm:shrink-0 max-sm:snap-start" />
        ))}
      </div>
    </Section>
  );
}

/** Consultor: banners de 575×333 e 572×331, como no Figma. */
export function ConsultantBanners() {
  return (
    <Section id="consultor" ariaLabel="Seja um consultor">
      <div className="grid grid-cols-[575px_572px] gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1 lg:max-xl:grid-cols-2">
        {consultantBanners.map((banner) => (
          <BannerLink key={banner.src} banner={banner} />
        ))}
      </div>
    </Section>
  );
}
