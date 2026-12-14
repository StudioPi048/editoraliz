import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { selectBooks, guideSuggestions } from "@/lib/catalog-search";
import { allBooks } from "@/data/catalog";
import { editorial } from "@/data/editorial";
import CatalogSection from "@/components/CatalogSection";
import Comparison from "@/components/Comparison";
import BookDetail from "@/pages/BookDetail";

describe("Local catalogue rules", () => {
  it("recognizes accents and flexible word order", () => {
    expect(selectBooks("esmeralda tabua", "", "editorial").map(book => book.id)).toEqual(["vladimir-tabua-esmeralda"]);
    expect(selectBooks("fé lê", "", "editorial").map(book => book.id)).toEqual(["fe-com-le"]);
  });
  it("recognizes exact ISBN and P&B", () => {
    expect(selectBooks("9786597601332", "", "editorial")[0].id).toBe("irma-clecy");
    expect(selectBooks("P&B", "", "editorial").map(book => book.id)).toEqual(["livro-da-vida-pb"]);
  });
  it("searches only available authors and themes", () => {
    editorial["irma-clecy"] = { author: "Autoria de teste", themes: ["Tema de teste"] };
    try { expect(selectBooks("teste autoria", "Tema de teste", "editorial").map(book => book.id)).toEqual(["irma-clecy"]); }
    finally { delete editorial["irma-clecy"]; }
  });
  it("keeps editorial order and orders by numerical price", () => {
    expect(selectBooks("", "", "editorial").map(book => book.id)).toEqual(allBooks.map(book => book.id));
    expect(selectBooks("", "", "preco").slice(0, 3).map(book => book.priceCents)).toEqual([4500, 4990, 5501]);
    expect(selectBooks("", "", "titulo").map(book => book.title)).toEqual(allBooks.map(book => book.title).sort((a,b) => a.localeCompare(b,"pt-BR")));
  });
  it("prefers the colored edition as family guide starting point", () => {
    expect(guideSuggestions(1, "explorar")[0].id).toBe("livro-da-vida-colorido");
  });
  it("uses the second preference to change the guide starting point", () => {
    expect(guideSuggestions(0, "comparar")[0].id).toBe("vladimir-tabua-esmeralda");
    expect(guideSuggestions(2, "comparar")[0].id).toBe("ato-simbolico");
  });
});

describe("Bookstore interactions", () => {
  it("loads URL search and clears an empty search", () => {
    render(<MemoryRouter initialEntries={["/?q=nenhumresultado"]}><CatalogSection /></MemoryRouter>);
    expect(screen.getByRole("heading", { name: "Nenhuma obra encontrada" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^Limpar busca$/ }));
    expect(screen.getByRole("list", { name: "Obras do catálogo" }).children).toHaveLength(14);
  });
  it("opens a detail page and returns to the filtered catalogue", () => {
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    render(<MemoryRouter initialEntries={["/?q=clecy"]}><Routes><Route path="/" element={<CatalogSection />} /><Route path="/livros/:id" element={<BookDetail />} /></Routes></MemoryRouter>);
    fireEvent.click(screen.getByRole("link", { name: /^Ver detalhes: Irmã Clecy: A mãe dos migrantes$/ }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Irmã Clecy: A mãe dos migrantes");
    fireEvent.click(screen.getByRole("button", { name: "Voltar ao catálogo" }));
    expect(screen.getByRole("searchbox")).toHaveValue("clecy");
    expect(screen.getByRole("list", { name: "Obras do catálogo" }).children).toHaveLength(1);
  });
  it("handles invalid IDs without presenting invented records", () => {
    render(<MemoryRouter initialEntries={["/livros/invalido"]}><Routes><Route path="/livros/:id" element={<BookDetail />} /></Routes></MemoryRouter>);
    expect(screen.getByRole("heading", { name: "Livro não encontrado" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Explorar catálogo" })).toHaveAttribute("href", "/#catalogo");
  });
  it("shows an accessible comparison with distinct original offers and closes on Escape", () => {
    render(<MemoryRouter><Comparison /></MemoryRouter>);
    const trigger = screen.getByRole("button", { name: "Comparar O Livro da Vida" });
    fireEvent.click(trigger);
    const dialog = screen.getByRole("dialog", { name: "Compare as duas versões" });
    expect(dialog).toHaveAccessibleDescription(/O Livro da Vida: P&B e colorido/);
    expect(within(dialog).getByRole("link", { name: "Comprar na Hotmart: O Livro da Vida (P&B)" })).toHaveAttribute("href", allBooks.find(book => book.id === "livro-da-vida-pb")!.link);
    expect(within(dialog).getByRole("link", { name: "Comprar na Um Livro: O Livro da Vida (Colorido)" })).toHaveAttribute("href", allBooks.find(book => book.id === "livro-da-vida-colorido")!.link);
    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
