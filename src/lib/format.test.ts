import { describe, expect, it } from "vitest";
import { formatInstallments, formatPrice, normalize, pad, parseDuration } from "./format";

// O Intl usa espaço não separável entre "R$" e o número
const nbsp = " ";

describe("formatPrice", () => {
  it("omite centavos em valores inteiros", () => {
    expect(formatPrice(320)).toBe(`R$${nbsp}320`);
  });
  it("mostra centavos quando há fração", () => {
    expect(formatPrice(18.75)).toBe(`R$${nbsp}18,75`);
  });
});

describe("formatInstallments", () => {
  it("divide em 12 vezes sem juros", () => {
    expect(formatInstallments(355)).toBe(`12x R$${nbsp}29,58 sem juros`);
  });
});

describe("normalize", () => {
  it("ignora acentos e maiúsculas", () => {
    expect(normalize("Romântico")).toBe("romantico");
    expect(normalize("ÁGUA")).toBe("agua");
  });
});

describe("parseDuration", () => {
  it("converte dias, horas, minutos e segundos em milissegundos", () => {
    expect(parseDuration("1d 2h 3m 4s")).toBe(86_400_000 + 2 * 3_600_000 + 3 * 60_000 + 4_000);
  });
  it("aceita partes faltando", () => {
    expect(parseDuration("45s")).toBe(45_000);
  });
});

describe("pad", () => {
  it("completa com zero à esquerda", () => {
    expect(pad(5)).toBe("05");
    expect(pad(12)).toBe("12");
  });
});
