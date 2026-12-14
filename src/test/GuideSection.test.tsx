import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MemoryRouter } from "react-router-dom";
import GuideSection from "@/components/GuideSection";
import { allBooks } from "@/data/catalog";

describe("GuideSection", () => {
  it("offers a two-step optional guide with valid catalogue anchors", () => {
    render(<MemoryRouter><GuideSection /></MemoryRouter>);
    fireEvent.click(screen.getByRole("button", { name: "Explorar minha história familiar" }));
    fireEvent.click(screen.getByRole("button", { name: "Avançar" }));
    fireEvent.click(screen.getByRole("button", { name: "Registrar memórias" }));
    fireEvent.click(screen.getByRole("button", { name: "Avançar" }));
    const links = screen.getAllByRole("link").filter(link => link.getAttribute("href")?.startsWith("/#livro-"));
    expect(links.map(link => link.getAttribute("href"))).toEqual(["/#livro-livro-da-vida-colorido", "/#livro-livro-da-vida-pb", "/#livro-irma-clecy"]);
    const ids = new Set(allBooks.map(book => `/#livro-${book.id}`));
    links.forEach(link => expect(ids.has(link.getAttribute("href")!)).toBe(true));
    fireEvent.click(screen.getByRole("button", { name: /^Voltar$/ }));
    expect(screen.getByRole("heading", { name: "Como prefere explorar?" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Pular" }));
    fireEvent.click(screen.getByRole("button", { name: "Recomeçar" }));
    expect(screen.getByRole("button", { name: "Explorar minha história familiar" })).toHaveAttribute("aria-pressed", "true");
  });
});
