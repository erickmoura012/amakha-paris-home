import { useCallback, useEffect, useRef, useState } from "react";
import { REDUCED_MOTION_QUERY, useMediaQuery } from "./useMediaQuery";

/**
 * Carrossel em dois modos:
 *  - "slide": um item por vez; a faixa desliza com translateX (banner principal)
 *  - "scroll": faixa rolável; avança uma página de itens inteiros por vez (vitrines)
 */
interface Options {
  mode: "slide" | "scroll";
  itemCount: number;
  autoplayMs?: number;
}

/** Quantos itens inteiros cabem na faixa (considerando o espaço entre eles). */
export function itemsPerPage(trackWidth: number, itemWidth: number, gap: number): number {
  return Math.max(1, Math.floor((trackWidth + gap) / (itemWidth + gap)));
}

export function pageCountOf(itemCount: number, perPage: number): number {
  return Math.max(1, Math.ceil(itemCount / perPage));
}

export function useCarousel({ mode, itemCount, autoplayMs = 0 }: Options) {
  const trackRef = useRef<HTMLElement | null>(null);
  const [current, setCurrent] = useState(0);
  const [pageCount, setPageCount] = useState(mode === "slide" ? itemCount : 1);
  const reducedMotion = useMediaQuery(REDUCED_MOTION_QUERY);
  const [paused, setPaused] = useState(false);

  const measure = useCallback(() => {
    if (mode === "slide") return 1; // um slide por página
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    if (!track || !first) return 1;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return itemsPerPage(track.clientWidth, first.offsetWidth, gap);
  }, [mode, itemCount]);

  // Recalcula as páginas quando a janela muda de tamanho
  useEffect(() => {
    const update = () => setPageCount(pageCountOf(itemCount, measure()));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [itemCount, measure]);

  const goTo = useCallback(
    (index: number) => {
      const next = ((index % pageCount) + pageCount) % pageCount;
      setCurrent(next);
      if (mode === "scroll" && trackRef.current) {
        const track = trackRef.current;
        const target = track.children[Math.min(next * measure(), itemCount - 1)] as HTMLElement | undefined;
        if (target) track.scrollTo({ left: target.offsetLeft - track.offsetLeft, behavior: "smooth" });
      }
    },
    [pageCount, mode, measure, itemCount],
  );

  const next = useCallback(() => goTo(current + 1), [goTo, current]);
  const prev = useCallback(() => goTo(current - 1), [goTo, current]);

  // No modo scroll, rolar com o dedo também atualiza a bolinha ativa
  useEffect(() => {
    if (mode !== "scroll") return;
    const track = trackRef.current;
    if (!track) return;
    let timeout: number;
    const onScroll = () => {
      window.clearTimeout(timeout);
      timeout = window.setTimeout(() => {
        const first = track.firstElementChild as HTMLElement | null;
        if (!first) return;
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        const pageWidth = measure() * (first.offsetWidth + gap);
        const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
        setCurrent(atEnd ? pageCount - 1 : Math.min(pageCount - 1, Math.round(track.scrollLeft / pageWidth)));
      }, 80);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      window.clearTimeout(timeout);
    };
  }, [mode, measure, pageCount]);

  // Autoplay: pausa com o mouse em cima, com foco dentro e com a aba oculta
  useEffect(() => {
    if (!autoplayMs || reducedMotion || paused) return;
    const timer = setInterval(() => {
      if (!document.hidden) setCurrent((value) => (value + 1) % pageCount);
    }, autoplayMs);
    return () => clearInterval(timer);
  }, [autoplayMs, reducedMotion, paused, pageCount]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowLeft") prev();
    if (event.key === "ArrowRight") next();
  };

  // Arraste por toque no modo slide
  const touchStart = useRef(0);
  const onTouchStart = (event: React.TouchEvent) => {
    touchStart.current = event.touches[0].clientX;
  };
  const onTouchEnd = (event: React.TouchEvent) => {
    if (mode !== "slide") return;
    const delta = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(delta) > 40) (delta < 0 ? next : prev)();
  };

  return {
    trackRef,
    current,
    pageCount,
    goTo,
    next,
    prev,
    rootProps: {
      onKeyDown,
      onTouchStart,
      onTouchEnd,
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocus: () => setPaused(true),
      onBlur: () => setPaused(false),
    },
  };
}
