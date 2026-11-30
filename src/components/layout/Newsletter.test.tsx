import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Newsletter } from "./Newsletter";

describe("Newsletter", () => {
  it("pede o nome quando o campo está vazio", async () => {
    render(<Newsletter />);
    await userEvent.click(screen.getByRole("button", { name: /Cadastrar/ }));
    expect(screen.getByRole("status")).toHaveTextContent("Digite seu nome para continuar.");
  });

  it("rejeita e-mail inválido", async () => {
    render(<Newsletter />);
    await userEvent.type(screen.getByLabelText("Nome"), "Erick");
    await userEvent.type(screen.getByLabelText("E-mail"), "nao-e-email");
    await userEvent.click(screen.getByRole("button", { name: /Cadastrar/ }));
    expect(screen.getByRole("status")).toHaveTextContent("Digite um e-mail válido.");
  });

  it("confirma o cadastro e limpa o formulário", async () => {
    render(<Newsletter />);
    await userEvent.type(screen.getByLabelText("Nome"), "Erick");
    await userEvent.type(screen.getByLabelText("E-mail"), "erick@exemplo.com");
    await userEvent.click(screen.getByRole("button", { name: /Cadastrar/ }));
    expect(screen.getByRole("status")).toHaveTextContent("Pronto, Erick!");
    expect(screen.getByLabelText("Nome")).toHaveValue("");
  });
});
