import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "../pages/Home.tsx";

describe("Home", () => {
  it("Deve renderizar o Header", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );
    expect(screen.getByText(/fly.id/i)).toBeInTheDocument();
    //expect(screen.getByText(/flyid/i)).toBeInTheDocument();
    expect(screen.getByRole("combobox")).toBeInTheDocument();
    expect(screen.getByRole("button")).toBeInTheDocument();
    //expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByTestId("LanguageIcon")).toBeInTheDocument();
  });

  it("Deve renderizar uma mensagem de boas vindas ao usuário", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );
    expect(screen.getByTestId("welcome-message")).toBeInTheDocument();
  });
});
