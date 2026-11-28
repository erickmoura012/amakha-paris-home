// Ponto de entrada: cada funcionalidade vive em seu próprio módulo
import { initNavigation } from "./components/navigation.js";
import { initCarousels } from "./components/carousel.js";
import { initCountdown } from "./components/countdown.js";
import { renderShelves } from "./components/shelf.js";
import { initNewsletter } from "./components/newsletter.js";

initNavigation();
renderShelves();   // antes dos carrosséis: eles precisam dos cards no DOM
initCarousels();
initCountdown();
initNewsletter();
