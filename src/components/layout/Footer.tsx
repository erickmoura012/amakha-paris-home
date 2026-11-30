import { useState } from "react";
import { footerGroups, paymentMethods, type FooterGroup } from "@/data/content";
import { DESKTOP_QUERY, useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Newsletter } from "./Newsletter";

const socialLinks: { icon: IconName; label: string; href: string; w: number; h: number }[] = [
  { icon: "facebook", label: "Facebook", href: "https://www.facebook.com/amakhaoficial", w: 10, h: 20 },
  { icon: "youtube", label: "YouTube", href: "https://www.youtube.com/@amakhaoficial", w: 18, h: 13 },
  { icon: "instagram", label: "Instagram", href: "https://www.instagram.com/amakhaoficial", w: 18, h: 18 },
];

interface GroupProps {
  id: string;
  title: string;
  open: boolean;
  onToggle: () => void;
  tight?: boolean;
  children: React.ReactNode;
}

/** Coluna do rodapé. No celular o título vira botão de acordeão (+/−); no desktop é só texto. */
function FooterNav({ id, title, open, onToggle, tight, children }: GroupProps) {
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const expanded = isDesktop || open;
  return (
    <nav aria-labelledby={`footer-${id}`} className="max-lg:border-t max-lg:border-black">
      <h3 className="mb-2 text-base font-medium uppercase max-lg:mb-0">
        <button
          type="button"
          id={`footer-${id}`}
          aria-expanded={expanded}
          aria-controls={`footer-${id}-lista`}
          onClick={() => !isDesktop && onToggle()}
          className="flex w-full items-center justify-between text-left uppercase max-lg:min-h-14 max-lg:py-4 max-lg:font-semibold lg:cursor-default"
        >
          {title}
          <span aria-hidden="true" className="relative hidden size-3.5 shrink-0 max-lg:block">
            <span className="absolute top-1/2 left-0 h-[3px] w-3.5 -translate-y-1/2 bg-current" />
            <span className={cn("absolute top-1/2 left-0 h-[3px] w-3.5 -translate-y-1/2 bg-current transition-[transform,opacity] duration-(--duration-base)", expanded ? "rotate-0 opacity-0" : "rotate-90")} />
          </span>
        </button>
      </h3>
      <div
        id={`footer-${id}-lista`}
        className={cn(
          "max-lg:overflow-hidden max-lg:transition-[max-height,padding] max-lg:duration-(--duration-base)",
          expanded ? "max-lg:max-h-[400px] max-lg:pt-1 max-lg:pb-5" : "max-lg:max-h-0",
          tight ? "leading-[27px] whitespace-nowrap" : "flex flex-col gap-2 text-sm leading-[18px]",
          "text-sm",
        )}
      >
        {children}
      </div>
    </nav>
  );
}

function LinkList({ group }: { group: FooterGroup }) {
  return (
    <ul className={cn("flex flex-col max-lg:pl-4", group.id === "ajuda" ? "gap-0" : "gap-2")}>
      {group.links.map((item) => (
        <li key={item.label}><a href={item.href} className="hover:underline">{item.label}</a></li>
      ))}
    </ul>
  );
}

const contactIcon = "size-6 shrink-0 text-ink";

export function Footer() {
  const [openId, setOpenId] = useState<string | null>(null);
  const toggle = (id: string) => setOpenId((current) => (current === id ? null : id));

  return (
    <footer id="rodape" className="mt-7 bg-gray-300 px-14 pt-8 pb-16 max-lg:px-4 lg:max-xl:px-6">
      <div className="mx-auto max-w-[1168px]">
        <Newsletter />

        <hr className="my-[35px] border-0 border-t border-gray-500" />

        <div className="grid grid-cols-[repeat(5,218px)] gap-5 max-lg:flex max-lg:flex-col max-lg:gap-0 lg:max-xl:grid-cols-[repeat(5,minmax(0,1fr))]">
          <div className="flex flex-col items-center gap-[18px] max-lg:-order-2 max-lg:mb-6 max-lg:items-start">
            <img src="/assets/images/logo-amakha-rodape.svg" alt="Amakha Paris" width={115} height={74} loading="lazy" />
            <ul aria-label="Redes sociais" className="flex gap-1">
              {socialLinks.map((social) => (
                <li key={social.icon}>
                  <a href={social.href} target="_blank" rel="noopener" className="flex size-[38px] items-center justify-center rounded-full transition-colors duration-(--duration-fast) hover:bg-yellow">
                    <Icon name={social.icon} width={social.w} height={social.h} />
                    <span className="sr-only">{social.label} (abre em nova aba)</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex max-w-[202px] flex-col gap-2 text-xs leading-4">
              <p>O nome Amakha tem origem no idioma Zulu, uma das 11 línguas oficiais da África do Sul, e significa perfume, essência. Esse nome foi escolhido pela origem desse idioma, que..</p>
              <a href="#causas" className="text-sm hover:underline">Ver mais</a>
            </div>
          </div>

          {/* No celular o grupo "solta" os filhos (display: contents) para o selo ficar entre a marca e o acordeão */}
          <div className="flex flex-col gap-5 max-lg:contents">
            {footerGroups.slice(0, 2).map((group) => (
              <FooterNav key={group.id} id={group.id} title={group.title} open={openId === group.id} onToggle={() => toggle(group.id)}>
                <LinkList group={group} />
              </FooterNav>
            ))}
            <picture className="max-lg:-order-1 max-lg:mb-6">
              <source media="(max-width: 1023px)" srcSet="/assets/images/selo-qualidade-mobile.png" width={328} height={41} />
              <img src="/assets/images/selo-qualidade.webp" alt="Selo Premium Quality Internacional" width={72} height={72} loading="lazy" className="max-lg:w-[328px] max-lg:max-w-full" />
            </picture>
          </div>

          <FooterNav id="ajuda" title="Ajuda" tight open={openId === "ajuda"} onToggle={() => toggle("ajuda")}>
            <LinkList group={footerGroups[2]} />
          </FooterNav>

          <FooterNav id="atendimento" title="Atendimento" open={openId === "atendimento"} onToggle={() => toggle("atendimento")}>
            <ul className="flex flex-col gap-2 font-alt leading-[1.3] max-lg:pl-4">
              <li className="flex items-start gap-2.5">
                <Icon name="call" className={cn(contactIcon, "mt-[5px]")} />
                <span><a href="tel:+551123888203">(11) 2388-8203</a><small className="block text-xs">(custo de ligação local)</small></span>
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="sms" className={contactIcon} />
                <a href="mailto:suporte@amakhaparis.com.br" className="font-sans text-xs leading-[1.94] break-all">suporte@amakhaparis.com.br</a>
              </li>
            </ul>
          </FooterNav>

          <FooterNav id="onde-estamos" title="Onde estamos" open={openId === "onde-estamos"} onToggle={() => toggle("onde-estamos")}>
            <ul className="flex flex-col gap-2 font-alt leading-[1.3] max-lg:pl-4">
              {[
                { icon: "location" as IconName, title: "Sede:", line1: " R. do Sacramento, 522", line2: "São Bernardo do Campo – SP 09640-000" },
                { icon: "location-tick" as IconName, title: "Filial Manaus:", line2: "Pc Chile, Nº 80 – Adrianópolis" },
                { icon: "location-tick" as IconName, title: "Filial Belém:", line2: "Av Nazaré, Nº 731 – Nazaré" },
              ].map((place) => (
                <li key={place.title} className="flex items-start gap-2.5">
                  <Icon name={place.icon} className={contactIcon} />
                  <address className="tracking-[-0.45px] whitespace-nowrap">
                    <strong>{place.title}</strong>{place.line1}
                    <small className="block text-xs tracking-normal whitespace-normal">{place.line2}</small>
                  </address>
                </li>
              ))}
            </ul>
          </FooterNav>
        </div>

        <hr className="mt-9 mb-[35px] border-0 border-t border-gray-500 max-lg:mt-0" />

        <div className="flex h-[34px] items-start justify-between gap-9 max-lg:h-auto max-lg:flex-col">
          <div className="mt-[5px] flex h-6 items-center gap-4 max-lg:flex-wrap">
            <p className="font-alt text-base font-medium uppercase">Formas de pagamento:</p>
            <ul className="flex gap-4">
              {paymentMethods.map((method) => (
                <li key={method.alt}><img src={method.src} alt={method.alt} width={34} height={24} loading="lazy" className="h-6" /></li>
              ))}
            </ul>
          </div>
          <img src="/assets/images/logos-wicomm-vtex.svg" alt="Desenvolvido por Wicomm. Plataforma VTEX." width={150} height={35} loading="lazy" />
        </div>
      </div>
    </footer>
  );
}
