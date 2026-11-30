import { perks } from "@/data/content";

/** Faixa de benefícios da loja. Medidas tiradas das letras vetorizadas do Figma. */
export function Perks() {
  return (
    <section aria-label="Vantagens da loja" className="bg-gray-200/96">
      <ul className="mx-auto flex max-w-[1280px] justify-center gap-5 px-14 py-[45px] pr-[61px] max-lg:flex-wrap max-lg:gap-x-8 max-lg:gap-y-4 max-lg:px-4 max-lg:py-6 max-sm:grid max-sm:grid-cols-[auto_auto]">
        {perks.map((perk) => (
          <li key={perk.icon} className="flex items-center gap-3 text-gray-750" style={{ width: perk.width }}>
            <img src={perk.icon} alt="" width={33} height={33} className="size-[33px] shrink-0" />
            <p className="mb-1 text-xs leading-[13px] whitespace-nowrap">
              {perk.parts.map((part, index) => {
                const content = part.strong ? <strong className="font-bold">{part.text}</strong> : part.text;
                if (part.small) return <small key={index} className="block text-[11px] leading-[13px]">{content}</small>;
                return (
                  <span key={index}>
                    {part.breakBefore && <br />}
                    {content}
                  </span>
                );
              })}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
