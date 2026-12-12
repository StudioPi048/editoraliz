import { render, screen, within } from "@testing-library/react";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

import CatalogSection from "@/components/CatalogSection";

beforeAll(() => {
  vi.stubGlobal("IntersectionObserver", class {
    observe() {}
    unobserve() {}
    disconnect() {}
  });
});

afterAll(() => {
  vi.unstubAllGlobals();
});

const newBooks = [
  {
    title: "Vladimir e a Tábua de Esmeralda",
    link: "https://loja.umlivro.com.br/vladimir-e-a-tabua-de-esmeralda--autoconhecimento--relacionamento-e-transicao-de-carreira-sob-a-otica-da-psicogenealogi-8507665/p",
  },
  {
    title: "Irmã Clecy: A mãe dos migrantes",
    link: "https://loja.umlivro.com.br/irma-clecy--a-mae-dos-migrantes-8515869/p",
  },
];

describe("CatalogSection", () => {
  it("lists both new books first with their exact store links", () => {
    render(<CatalogSection />);

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(14);
    newBooks.forEach((book, index) => {
      expect(within(links[index]).getByRole("heading")).toHaveTextContent(book.title);
      expect(links[index]).toHaveAttribute("href", book.link);
    });
  });

  it("shows the store label instead of a price only on the two new cards", () => {
    render(<CatalogSection />);

    const links = screen.getAllByRole("link");
    expect(screen.getAllByText("Ver na Um Livro")).toHaveLength(2);
    newBooks.forEach((book, index) => {
      expect(within(links[index]).getByText("Ver na Um Livro")).toBeInTheDocument();
      expect(within(links[index]).queryByText(/^R\$/)).not.toBeInTheDocument();
      expect(screen.getByAltText(book.title)).toHaveClass("object-contain");
    });
    expect(screen.getByAltText("O Código Sagrado dos Dentes")).toHaveClass("object-cover");
  });
});
