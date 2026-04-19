import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "../App.tsx";

describe("App", () => {
  it("Deve renderizar o Header", () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByText(/fly.id/i)).toBeInTheDocument();
    //expect(screen.getByText(/flyid/i)).toBeInTheDocument();
    expect(screen.getByRole("combobox")).toBeInTheDocument();
    //expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByTestId("LanguageIcon")).toBeInTheDocument();
  });

  it("Deve renderizar os componentes de Login", () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByText(/Entrar/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Senha/i)).toBeInTheDocument();
    //expect(screen.getByText(/Sair/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /ENVIAR/i })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /ESQUECI MINHA SENHA/i }),
    ).toBeInTheDocument();
    //expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByTestId("LanguageIcon"));
  });
});
