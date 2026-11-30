import { useEffect, useRef, useState, type FocusEvent } from "react";
import { categories, type DropdownCategory, type MegaMenuCategory } from "@/data/navigation";
import { DESKTOP_QUERY, useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";

const pill = "inline-flex h-9 items-center gap-2 rounded bg-gray-100 px-[18px] text-sm font-medium uppercase whitespace-nowrap transition-colors duration-(--duration-fast) hover:bg-gray-150 max-lg:h-auto max-lg:min-h-11 max-lg:w-full max-lg:justify-start";
const chevron = "text-gray-600 transition-transform duration-(--duration-base) max-lg:ml-auto";

/* Painel escondido/visível no desktop (opacidade + visibilidade) e acordeão no celular */
const panelState = (open: boolean) =>
  cn(
    "transition-[opacity,transform,visibility] duration-(--duration-base)",
    open ? "visible opacity-100 translate-y-0" : "invisible opacity-0 -translate-y-1.5",
    "max-lg:static max-lg:visible max-lg:translate-y-0 max-lg:opacity-100 max-lg:shadow-none",
    open ? "max-lg:flex" : "max-lg:hidden",
  );

/* Ponte invisível para o mouse não "cair" no vão de 17px entre a pílula e o painel */
const bridge = "before:absolute before:-top-[17px] before:right-0 before:left-0 before:h-[17px] before:content-[''] max-lg:before:hidden";

function MegaMenu({ category, open }: { category: MegaMenuCategory; open: boolean }) {
  return (
    <div
      id={`submenu-${category.id}`}
      className={cn(
        "absolute top-[calc(100%+17px)] right-0 left-0 z-10 flex justify-between gap-10 border-t border-gray-200 bg-white px-6 pt-8 pb-9 shadow-menu",
        "max-lg:flex-col max-lg:gap-4 max-lg:border-t-0 max-lg:px-2 max-lg:pt-3 max-lg:pb-4",
        bridge,
        panelState(open),
      )}
    >
      <div className="flex flex-wrap gap-x-12 gap-y-8 max-lg:flex-col max-lg:gap-5">
        {category.groups.map((group) => (
          <div key={group.title}>
            <p className="mb-5 text-sm font-semibold uppercase max-lg:mb-2.5 max-lg:text-xs max-lg:text-gray-700">{group.title}</p>
            <ul className="flex flex-col gap-4 max-lg:gap-2.5">
              {group.links.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="inline-block text-sm transition-[color,transform] duration-(--duration-fast) hover:translate-x-1 hover:text-yellow-text focus-visible:translate-x-1 focus-visible:text-yellow-text"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <a href={category.groups[0].links[0].href} className="shrink-0 overflow-hidden rounded max-lg:hidden">
        <img
          src={category.banner.src}
          alt={category.banner.alt}
          width={300}
          height={283}
          loading="lazy"
          className="h-[283px] w-[300px] object-cover transition-transform duration-(--duration-base) hover:scale-[1.03]"
        />
      </a>
    </div>
  );
}

function Dropdown({ category, open }: { category: DropdownCategory; open: boolean }) {
  return (
    <div
      id={`submenu-${category.id}`}
      className={cn(
        "absolute top-[calc(100%+17px)] -left-[13px] z-10 flex w-[172px] flex-col gap-1 bg-white p-2.5 shadow-dropdown",
        "max-lg:w-auto max-lg:px-2 max-lg:pt-3 max-lg:pb-4",
        bridge,
        panelState(open),
      )}
    >
      {category.links.map((item) => (
        <a
          key={item.label}
          href={item.href}
          className={cn(
            "flex h-10 items-center justify-center rounded px-3 text-center text-[10px] font-medium transition-colors duration-(--duration-fast)",
            item.primary ? "bg-yellow hover:bg-yellow-hover focus-visible:bg-yellow-hover" : "bg-gray-200 hover:bg-gray-350 focus-visible:bg-gray-350",
          )}
        >
          {item.label}
        </a>
      ))}
    </div>
  );
}

interface MainNavProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
  closeButtonRef?: React.Ref<HTMLButtonElement>;
}

/** Navegação por categorias: mega menu no desktop, gaveta lateral com acordeão no celular. */
export function MainNav({ mobileOpen, onCloseMobile, closeButtonRef }: MainNavProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const navRef = useRef<HTMLElement>(null);
  const triggers = useRef(new Map<string, HTMLButtonElement>());

  // Clique fora e Esc fecham o painel aberto (Esc devolve o foco ao botão)
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpenId(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (openId) {
        triggers.current.get(openId)?.focus();
        setOpenId(null);
      } else if (mobileOpen) {
        onCloseMobile();
      }
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openId, mobileOpen, onCloseMobile]);

  // Ao voltar para o desktop com a gaveta aberta, limpa o estado
  useEffect(() => {
    if (isDesktop) { setOpenId(null); onCloseMobile(); }
  }, [isDesktop, onCloseMobile]);

  const onItemBlur = (id: string) => (event: FocusEvent<HTMLLIElement>) => {
    if (isDesktop && !event.currentTarget.contains(event.relatedTarget as Node)) {
      setOpenId((current) => (current === id ? null : current));
    }
  };

  return (
    <nav
      ref={navRef}
      id="menu-principal"
      aria-label="Categorias"
      className={cn(
        "relative",
        "max-lg:fixed max-lg:inset-y-0 max-lg:left-0 max-lg:z-60 max-lg:w-[min(320px,85vw)] max-lg:overflow-y-auto max-lg:bg-white max-lg:p-4 max-lg:transition-transform max-lg:duration-(--duration-base)",
        mobileOpen ? "max-lg:translate-x-0" : "max-lg:-translate-x-full",
      )}
    >
      <button
        ref={closeButtonRef}
        type="button"
        onClick={onCloseMobile}
        className="mb-2 ml-auto hidden size-11 items-center justify-center max-lg:flex"
      >
        <Icon name="close" />
        <span className="sr-only">Fechar menu</span>
      </button>

      <ul className="flex items-center justify-between gap-4 max-lg:flex-col max-lg:items-stretch max-lg:gap-2">
        {categories.map((category) => {
          const open = openId === category.id;
          return (
            <li
              key={category.id}
              className={cn(category.kind === "dropdown" && "relative")}
              onMouseEnter={() => isDesktop && setOpenId(category.id)}
              onMouseLeave={() => isDesktop && setOpenId(null)}
              onBlur={onItemBlur(category.id)}
            >
              <button
                ref={(el) => { if (el) triggers.current.set(category.id, el); }}
                type="button"
                aria-expanded={open}
                aria-controls={`submenu-${category.id}`}
                onClick={() => setOpenId(open ? null : category.id)}
                className={cn(pill, category.kind === "dropdown" && "border border-yellow hover:bg-yellow-tint", open && "bg-gray-150")}
              >
                {category.kind === "dropdown" && <Icon name={category.icon} />}
                {category.label}
                <Icon name="chevron-down" width={11} height={6} className={cn(chevron, open && "rotate-180", category.kind === "dropdown" && "text-black")} />
              </button>
              {category.kind === "mega" ? <MegaMenu category={category} open={open} /> : <Dropdown category={category} open={open} />}
            </li>
          );
        })}

        {/* Só na gaveta do celular */}
        <li className="hidden max-lg:block">
          <a href="#rodape" className={pill}>
            <Icon name="profile-circle" size={22} />
            Minha conta
          </a>
        </li>

        <li>
          <a href="#vitrine-preferidos" className={cn(pill, "bg-transparent text-yellow hover:bg-yellow-tint")}>
            <Icon name="discount" />
            Promoções
          </a>
        </li>
      </ul>
    </nav>
  );
}
