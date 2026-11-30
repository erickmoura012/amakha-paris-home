// Menu de categorias. O Figma não mostra o menu aberto; as colunas e links seguem
// a navegação real do site da Amakha Paris, para o menu não ficar com links falsos.

export interface MenuGroup {
  title: string;
  links: { label: string; href: string }[];
}

export interface MegaMenuCategory {
  kind: "mega";
  id: string;
  label: string;
  groups: MenuGroup[];
  banner: { src: string; alt: string };
}

export interface DropdownCategory {
  kind: "dropdown";
  id: string;
  label: string;
  icon: "people";
  links: { label: string; href: string; primary?: boolean }[];
}

export type NavCategory = MegaMenuCategory | DropdownCategory;

const link = (label: string, href: string) => ({ label, href });

export const categories: NavCategory[] = [
  {
    kind: "mega",
    id: "perfumaria",
    label: "Perfumaria",
    groups: [
      { title: "Perfumaria", links: [link("Perfume Feminino", "#vitrine-preferidos"), link("Perfume Masculino", "#vitrine-perfumes"), link("Lançamentos", "#lancamentos"), link("Kits para presente", "#vitrine-rotina"), link("Ver todos", "#vitrine-preferidos")] },
      { title: "Corpo e banho", links: [link("Body Splash", "#vitrine-rotina"), link("Hidratante", "#cronograma")] },
      { title: "Tamanho", links: [link("15ml", "#vitrine-perfumes"), link("100ml", "#vitrine-preferidos")] },
      { title: "Família olfativa", links: [link("Floral", "#vitrine-perfumes"), link("Chipre", "#vitrine-perfumes"), link("Amadeirado", "#vitrine-perfumes"), link("Cítrico", "#vitrine-perfumes"), link("Ambarado", "#vitrine-perfumes"), link("Fougère", "#vitrine-perfumes")] },
    ],
    banner: { src: "/assets/images/menu/perfumaria.webp", alt: "Perfumaria: encontre a sua assinatura perfeita" },
  },
  {
    kind: "mega",
    id: "cabelos",
    label: "Cabelos",
    groups: [
      { title: "Produtos", links: [link("Shampoo", "#lancamentos"), link("Condicionador", "#lancamentos"), link("Finalizadores", "#lancamentos"), link("Máscaras e Tratamentos", "#cronograma"), link("Perfume para Cabelo", "#lancamentos"), link("Ver todos", "#lancamentos")] },
      { title: "Linha de produtos", links: [link("Mel Capilar", "#lancamentos"), link("Magic Repair", "#lancamentos"), link("Magic Curly", "#lancamentos")] },
    ],
    banner: { src: "/assets/images/menu/cabelos.webp", alt: "Encontre o seu cronograma capilar com a linha Mel Capilar" },
  },
  {
    kind: "mega",
    id: "corpo",
    label: "Corpo e banho",
    groups: [
      { title: "Produtos", links: [link("Creme Hidratante", "#cronograma"), link("Desodorante", "#cronograma"), link("Esfoliante Corporal", "#cronograma"), link("Sabonete", "#cronograma"), link("Creme Dental", "#cronograma")] },
      { title: "Cuidados", links: [link("Cuidado Íntimo", "#cronograma"), link("Gel Massageador", "#cronograma"), link("Para Homem", "#vitrine-perfumes")] },
    ],
    banner: { src: "/assets/images/menu/linha-arabe.webp", alt: "Perfumaria Árabe: descubra uma experiência rara, intensa e inesquecível" },
  },
  {
    kind: "mega",
    id: "rosto",
    label: "Rosto",
    groups: [
      { title: "Skin care", links: [link("Creme Anti-idade", "#cronograma"), link("Clareador de Pele", "#cronograma"), link("Máscara de Limpeza Facial", "#cronograma"), link("Sabonete Facial", "#cronograma")] },
    ],
    banner: { src: "/assets/images/menu/mais-vendidos.webp", alt: "Conheça os perfumes mais desejados" },
  },
  {
    kind: "mega",
    id: "nutricional",
    label: "Nutricional",
    groups: [
      { title: "Suplementos", links: [link("Suplemento Alimentar", "#cronograma"), link("Para Imunidade", "#cronograma"), link("Para Emagrecer", "#cronograma"), link("Para Beleza", "#cronograma")] },
    ],
    banner: { src: "/assets/images/menu/presentes.webp", alt: "Acerte no presente" },
  },
  {
    kind: "dropdown",
    id: "revenda",
    label: "Revenda",
    icon: "people",
    links: [
      { label: "Quero ser Consultor", href: "#consultor", primary: true },
      { label: "Já sou Consultor", href: "#consultor" },
      { label: "Encontre um Consultor", href: "#consultor" },
      { label: "Criar Minha Loja Online", href: "#consultor" },
    ],
  },
];
