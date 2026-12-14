import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import GuideSection from "@/components/GuideSection";
import { allBooks } from "@/components/CatalogSection";

describe("GuideSection", () => {
  it("links each guide card to an existing catalogue entry", () => {
    render(<GuideSection />);
    const hrefs = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
    expect(hrefs).toEqual(["#livro-caminho-individual", "#livro-livro-da-vida-colorido", "#livro-manual-psicogenealogia"]);
    const ids = new Set(allBooks.map((b) => `#livro-${b.id}`));
    hrefs.forEach((h) => expect(ids.has(h!)).toBe(true));
    expect(new Set(allBooks.map((b) => b.id)).size).toBe(14);
  });
});
