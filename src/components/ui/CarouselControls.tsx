import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

interface ArrowProps {
  direction: "prev" | "next";
  onClick: () => void;
  label: string;
  className?: string;
}

/** Seta redonda de 35px, preta a 70%, como no Figma. */
export function CarouselArrow({ direction, onClick, label, className }: ArrowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "z-2 flex size-[35px] items-center justify-center rounded-full bg-black/70 text-white transition-[background-color,transform] duration-(--duration-fast) hover:scale-[1.06] hover:bg-black/85",
        className,
      )}
    >
      <Icon name={direction === "prev" ? "arrow-left" : "arrow-right"} size={35} />
      <span className="sr-only">{label}</span>
    </button>
  );
}

interface DotsProps {
  count: number;
  current: number;
  onSelect: (index: number) => void;
  variant?: "light" | "dark";
  className?: string;
}

/** Bolinhas de paginação: visual de 12px (8px no celular) dentro de uma área de toque de 24px;
 *  a faixa continua medindo 12px, então os botões "vazam" para cima e para baixo sem mover o layout. */
export function CarouselDots({ count, current, onSelect, variant = "dark", className }: DotsProps) {
  if (count < 2) return null;
  return (
    <div className={cn("flex h-3 items-center max-sm:h-2", className)}>
      {Array.from({ length: count }, (_, index) => (
        <button
          key={index}
          type="button"
          aria-current={index === current}
          onClick={() => onSelect(index)}
          className="group flex size-6 items-center justify-center"
        >
          <span
            className={cn(
              "block size-3 rounded-full transition-[background-color,transform] duration-(--duration-fast) group-hover:scale-115 max-sm:size-2",
              index === current ? "bg-black" : variant === "light" ? "bg-white" : "bg-gray-450",
            )}
          />
          <span className="sr-only">Ir para o slide {index + 1}</span>
        </button>
      ))}
    </div>
  );
}
