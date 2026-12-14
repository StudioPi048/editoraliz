import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { selectBooks, guideSuggestions, relatedBooks } from "@/lib/catalog-search";
import { allBooks } from "@/data/catalog";
import { editorial } from "@/data/editorial";
import CatalogSection from "@/components/CatalogSection";
import Comparison from "@/components/Comparison";
import ProductImageDialog from "@/components/ProductImageDialog";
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
  it("finds verified authors, theme names and all twelve ISBNs", () => {
    expect(selectBooks("Claudia", "", "editorial")[0].id).toBe("vladimir-tabua-esmeralda");
    expect(selectBooks("Ninete", "", "editorial")[0].id).toBe("ato-simbolico");
    const physical = allBooks.filter(book => book.isbn);
    expect(physical).toHaveLength(12);
    physical.forEach(book => expect(selectBooks(book.isbn!, "", "editorial").map(item => item.id)).toEqual([book.id]));
    expect(selectBooks("memoria familia", "", "editorial").length).toBeGreaterThan(1);
    expect(selectBooks("", "relacoes-trabalho", "editorial").map(book => book.id)).toEqual(["caminho-individual", "tecendo-vida-organizacoes"]);
  });
  it("omits disputed pages and assigns affinity only through shared themes", () => {
    expect(editorial["codigo-sagrado-dentes"].pages).toBeUndefined();
    expect(editorial["tecendo-vida-crianca"].pages).toBeUndefined();
    expect(editorial["livro-da-vida-pb"].pages).toBeUndefined();
    expect(editorial["livro-da-vida-colorido"].pages).toBe(168);
    expect(relatedBooks("ato-simbolico").map(item => ({ id: item.book.id, shared: item.shared }))).toEqual([{ id: "codigo-sagrado-dentes", shared: ["psicogenealogia", "espiritualidade"] }, { id: "fe-com-le", shared: ["espiritualidade"] }]);
  });
  it("keeps editorial order and orders by numerical price", () => {
    expect(selectBooks("", "", "editorial").map(book => book.id)).toEqual(allBooks.map(book => book.id));
    expect(selectBooks("", "", "preco").slice(0, 3).map(book => book.priceCents)).toEqual([4500, 4990, 5990]);
    expect(selectBooks("", "", "titulo").map(book => book.title)).toEqual(allBooks.map(book => book.title).sort((a,b) => a.localeCompare(b,"pt-BR")));
  });
  it("offers verified family reading paths", () => {
    expect(guideSuggestions(0, "memorias").map(book => book.id)).toEqual(["livro-da-vida-colorido", "livro-da-vida-pb", "irma-clecy"]);
    expect(guideSuggestions(0, "geracoes").map(book => book.id)).toEqual(["tecendo-vida-crianca", "sentido-gestacional", "livro-da-vida-colorido"]);
    expect(guideSuggestions(0, "trajetoria")[0].id).toBe("irma-clecy");
  });
  it("distinguishes real life, fiction and topic preferences", () => {
    expect(guideSuggestions(1, "reais").map(book => book.id)).toEqual(["irma-clecy", "caminho-individual"]);
    expect(guideSuggestions(1, "ficcao")[0].id).toBe("vladimir-tabua-esmeralda");
    expect(guideSuggestions(2, "psicogenealogia")[0].id).toBe("manual-psicogenealogia");
    expect(guideSuggestions(2, "espiritualidade")[0].id).toBe("ato-simbolico");
    expect(guideSuggestions(2, "nomes")[0].id).toBe("raizes-do-nome");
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
    fireEvent.click(screen.getByRole("link", { name: "Voltar ao catálogo" }));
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
    expect(dialog).toHaveAccessibleDescription(/Compare O Livro da Vida em preto e branco e colorido/);
    expect(within(dialog).getByRole("link", { name: "Comprar na Hotmart: O Livro da Vida (P&B)" })).toHaveAttribute("href", allBooks.find(book => book.id === "livro-da-vida-pb")!.link);
    expect(within(dialog).getByRole("link", { name: "Comprar na Um Livro: O Livro da Vida (Colorido)" })).toHaveAttribute("href", allBooks.find(book => book.id === "livro-da-vida-colorido")!.link);
    const pb = within(dialog).getByRole("heading", { name: "O Livro da Vida (P&B)" }).parentElement!;
    const color = within(dialog).getByRole("heading", { name: "O Livro da Vida (Colorido)" }).parentElement!;
    expect(within(pb).queryByText("Páginas")).not.toBeInTheDocument();
    expect(within(pb).getByText("Livro físico")).toBeInTheDocument();
    expect(within(color).getByText("168")).toBeInTheDocument();
    expect(within(color).getByText("Capa comum")).toBeInTheDocument();
    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
  it("opens the promotional image without claiming an interior preview", () => {
    render(<ProductImageDialog image="/test-image.webp" title="Cartas Alfabeto do Divino" />);
    fireEvent.click(screen.getByRole("button", { name: "Ampliar imagem do produto" }));
    const dialog = screen.getByRole("dialog", { name: "Imagem do produto" });
    expect(dialog).toHaveAccessibleDescription(/Não é uma prévia do conteúdo interno/);
    expect(within(dialog).getByRole("img")).toHaveAttribute("src", "/test-image.webp");
    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

});
