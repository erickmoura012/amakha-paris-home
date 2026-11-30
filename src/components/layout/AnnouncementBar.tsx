import { Icon } from "@/components/ui/Icon";

function Content({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div
      aria-hidden={ariaHidden || undefined}
      className="relative flex shrink-0 items-center justify-center gap-2 max-lg:gap-8 max-lg:px-4 max-lg:animate-marquee max-lg:group-hover:[animation-play-state:paused]"
    >
      <p className="inline-flex items-center gap-2 text-xl font-light whitespace-nowrap max-lg:text-base max-sm:text-sm">
        SEMANA DO <strong className="font-semibold">CONSUMIDOR</strong>
        <Icon name="star" size={14} />
      </p>
      <a
        href="#vitrine-preferidos"
        tabIndex={ariaHidden ? -1 : undefined}
        className="inline-flex h-6 items-center gap-2 rounded bg-black px-3 text-[10px] font-bold text-white uppercase whitespace-nowrap transition-colors duration-(--duration-fast) hover:bg-gray-800"
      >
        <Icon name="gift" size={14} />
        Frete grátis em compras acima de 199,90 R$
      </a>
    </div>
  );
}

/**
 * Barra de anúncio: faixa pêssego com os cinco círculos claros do Figma.
 * No celular vira um letreiro contínuo (o conteúdo é duplicado para o loop fechar;
 * a cópia é invisível para leitores de tela e fica fora do Tab).
 */
export function AnnouncementBar() {
  return (
    <div className="group relative flex min-h-[47px] items-center justify-center overflow-hidden bg-peach px-14 py-2.5 text-center max-lg:justify-start max-lg:px-0">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-full w-[1280px] -translate-x-1/2 max-lg:hidden"
        style={{
          backgroundImage: [
            "radial-gradient(circle 76.5px at 102.5px -58.5px, var(--color-peach-light) 99%, transparent 100%)",
            "radial-gradient(circle 85px at 314px 96px, var(--color-peach-light) 99%, transparent 100%)",
            "radial-gradient(circle 76.5px at 639.5px -58.5px, var(--color-peach-light) 99%, transparent 100%)",
            "radial-gradient(circle 85px at 966px 96px, var(--color-peach-light) 99%, transparent 100%)",
            "radial-gradient(circle 76.5px at 1177.5px -58.5px, var(--color-peach-light) 99%, transparent 100%)",
          ].join(", "),
        }}
      />
      <Content />
      <div className="hidden max-lg:contents">
        <Content ariaHidden />
      </div>
    </div>
  );
}
