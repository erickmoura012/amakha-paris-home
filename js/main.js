// Ponto de entrada: cada funcionalidade vive em seu próprio módulo
import { initNavigation } from "./components/navigation.js";
import { initCarousels } from "./components/carousel.js";
import { initCountdown } from "./components/countdown.js";
import { renderShelves } from "./components/shelf.js";
import { initMinicart } from "./components/minicart.js";
import { initWishlist } from "./components/wishlist.js";
import { initSearch } from "./components/search.js";
import { initNewsletter } from "./components/newsletter.js";
import { initFooterAccordion } from "./components/footer-accordion.js";
import { initMarquee } from "./components/marquee.js";

initNavigation();
renderShelves();   // antes dos carrosséis e dos favoritos: eles precisam dos cards no DOM
initCarousels();
initCountdown();

// Comprar a partir da lista de favoritos fecha esse painel antes de abrir o carrinho
const wishlist = initWishlist();
initMinicart({ onBeforeOpen: () => wishlist.isOpen() && wishlist.close() });

initSearch();
initNewsletter();
initFooterAccordion();
initMarquee();
