import { describe, expect, it } from "vitest";
import { splitTime } from "./useCountdown";
import { itemsPerPage, pageCountOf } from "./useCarousel";

describe("splitTime", () => {
  it("separa o tempo restante em dias, horas, minutos e segundos", () => {
    const ms = 2 * 86_400_000 + 12 * 3_600_000 + 25 * 60_000 + 45_000;
    expect(splitTime(ms)).toEqual({ days: 2, hours: 12, minutes: 25, seconds: 45 });
  });
  it("nunca fica negativo depois do prazo", () => {
    expect(splitTime(-5000)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  });
});

describe("paginação do carrossel", () => {
  it("conta itens inteiros que cabem na faixa, considerando o espaço entre eles", () => {
    // 5 cards de 226px com 9px de espaço cabem em 1168px (1166 ocupados)
    expect(itemsPerPage(1168, 226, 9)).toBe(5);
    // no celular (343px úteis) cabe 1 card
    expect(itemsPerPage(343, 226, 12)).toBe(1);
  });
  it("não cria página fantasma por arredondamento", () => {
    expect(pageCountOf(20, 5)).toBe(4);
    expect(pageCountOf(20, 1)).toBe(20);
    expect(pageCountOf(0, 5)).toBe(1);
  });
});
