import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, beforeEach } from "vitest";
import { catalog } from "@/data/products";
import { CartProvider, useCart } from "@/store/CartProvider";
import { WishlistProvider } from "@/store/WishlistProvider";
import { ProductCard } from "./ProductCard";

function CartCount() {
  const { count } = useCart();
  return <output data-testid="count">{count}</output>;
}

function renderCard() {
  return render(
    <CartProvider>
      <WishlistProvider>
        <ProductCard product={catalog[1]} />
        <CartCount />
      </WishlistProvider>
    </CartProvider>,
  );
}

describe("ProductCard", () => {
  beforeEach(() => localStorage.clear());

  it("mostra nome, preços e selo de desconto calculado", () => {
    renderCard();
    expect(screen.getByRole("heading", { name: /Fortune/ })).toBeInTheDocument();
    expect(screen.getByText("25%")).toBeInTheDocument();
    expect(screen.getByText(/R\$\s150/)).toBeInTheDocument();
    expect(screen.getByText(/12x R\$\s12,50 sem juros/)).toBeInTheDocument();
  });

  it("adiciona ao carrinho ao clicar em Comprar", async () => {
    renderCard();
    await userEvent.click(screen.getByRole("button", { name: /Comprar/ }));
    expect(screen.getByTestId("count")).toHaveTextContent("1");
    expect(JSON.parse(localStorage.getItem("amakha:carrinho")!)).toEqual([{ id: "fortune-100", quantity: 1 }]);
  });

  it("alterna o favorito e expõe o estado por aria-pressed", async () => {
    renderCard();
    const heart = screen.getByRole("button", { name: /Favoritar/ });
    expect(heart).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(heart);
    expect(heart).toHaveAttribute("aria-pressed", "true");
  });
});
