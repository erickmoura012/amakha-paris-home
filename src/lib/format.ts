// Formatação de dinheiro em pt-BR. "R$ 320" quando é inteiro, "R$ 18,75" quando tem centavos.
const withCents = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const noCents = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

export function formatPrice(value: number): string {
  return Number.isInteger(value) ? noCents.format(value) : withCents.format(value);
}

export function formatInstallments(value: number, times = 12): string {
  return `${times}x ${withCents.format(value / times)} sem juros`;
}

/** "Romântico" -> "romantico": compara sem acento e sem maiúsculas. */
export function normalize(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

/** "2d 12h 25m 45s" -> milissegundos. */
const UNIT_MS: Record<string, number> = { d: 86_400_000, h: 3_600_000, m: 60_000, s: 1_000 };

export function parseDuration(text: string): number {
  return [...text.matchAll(/(\d+)\s*([dhms])/g)].reduce((total, [, value, unit]) => total + Number(value) * UNIT_MS[unit], 0);
}

export const pad = (value: number): string => String(value).padStart(2, "0");
