import { useEffect, useRef, useState, type FormEvent } from "react";
import { cn } from "@/lib/cn";

type Feedback = { type: "error" | "success"; text: string } | null;
const SUCCESS_VISIBLE_MS = 5000;

const input = "h-10 rounded border-0 bg-white px-4 py-1 font-alt text-sm font-light text-black placeholder:text-gray-550 max-lg:w-full";

/** Formulário da newsletter: valida no front e simula o envio (não há backend neste teste). */
export function Newsletter() {
  const [feedback, setFeedback] = useState<Feedback>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // A confirmação some sozinha; erros ficam até a pessoa corrigir
  useEffect(() => {
    if (feedback?.type !== "success") return;
    const timer = setTimeout(() => setFeedback(null), SUCCESS_VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [feedback]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const name = (form.elements.namedItem("nome") as HTMLInputElement);
    const email = (form.elements.namedItem("email") as HTMLInputElement);

    if (!name.value.trim()) {
      setFeedback({ type: "error", text: "Digite seu nome para continuar." });
      name.focus();
      return;
    }
    if (!email.checkValidity()) {
      setFeedback({ type: "error", text: "Digite um e-mail válido." });
      email.focus();
      return;
    }
    setFeedback({ type: "success", text: `Pronto, ${name.value.trim()}! Você vai receber nossas novidades em ${email.value.trim()}.` });
    form.reset();
  };

  return (
    <section aria-labelledby="newsletter-titulo" className="relative overflow-hidden bg-linear-to-r from-gray-950 to-gray-680 px-14 py-8 text-white max-lg:px-4 max-lg:py-6">
      {/* Faixa diagonal mais clara no canto direito, como no layout */}
      <span aria-hidden="true" className="pointer-events-none absolute -top-[40%] -right-[120px] h-[180%] w-[416px] rotate-[18deg] bg-linear-to-b from-gray-450 to-gray-650 opacity-35 shadow-[0_-4px_16px_rgb(0_0_0/0.55)] max-lg:hidden" />
      <div className="relative flex flex-col gap-2">
        <h2 id="newsletter-titulo" className="text-[26px] font-bold max-lg:text-xl">Aceita receber nossas ofertas e conteúdos exclusivos?</h2>
        <p className="text-base">Saiba também das promoções em primeira mão</p>
        <form ref={formRef} noValidate onSubmit={onSubmit} className="flex flex-wrap gap-2">
          <label htmlFor="newsletter-nome" className="sr-only">Nome</label>
          <input id="newsletter-nome" name="nome" type="text" placeholder="Nome" autoComplete="given-name" required className={cn(input, "w-[141px]")} />
          <label htmlFor="newsletter-email" className="sr-only">E-mail</label>
          <input id="newsletter-email" name="email" type="email" placeholder="Digite seu e-mail" autoComplete="email" required className={cn(input, "w-[293px]")} />
          <button type="submit" className="h-10 w-[178px] rounded bg-yellow font-alt text-lg font-semibold text-black uppercase transition-[filter] duration-(--duration-fast) hover:brightness-95 max-lg:w-full">
            Cadastrar
          </button>
          <p role="status" aria-live="polite" className={cn("min-h-[1.3em] text-sm", feedback?.type === "error" && "text-error-light", feedback?.type === "success" && "text-yellow")}>
            {feedback?.text}
          </p>
        </form>
      </div>
    </section>
  );
}
