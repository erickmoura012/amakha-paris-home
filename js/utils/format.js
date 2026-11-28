// Formatação de dinheiro em pt-BR. "R$ 320" quando é inteiro, "R$ 18,75" quando tem centavos.
const withCents = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const noCents = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

export function formatPrice(value) {
  return Number.isInteger(value) ? noCents.format(value) : withCents.format(value);
}

export function formatInstallments(value, times = 12) {
  return `${times}x ${withCents.format(value / times)} sem juros`;
}
