import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { catalog, type Product } from "@/data/products";
import { formatPrice, normalize } from "@/lib/format";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";

const MIN_CHARS = 2;
const MAX_RESULTS = 6;

function search(term: string): Product[] {
  const needle = normalize(term);
  return catalog.filter((product) => normalize(product.name).includes(needle)).slice(0, MAX_RESULTS);
}

/** Destaca o trecho digitado dentro do nome, sem diferenciar acentos. */
function Highlight({ text, term }: { text: string; term: string }) {
  const index = normalize(text).indexOf(normalize(term));
  if (index < 0) return <>{text}</>;
  const end = index + term.length;
  return (
    <>
      {text.slice(0, index)}
      <mark className="bg-yellow-highlight text-inherit">{text.slice(index, end)}</mark>
      {text.slice(end)}
    </>
  );
}

/** Rola até o card do produto e o destaca por alguns segundos. */
export function revealProduct(id: string) {
  const card = document.querySelector<HTMLElement>(`[data-product-id="${id}"]`);
  if (!card) return;
  card.scrollIntoView({ behavior: "smooth", block: "center" });
  card.classList.add("ring-[3px]", "ring-yellow");
  setTimeout(() => card.classList.remove("ring-[3px]", "ring-yellow"), 2500);
}

/** Busca ao vivo no catálogo, com lista acessível (combobox + listbox) e navegação por setas. */
export function SearchBar() {
  const [term, setTerm] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const formRef = useRef<HTMLFormElement>(null);
  const matches = term.trim().length >= MIN_CHARS ? search(term.trim()) : [];

  // Clique fora fecha a lista
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!formRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const choose = (product: Product) => {
    revealProduct(product.id);
    setOpen(false);
    setActiveIndex(-1);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!open || !matches.length) return;
    if (event.key === "ArrowDown") { event.preventDefault(); setActiveIndex((i) => (i + 1) % matches.length); }
    if (event.key === "ArrowUp") { event.preventDefault(); setActiveIndex((i) => (i - 1 + matches.length) % matches.length); }
    if (event.key === "Escape") setOpen(false);
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const chosen = matches[activeIndex] ?? matches[0];
    if (chosen) choose(chosen);
  };

  const listOpen = open && term.trim().length >= MIN_CHARS;

  return (
    <form
      ref={formRef}
      role="search"
      onSubmit={onSubmit}
      className="relative mr-[11px] flex h-[52px] flex-1 rounded-[5px] border border-gray-100 bg-gray-200 transition-colors duration-(--duration-fast) focus-within:border-yellow max-lg:order-1 max-lg:col-span-3 max-lg:mr-0 max-lg:h-11 max-lg:max-w-none lg:max-w-[703px]"
    >
      <div className="flex h-full min-w-0 flex-1 overflow-hidden rounded">
        <label htmlFor="campo-busca" className="sr-only">Buscar produtos</label>
        <input
          id="campo-busca"
          type="search"
          name="q"
          role="combobox"
          autoComplete="off"
          placeholder="Qual produto você procura?"
          value={term}
          onChange={(event) => { setTerm(event.target.value); setOpen(true); setActiveIndex(-1); }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          aria-autocomplete="list"
          aria-controls="busca-resultados"
          aria-expanded={listOpen}
          aria-activedescendant={activeIndex >= 0 ? `busca-opcao-${activeIndex}` : undefined}
          className="min-w-0 flex-1 border-0 bg-transparent px-[25px] text-sm tracking-[0.2px] outline-none placeholder:text-gray-650"
        />
      </div>
      <button type="submit" className="flex h-full w-[60px] items-center justify-center rounded-r-[5px] bg-yellow transition-[filter] duration-(--duration-fast) hover:brightness-95">
        <Icon name="search" size={22} />
        <span className="sr-only">Buscar</span>
      </button>

      <div
        id="busca-resultados"
        role="listbox"
        aria-label="Resultados da busca"
        hidden={!listOpen}
        className="absolute top-[calc(100%+6px)] right-0 left-0 z-20 max-h-[420px] overflow-y-auto rounded-[5px] bg-white py-2 shadow-menu"
      >
        {matches.length === 0 ? (
          <p className="px-4 py-3 text-sm text-gray-700">Nenhum produto encontrado para "{term.trim()}".</p>
        ) : (
          matches.map((product, index) => (
            <button
              key={product.id}
              type="button"
              role="option"
              id={`busca-opcao-${index}`}
              aria-selected={index === activeIndex}
              onClick={() => choose(product)}
              className={cn(
                "flex w-full items-center gap-3 px-4 py-2 text-left transition-colors duration-(--duration-fast) hover:bg-gray-200",
                index === activeIndex && "bg-gray-200",
              )}
            >
              <img src={product.image} alt="" width={44} height={44} className="size-11 object-contain" />
              <span className="flex-1 text-sm"><Highlight text={product.name} term={term.trim()} /></span>
              <span className="text-sm font-bold">{formatPrice(product.price)}</span>
            </button>
          ))
        )}
      </div>
    </form>
  );
}
