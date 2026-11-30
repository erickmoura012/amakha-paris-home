import { causes } from "@/data/content";
import { cn } from "@/lib/cn";

/** "Nossas causas": faixa cinza com 3 cards de borda fina; faixa rolável no celular. */
export function Causes() {
  return (
    <section id="causas" aria-labelledby="causas-titulo" className="mt-[3px] bg-gray-300/96 px-14 py-8 max-lg:px-0 lg:max-xl:px-6">
      <h2 id="causas-titulo" className="text-center text-xl leading-[26px] font-semibold">Nossas Causas</h2>
      <div className="mx-auto mt-5 grid max-w-[1168px] grid-cols-3 gap-5 max-lg:scroll-strip max-lg:flex max-lg:max-w-none max-lg:gap-4 max-lg:px-4 max-lg:pb-3">
        {causes.map((cause) => (
          <article
            key={cause.id}
            className="relative flex min-h-[321px] flex-col items-center justify-center gap-2 rounded-lg border-[0.5px] border-gray-500 px-5 py-8 text-center transition-[background-color,border-color] duration-(--duration-base) hover:border-yellow hover:bg-white max-lg:min-h-0 max-lg:w-[168px] max-lg:shrink-0 max-lg:snap-start max-lg:border-0 max-lg:px-2 max-lg:py-4"
          >
            <img src={cause.image} alt="" width={130} height={143} loading="lazy" className="h-[143px] w-[130px] object-contain max-lg:h-[114px] max-lg:w-[104px]" />
            <h3 className="text-sm font-medium">{cause.title}</h3>
            {/* No Figma a caixa de texto do primeiro card tem 80px (uma linha a mais) */}
            <p className={cn("max-w-[208px] text-xs font-light max-lg:max-w-[164px]", cause.tall && "lg:min-h-[77px]")}>{cause.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
