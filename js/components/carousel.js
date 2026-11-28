// Carrossel genérico: setas, bolinhas, teclado, autoplay opcional e arraste por toque.
// Funciona com dois modos de exibição:
//  - "slide": um slide por vez (banner principal); a faixa desliza na horizontal com transform
//  - "scroll": uma faixa rolável (vitrines), avança uma "página" de itens por vez

export function initCarousel(root) {
  const track = root.querySelector("[data-carousel-track]");
  const slides = [...root.querySelectorAll("[data-carousel-slide]")];
  const prev = root.querySelector("[data-carousel-prev]");
  const next = root.querySelector("[data-carousel-next]");
  const dotsContainer = root.querySelector("[data-carousel-dots]");
  const mode = root.dataset.mode ?? "slide";
  const autoplayDelay = Number(root.dataset.autoplay) || 0;

  if (slides.length < 2) return;

  let current = 0;
  let timer = null;

  // --- Páginas no modo scroll: contadas por itens inteiros, não por largura ---
  // Ex.: 10 cards, 5 cabem por vez -> 2 páginas. Contar por largura dava uma página
  // "fantasma" de 1px no fim (2341px de conteúdo em uma faixa de 1170px).
  const gap = () => parseFloat(getComputedStyle(track).columnGap) || 0;
  const itemsPerPage = () => Math.max(1, Math.floor((track.clientWidth + gap()) / (slides[0].offsetWidth + gap())));
  const pageCount = () => (mode === "scroll" ? Math.ceil(slides.length / itemsPerPage()) : slides.length);

  // Posição de rolagem em que uma página começa: o início do seu primeiro item
  const pageOffset = (page) => {
    const first = slides[Math.min(page * itemsPerPage(), slides.length - 1)];
    return first.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
  };

  const dots = [];

  function buildDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = "";
    dots.length = 0;
    for (let i = 0; i < pageCount(); i += 1) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dots__dot";
      dot.innerHTML = `<span class="sr-only">Ir para o slide ${i + 1}</span>`;
      dot.addEventListener("click", () => goTo(i, true));
      dotsContainer.append(dot);
      dots.push(dot);
    }
    updateDots();
  }

  function updateDots() {
    dots.forEach((dot, i) => dot.setAttribute("aria-current", String(i === current)));
  }

  // --- Navegação ---
  function goTo(index, byUser = false) {
    const total = pageCount();
    current = (index + total) % total;

    if (mode === "slide") {
      track.style.transform = `translateX(-${current * 100}%)`;
      slides.forEach((slide, i) => slide.classList.toggle("is-active", i === current));
    } else {
      track.scrollTo({ left: pageOffset(current), behavior: "smooth" });
    }

    updateDots();
    if (byUser) restartAutoplay();
  }

  prev?.addEventListener("click", () => goTo(current - 1, true));
  next?.addEventListener("click", () => goTo(current + 1, true));

  root.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") goTo(current - 1, true);
    if (event.key === "ArrowRight") goTo(current + 1, true);
  });

  // No modo scroll, rolar com o dedo/trackpad também atualiza a bolinha ativa
  if (mode === "scroll") {
    let scrollTimeout;
    track.addEventListener("scroll", () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        // descobre em que página a rolagem parou (a última pode começar antes de um múltiplo exato)
        const pages = pageCount();
        const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
        const pageWidth = itemsPerPage() * (slides[0].offsetWidth + gap());
        current = atEnd ? pages - 1 : Math.min(pages - 1, Math.round(track.scrollLeft / pageWidth));
        updateDots();
      }, 80);
    });
    window.addEventListener("resize", buildDots);
  }

  // --- Arraste por toque no modo slide ---
  let touchStartX = 0;
  root.addEventListener("touchstart", (event) => { touchStartX = event.touches[0].clientX; }, { passive: true });
  root.addEventListener("touchend", (event) => {
    if (mode !== "slide") return;
    const delta = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 40) goTo(delta < 0 ? current + 1 : current - 1, true);
  });

  // --- Autoplay: pausa com o mouse em cima, com foco dentro e quando a aba fica oculta ---
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function startAutoplay() {
    if (!autoplayDelay || reducedMotion) return;
    stopAutoplay();
    timer = setInterval(() => goTo(current + 1), autoplayDelay);
  }
  function stopAutoplay() {
    clearInterval(timer);
  }
  function restartAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  root.addEventListener("mouseenter", stopAutoplay);
  root.addEventListener("mouseleave", startAutoplay);
  root.addEventListener("focusin", stopAutoplay);
  root.addEventListener("focusout", startAutoplay);
  document.addEventListener("visibilitychange", () => (document.hidden ? stopAutoplay() : startAutoplay()));

  buildDots();
  startAutoplay();
}

export function initCarousels() {
  document.querySelectorAll("[data-carousel]").forEach(initCarousel);
}
