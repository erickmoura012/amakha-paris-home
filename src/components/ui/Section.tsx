import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Largura útil da home: 1168px centralizados (margens de 56px em 1280; 24px entre 1024 e 1279; 16px no celular). */
export const container = "mx-auto w-full max-w-[1280px] px-4 lg:px-14 lg:max-xl:px-6";

interface SectionProps {
  id?: string;
  title?: string;
  ariaLabel?: string;
  /** Sem a margem superior de 32px (o blog, por exemplo, usa padding interno) */
  flush?: boolean;
  className?: string;
  children: ReactNode;
}

/** Seção da home: 32px de distância da anterior e título Poppins 600 20px centralizado. */
export function Section({ id, title, ariaLabel, flush = false, className, children }: SectionProps) {
  const titleId = title ? `${id}-titulo` : undefined;
  return (
    <section id={id} aria-labelledby={titleId} aria-label={ariaLabel} className={cn(container, !flush && "mt-8", className)}>
      {title && (
        <h2 id={titleId} className="mb-4 text-center text-xl leading-[26px] font-semibold">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}
