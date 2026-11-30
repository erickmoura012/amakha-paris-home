import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

interface DrawerProps {
  id: string;
  title: ReactNode;
  isOpen: boolean;
  onClose: () => void;
  closeLabel: string;
  children: ReactNode;
  footer?: ReactNode;
}

const FOCUSABLE = "button, a[href], input";

/**
 * Painel lateral (carrinho e favoritos): desliza da direita, trava a rolagem da página,
 * prende o Tab dentro enquanto aberto e devolve o foco ao fechar.
 * Fechado, sai do layout (hidden): fora da tela ele criava área rolável no celular.
 */
export function Drawer({ id, title, isOpen, onClose, closeLabel, children, footer }: DrawerProps) {
  const panelRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocused = useRef<Element | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    lastFocused.current = document.activeElement;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = [...panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.offsetParent !== null);
      const first = focusable[0];
      const last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      (lastFocused.current as HTMLElement | null)?.focus?.();
    };
  }, [isOpen, onClose]);

  return (
    <>
      <aside
        ref={panelRef}
        id={id}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-titulo`}
        hidden={!isOpen}
        className={cn(
          "fixed inset-y-0 right-0 z-70 flex w-[min(400px,82%)] flex-col bg-white shadow-drawer lg:w-[400px]",
          "transition-transform duration-(--duration-base) ease-out motion-safe:starting:translate-x-full",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <header className="flex items-center justify-between border-b border-gray-200 px-6 py-5">
          <h2 id={`${id}-titulo`} className="text-lg font-semibold">{title}</h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="-mr-2 flex size-9 items-center justify-center rounded-full transition-colors duration-(--duration-fast) hover:bg-gray-200"
          >
            <Icon name="close" />
            <span className="sr-only">{closeLabel}</span>
          </button>
        </header>
        <div className="flex-1 overflow-y-auto px-6 py-2">{children}</div>
        {footer && <footer className="flex flex-col gap-3 border-t border-gray-200 bg-white px-6 pt-4 pb-6">{footer}</footer>}
      </aside>
      {isOpen && <div className="fixed inset-0 z-65 bg-black/40" onClick={onClose} aria-hidden="true" />}
    </>
  );
}
