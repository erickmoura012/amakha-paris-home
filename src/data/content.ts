// Conteúdo estático da home (textos iguais aos do Figma, inclusive o "descocubra" do layout).

export interface Slide {
  id: string;
  href: string;
  alt: string;
  desktop: string;
  mobile: string;
}

export const heroSlides: Slide[] = [
  { id: "compre-e-ganhe", href: "#vitrine-preferidos", alt: "Compre um perfume de 100 ml e ganhe um perfume de bolso. Saiba mais.", desktop: "/assets/images/hero/compre-e-ganhe.webp", mobile: "/assets/images/hero/compre-e-ganhe-mobile.webp" },
  { id: "black-friday-mel-capilar", href: "#lancamentos", alt: "Esquenta Black Friday: kit Nutrição Intensa Mel Capilar de R$ 362,80 por R$ 217,68 com frete grátis. Aproveitar agora.", desktop: "/assets/images/hero/black-friday-mel-capilar.webp", mobile: "/assets/images/hero/black-friday-mel-capilar-mobile.webp" },
  { id: "black-friday-kits-layering", href: "#vitrine-perfumes", alt: "Esquenta Black Friday: crie sua assinatura com os kits layering, de R$ 87,80 por R$ 57,07. Aproveitar agora.", desktop: "/assets/images/hero/black-friday-kits-layering.webp", mobile: "/assets/images/hero/black-friday-kits-layering-mobile.webp" },
  { id: "afiliados", href: "#consultor", alt: "Programa de afiliados: seja um afiliado Amakha Paris e ganhe até 18% de comissão. Quero ser afiliado.", desktop: "/assets/images/hero/afiliados.webp", mobile: "/assets/images/hero/afiliados-mobile.webp" },
];

export interface Perk {
  icon: string;
  /** Trechos do texto; os marcados com strong ficam em negrito, como no layout. */
  parts: { text: string; strong?: boolean; small?: boolean; breakBefore?: boolean }[];
  width: number;
}

// Larguras de cada item no Figma (129, 130, 137, 128), para as posições baterem
export const perks: Perk[] = [
  { icon: "/assets/images/beneficios/pix.svg", width: 129, parts: [{ text: "3%OFF", strong: true }, { text: " no PIX" }] },
  { icon: "/assets/images/beneficios/frete.svg", width: 130, parts: [{ text: "FRETE GRÁTIS", strong: true }, { text: "acima R$149,90", small: true, breakBefore: true }] },
  { icon: "/assets/images/beneficios/parcelamento.svg", width: 137, parts: [{ text: "Parcele em até" }, { text: "6X SEM JUROS", strong: true, breakBefore: true }] },
  { icon: "/assets/images/beneficios/lojas.svg", width: 128, parts: [{ text: "Nossas " }, { text: "LOJAS", strong: true }] },
];

export interface Banner {
  href: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const launchBanners: { main: Banner; side: Banner[] } = {
  main: { href: "#lancamentos", src: "/assets/images/lancamentos/mel-capilar.webp", alt: "Linha Mel Capilar: brilho radiante e nutrição poderosa. Kit completo com 25% off. Aproveite.", width: 556, height: 681 },
  side: [
    { href: "#lancamentos", src: "/assets/images/lancamentos/magic-repair.webp", alt: "Linha Magic Repair: hidratação de auto impacto. Aproveite.", width: 597, height: 333 },
    { href: "#lancamentos", src: "/assets/images/lancamentos/magic-curly.webp", alt: "Linha Magic Curly: ideal para fios cacheados, ondulados e crespos. Aproveite.", width: 597, height: 333 },
  ],
};

export const routineBanners: Banner[] = [
  { href: "#cronograma", src: "/assets/images/cronograma/home-spa.webp", alt: "Crie o seu próprio home spa", width: 280, height: 416 },
  { href: "#cronograma", src: "/assets/images/cronograma/sabonetes-e-cremes.webp", alt: "Sabonetes, cremes e esfoliantes para sua rotina de cuidados. Compre.", width: 280, height: 416 },
  { href: "#cronograma", src: "/assets/images/cronograma/cremes-hidratantes.webp", alt: "Cremes hidratantes com fragrâncias Amakha Paris. Compre.", width: 280, height: 416 },
  { href: "#cronograma", src: "/assets/images/cronograma/suplementos.webp", alt: "Suplementos e vitaminas para o seu dia a dia. Compre.", width: 280, height: 416 },
];

export const consultantBanners: Banner[] = [
  { href: "#consultor", src: "/assets/images/consultor/independencia-financeira.webp", alt: "Na Amakha Paris você conquista a sua independência financeira com baixo investimento", width: 575, height: 333 },
  { href: "#consultor", src: "/assets/images/consultor/presente.webp", alt: "Presenteie com Amakha Paris", width: 572, height: 331 },
];

export interface Post {
  id: string;
  image: string;
  title: string;
  excerpt: string;
  moreLabel: string;
}

export const posts: Post[] = [
  { id: "dermocosmeticos", image: "/assets/images/blog/dermocosmeticos.webp", title: "Agora é a vez dos dermocosméticos capilares", excerpt: "Rotina sistemática de cuidados com os cabelos é uma nova tendência de beleza Há alguns anos, vimos crescer a prática do skin care, rotina de cuidados com a pele do rosto...", moreLabel: "sobre dermocosméticos capilares" },
  { id: "bloom", image: "/assets/images/blog/bloom.webp", title: "Crie o seu perfume com Bloom Amakha Collection", excerpt: "Conheça o estojo de perfumes Bloom, lançamento mais recente da Amakha Paris, que, dentre tantos atributos singulares que possui, te permite fazer diferentes combinações de fragrâncias e criar sua assinatura pessoal...", moreLabel: "sobre a Bloom Amakha Collection" },
  { id: "personalidade", image: "/assets/images/blog/personalidade.webp", title: "Confiante ou poderosa? Teste sua personalidade e descocubra o seu tipo de perfume!", excerpt: "Desenvolvemos um teste rápido para você descobrir qual sua personalidade feminina: Poderosa, Confiante ou a combinação das duas...", moreLabel: "sobre o teste de personalidade" },
];

export interface Cause {
  id: string;
  image: string;
  title: string;
  text: string;
  tall?: boolean;
}

export const causes: Cause[] = [
  { id: "pontos-de-apoio", image: "/assets/images/causas/pontos-de-apoio.webp", title: "Pontos de Apoio", text: "Em todo o Brasil, você encontra Pontos de Apoio para adquirir os produtos. E você também pode ser o empreendedor de um deles.", tall: true },
  { id: "empreendedorismo", image: "/assets/images/causas/empreendedorismo.webp", title: "Empreendedorismo", text: "O Projeto Divas possibilita que as mulheres tenham total independência financeira com uma visão empreendedora." },
  { id: "amakha-social", image: "/assets/images/causas/amakha-social.webp", title: "Amakha Social", text: "Ajudar o próximo é e sempre será um dos pilares da Amakha Paris. O projeto social é vital para a nossa empresa." },
];

export const instagramPhotos = [
  { src: "/assets/images/instagram/foto-1.webp", alt: "Dia das crianças com Amakha Paris" },
  { src: "/assets/images/instagram/foto-2.webp", alt: "Cuide de você com a linha Athena" },
  { src: "/assets/images/instagram/foto-3.webp", alt: "Hidratação para toda a família" },
  { src: "/assets/images/instagram/foto-1.webp", alt: "Dia das crianças com Amakha Paris" },
  { src: "/assets/images/instagram/foto-2.webp", alt: "Cuide de você com a linha Athena" },
  { src: "/assets/images/instagram/foto-3.webp", alt: "Hidratação para toda a família" },
];

export interface FooterGroup {
  id: string;
  title: string;
  links: { label: string; href: string }[];
}

export const footerGroups: FooterGroup[] = [
  { id: "institucional", title: "Institucional", links: [{ label: "Quem Somos", href: "#causas" }, { label: "Mapa do Site", href: "#conteudo" }] },
  { id: "representante", title: "Representante", links: [{ label: "Já sou Consultor", href: "#consultor" }, { label: "Quero Ser Consultor", href: "#consultor" }, { label: "Encontre um Consultor", href: "#consultor" }] },
  { id: "ajuda", title: "Ajuda", links: [{ label: "Como comprar", href: "#vitrine-preferidos" }, { label: "Politica de Privacidade", href: "#rodape" }, { label: "Politica de Entrega", href: "#rodape" }, { label: "Trocas Devoluções/Reembolsos", href: "#rodape" }] },
];

export const paymentMethods = [
  { src: "/assets/images/pagamento/amex.svg", alt: "American Express" },
  { src: "/assets/images/pagamento/diners.svg", alt: "Diners Club" },
  { src: "/assets/images/pagamento/visa.svg", alt: "Visa" },
  { src: "/assets/images/pagamento/mastercard.svg", alt: "Mastercard" },
  { src: "/assets/images/pagamento/elo.svg", alt: "Elo" },
  { src: "/assets/images/pagamento/pix.svg", alt: "Pix" },
  { src: "/assets/images/pagamento/boleto.svg", alt: "Boleto bancário" },
];

export const FREE_SHIPPING_FROM = 599;
export const OFFER_DURATION = "10d 12h 25m 45s";
