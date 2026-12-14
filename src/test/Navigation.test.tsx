import { fireEvent, render, screen, within, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import Index from "@/pages/Index";
import BookDetail from "@/pages/BookDetail";
import CatalogSection from "@/components/CatalogSection";
import { selectBooks } from "@/lib/catalog-search";
import { applyBookHead } from "@/lib/book-head";
import homeHtml from "../../index.html?raw";
import { renderBookHead, publicBookUrl } from "@/lib/book-sharing";
import { allBooks } from "@/data/catalog";

Object.defineProperty(Element.prototype, "scrollIntoView", { configurable: true, value: vi.fn() });

function Inspector() {
  const location = useLocation(), navigate = useNavigate();
  return <><span data-testid="url">{location.pathname}{location.search}{location.hash}</span><button onClick={() => navigate(-1)}>Historique précédent</button></>;
}
function View({ entries = ["/?q=vida&tema=memoria-familia&formato=livro#catalogo"] }: { entries?: any[] }) {
  return <MemoryRouter initialEntries={entries}><Inspector /><Routes><Route path="/" element={<Index />} /><Route path="/livros/:id" element={<BookDetail />} /><Route path="/livros/:id/index.html" element={<BookDetail />} /></Routes></MemoryRouter>;
}

describe("Navigation regressions", () => {
  it("replaces typing, format, sort and reset while retaining hash and other URL fields", () => {
    render(<MemoryRouter initialEntries={["/?q=anterior#guia", "/?tema=memoria-familia&extra=keep#catalogo"]} initialIndex={1}><Inspector /><CatalogSection /></MemoryRouter>);
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "vida" } });
    expect(screen.getByTestId("url")).toHaveTextContent("/?tema=memoria-familia&extra=keep&q=vida#catalogo");
    fireEvent.change(screen.getByLabelText("Formato"), { target: { value: "livro" } });
    fireEvent.change(screen.getByLabelText("Ordenar por"), { target: { value: "preco" } });
    expect(screen.getByTestId("url").textContent).toContain("formato=livro&ordem=preco#catalogo");
    fireEvent.click(screen.getByRole("button", { name: "Limpar filtros" }));
    expect(screen.getByTestId("url")).toHaveTextContent("/?extra=keep#catalogo");
    fireEvent.click(screen.getByRole("button", { name: "Historique précédent" }));
    expect(screen.getByTestId("url")).toHaveTextContent("/?q=anterior#guia");
  });
  it("filters baralho without duplicating commerce", () => {
    expect(selectBooks("", "", "editorial", "baralho").map(book => book.id)).toEqual(["alfabeto-divino"]);
    expect(selectBooks("", "", "editorial", "livro")).toHaveLength(13);
  });
  it("preserves every search field through principal navigation", () => {
    vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(() => {});
    render(<View entries={["/?q=vida&tema=memoria-familia&ordem=preco&formato=livro#catalogo"]} />);
    fireEvent.click(within(screen.getByRole("navigation", { name: "Principal" })).getByRole("link", { name: "Guia de leitura" }));
    expect(screen.getByTestId("url")).toHaveTextContent("/?q=vida&tema=memoria-familia&ordem=preco&formato=livro#guia");
  });
  it("returns explicitly from comparison through a second detail to original filters and focus", async () => {
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    render(<View />);
    fireEvent.click(screen.getByRole("button", { name: "Comparar O Livro da Vida" }));
    fireEvent.click(within(screen.getByRole("dialog")).getByRole("link", { name: "Ver ficha de O Livro da Vida (P&B)" }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveFocus();
    fireEvent.click(screen.getByRole("button", { name: "Comparar O Livro da Vida" }));
    fireEvent.click(within(screen.getByRole("dialog")).getByRole("link", { name: "Ver ficha de O Livro da Vida (Colorido)" }));
    const back = screen.getByRole("link", { name: "Voltar ao catálogo" });
    expect(back).toHaveAttribute("href", "/?q=vida&tema=memoria-familia&formato=livro#catalogo");
    fireEvent.click(back);
    expect(screen.getByTestId("url")).toHaveTextContent("/?q=vida&tema=memoria-familia&formato=livro#catalogo");
    await waitFor(() => expect(screen.getByRole("button", { name: "Comparar O Livro da Vida" })).toHaveFocus());
  });
  it("restores a persisted source snapshot without a singleton", async () => {
    const scroll = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    const origin = { url: "/?q=clecy#catalogo", focusId: "detalhes-irma-clecy", scrollY: 642 };
    render(<View entries={[{ pathname: "/livros/irma-clecy", state: { catalogOrigin: origin } }]} />);
    fireEvent.click(screen.getByRole("link", { name: "Voltar ao catálogo" }));
    await waitFor(() => expect(within(screen.getByRole("region", { name: "Catálogo" })).getByRole("link", { name: "Ver detalhes: Irmã Clecy: A mãe dos migrantes" })).toHaveFocus());
    expect(scroll).toHaveBeenLastCalledWith({ top: 642, behavior: "instant" });
  });
  it("direct access returns to catalogue and focuses the H1", () => {
    render(<View entries={["/livros/alfabeto-divino"]} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveFocus();
    expect(screen.getByRole("link", { name: "Voltar ao catálogo" })).toHaveAttribute("href", "/#catalogo");
    expect(screen.queryByText(/Autoria: Instituto/)).not.toBeInTheDocument();
  });
  it("normal browser Back returns to the origin search rather than another detail", () => {
    render(<View entries={["/?q=vida#catalogo"]} />);
    fireEvent.click(within(screen.getByRole("region", { name: "Catálogo" })).getByRole("link", { name: "Ver detalhes: O Livro da Vida (P&B)" }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("O Livro da Vida (P&B)");
    fireEvent.click(screen.getByRole("button", { name: "Historique précédent" }));
    expect(screen.getByTestId("url")).toHaveTextContent("/?q=vida#catalogo");
    expect(screen.getByRole("searchbox")).toHaveValue("vida");
  });
  it("clears copy confirmation when another book is opened", async () => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: vi.fn().mockResolvedValue(undefined) } });
    render(<View entries={["/livros/livro-da-vida-pb"]} />);
    fireEvent.click(screen.getByRole("button", { name: "Copiar link" }));
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Link copiado."));
    fireEvent.click(screen.getByRole("button", { name: "Comparar O Livro da Vida" }));
    fireEvent.click(within(screen.getByRole("dialog")).getByRole("link", { name: "Ver ficha de O Livro da Vida (Colorido)" }));
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
    expect(screen.getByRole("heading", { level: 1 })).toHaveFocus();
  });
  it("restores the real home head even after opening static book HTML directly", () => {
    document.head.innerHTML = renderBookHead("irma-clecy");
    const restore = applyBookHead(allBooks[0]);
    expect(document.head.querySelector('meta[property="og:url"]')).toHaveAttribute("content", publicBookUrl(allBooks[0].id));
    expect(document.head.querySelector('meta[property="og:title"]')).toHaveAttribute("content", allBooks[0].title);
    restore();
    const home = new DOMParser().parseFromString(homeHtml, "text/html");
    expect(document.title).toBe(home.title);
    expect(document.head.querySelector('meta[name="description"]')?.getAttribute("content")).toBe(home.head.querySelector('meta[name="description"]')?.getAttribute("content"));
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute("href", "https://editoraliz.lovable.app/");
    expect(document.head.querySelector('meta[property="og:image:width"]')).toBeNull();
  });
  it.each(["/livros/irma-clecy", "/livros/irma-clecy/", "/livros/irma-clecy/index.html"])("replaces legacy or directory entry %s without losing state, query or hash", (pathname) => {
    const origin = { url: "/?q=clecy#catalogo", focusId: "detalhes-irma-clecy", scrollY: 642 };
    render(<View entries={["/?q=clecy#catalogo", { pathname, search: "?extra=keep", hash: "#isbn", state: { catalogOrigin: origin } }]} />);
    expect(screen.getByTestId("url").textContent).toBe("/livros/irma-clecy.html?extra=keep#isbn");
    expect(screen.getByRole("link", { name: "Voltar ao catálogo" })).toHaveAttribute("href", origin.url);
    fireEvent.click(screen.getByRole("button", { name: "Historique précédent" }));
    expect(screen.getByTestId("url").textContent).toBe(origin.url);
  });
  it("copies only the canonical public .html address, not the preview origin", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    render(<View entries={["/livros/irma-clecy.html?extra=keep#isbn"]} />);
    fireEvent.click(screen.getByRole("button", { name: "Copiar link" }));
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Link copiado."));
    expect(writeText).toHaveBeenCalledWith("https://editoraliz.lovable.app/livros/irma-clecy.html");
  });
});
