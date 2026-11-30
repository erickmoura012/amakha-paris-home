import { useEffect, useRef, useState } from "react";
import { OFFER_DURATION } from "@/data/content";
import { useCountdown } from "@/hooks/useCountdown";
import { pad } from "@/lib/format";
import { cn } from "@/lib/cn";

/** Um algarismo que "rola" para cima quando muda, como no layout (o 4 sobe e o 5 entra por baixo). */
function Digit({ value }: { value: string }) {
  const [previous, setPrevious] = useState<string | null>(null);
  const [rolling, setRolling] = useState(false);
  const shown = useRef(value);

  useEffect(() => {
    if (shown.current === value) return;
    setPrevious(shown.current);
    shown.current = value;
    setRolling(false);
    // dois quadros: o novo número nasce parado embaixo e só então a pilha sobe
    const frame = requestAnimationFrame(() => requestAnimationFrame(() => setRolling(true)));
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <span className="flex h-11 flex-col overflow-hidden">
      {previous !== null && (
        <span className={cn("h-11 shrink-0", rolling && "-translate-y-full transition-transform duration-(--duration-roll) ease-in-out")}>{previous}</span>
      )}
      <span
        className={cn("h-11 shrink-0", rolling && "-translate-y-full transition-transform duration-(--duration-roll) ease-in-out")}
        onTransitionEnd={() => { setPrevious(null); setRolling(false); }}
      >
        {value}
      </span>
    </span>
  );
}

function Unit({ value, label, wide = false }: { value: number; label: string; wide?: boolean }) {
  return (
    <div className={cn("flex flex-col items-center", wide ? "w-12" : "w-11")}>
      <span className="flex h-11 justify-center text-[30px] leading-11 font-medium">
        {pad(value).split("").map((char, index) => <Digit key={index} value={char} />)}
      </span>
      <span className="text-[6px] leading-[1.6] uppercase">{label}</span>
    </div>
  );
}

const Separator = () => <span aria-hidden="true" className="w-1.5 pt-2 text-center text-xl leading-[1.5] font-semibold">:</span>;

/** Faixa "Ofertas limitadas" com o contador regressivo. */
export function OfferBar() {
  const time = useCountdown(OFFER_DURATION);

  return (
    <section id="ofertas" aria-labelledby="ofertas-titulo" className="bg-gray-250">
      <div className="mx-auto flex min-h-[87px] max-w-[1280px] items-center justify-between gap-4 py-2.5 pr-[65px] pl-[58px] text-gray-700 max-lg:flex-wrap max-lg:justify-center max-lg:p-4 max-lg:text-center">
        <div>
          <h2 id="ofertas-titulo" className="text-[32px] leading-[26px] font-bold tracking-[-0.25px] uppercase italic max-lg:text-2xl">Ofertas limitadas</h2>
          <p className="mt-1 text-base leading-[15px]">Produtos com preços imperdíveis</p>
        </div>
        <div
          role="timer"
          aria-label={`Tempo restante da oferta: ${time.days} dias, ${time.hours} horas, ${time.minutes} minutos`}
          className="flex items-start gap-3.5"
        >
          <Unit value={time.days} label="dias" />
          <Separator />
          <Unit value={time.hours} label="horas" />
          <Separator />
          <Unit value={time.minutes} label="Minutos" />
          <Separator />
          <Unit value={time.seconds} label="Segundos" wide />
        </div>
      </div>
    </section>
  );
}
