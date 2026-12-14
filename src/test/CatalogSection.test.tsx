import { render as baseRender, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MemoryRouter } from "react-router-dom";
const render = (ui: React.ReactNode) => baseRender(<MemoryRouter>{ui}</MemoryRouter>);

import CatalogSection from "@/components/CatalogSection";

const titles = [
  "Vladimir e a Tábua de Esmeralda",
  "Irmã Clecy: A mãe dos migrantes",
  "O Código Sagrado dos Dentes",
  "Tecendo a Vida para a nossa Criança",
  "Fé com Lê, Lê com Fé",
  "O Caminho é Individual, a Caminhada é Coletiva",
  "O Livro da Vida (P&B)",
  "O Livro da Vida (Colorido)",
  "Tecendo a Vida nas Organizações",
  "O Ato Simbólico na Psicogenealogia",
  "Projeto Sentido Gestacional",
  "Raízes do Nome",
  "Cartas Alfabeto do Divino",
  "Manual da Psicogenealogia",
];

const prices = ["45,00","49,90","135,00","85,00","65,00","59,90","110,00","130,00","55,01","123,00","145,00","223,00","165,00","230,00"];
const hotmart = {
  "O Livro da Vida (P&B)": "https://hotmart.com/pt-br/marketplace/produtos/o-livro-da-vida-preto-e-branco/I97168064N",
  "Cartas Alfabeto do Divino": "https://go.hotmart.com/W97168120J",
};
const norm = (t: string | null) => (t ?? "").replace(/\u00a0/g, " ");

const cards = () => within(screen.getByRole("region", { name: "Catálogo" })).getAllByRole("listitem");

describe("CatalogSection", () => {
  it("lists exactly 14 books with the original titles in order", () => {
    render(<CatalogSection />);
    const items = cards();
    expect(items).toHaveLength(14);
    items.forEach((item, i) => {
      expect(within(item).getByRole("heading", { level: 3 })).toHaveTextContent(titles[i]);
    });
    expect(screen.getByText("14")).toBeInTheDocument();
  });

  it("gives every card a unique accessible link label naming title and store", () => {
    render(<CatalogSection />);
    const labels = cards().map((item) => within(item).getByRole("link", { name: /^Comprar na/ }).getAttribute("aria-label"));
    expect(new Set(labels).size).toBe(14);
    labels.forEach((label, i) => expect(label).toContain(titles[i]));
  });

  it("shows the 14 verified cash prices in BRL", () => {
    render(<CatalogSection />);
    cards().forEach((item, i) => expect(norm(item.textContent)).toContain(`R$ ${prices[i]}`));
  });

  it("sends 12 books to Um Livro and exactly 2 to Hotmart, two distinct actions per book", () => {
    render(<CatalogSection />);
    let um = 0;
    cards().forEach((item, i) => {
      const links = within(item).getAllByRole("link");
      expect(links).toHaveLength(2);
      expect(links[0]).toHaveAttribute("href", expect.stringMatching(/^\/livros\//));
      const href = links[1].getAttribute("href")!;
      const label = links[1].getAttribute("aria-label")!;
      if (titles[i] in hotmart) {
        expect(href).toBe(hotmart[titles[i] as keyof typeof hotmart]);
        expect(label).toMatch(/^Comprar na Hotmart: /);
      } else {
        um++;
        expect(new URL(href).hostname).toBe("loja.umlivro.com.br");
        expect(label).toMatch(/^Comprar na Um Livro: /);
      }
    });
    expect(um).toBe(12);
  });

  it("has no Hotmart shortcut for O Código Sagrado dos Dentes", () => {
    const { container } = render(<CatalogSection />);
    const link = screen.getByRole("link", { name: /^Comprar na Um Livro: O Código Sagrado dos Dentes/ });
    expect(link.getAttribute("href")).toContain("loja.umlivro.com.br");
    expect(container.querySelector('a[href*="X106406130U"]')).toBeNull();
  });

  it("announces each card's price on focus via aria-describedby", () => {
    render(<CatalogSection />);
    cards().forEach((item, i) => {
      const id = within(item).getByRole("link", { name: /^Comprar na/ }).getAttribute("aria-describedby")!;
      expect(norm(document.getElementById(id)!.textContent)).toBe(`R$ ${prices[i]}`);
    });
  });

  it("shows the price note with the last check date", () => {
    render(<CatalogSection />);
    const note = screen.getByText(/Preços à vista\. Última conferência:/);
    expect(note.textContent).toBe("Preços à vista. Última conferência: 14/12/2026.");
    expect(note.querySelector("time")).toHaveTextContent("14/12/2026");
    expect(screen.queryByText(/Frete e disponibilidade na loja/)).not.toBeInTheDocument();
  });

  it("ignores old ?tema= links: no theme buttons, all 14 books, other filters still apply", () => {
    const at = (url: string) => baseRender(<MemoryRouter initialEntries={[url]}><CatalogSection /></MemoryRouter>);
    const { unmount } = at("/?tema=memoria-familia#catalogo");
    expect(screen.queryByRole("group", { name: "Filtrar por tema" })).not.toBeInTheDocument();
    expect(within(screen.getByRole("list", { name: "Obras do catálogo" })).getAllByRole("listitem")).toHaveLength(14);
    expect(screen.queryByRole("button", { name: "Limpar filtros" })).not.toBeInTheDocument();
    unmount();
    at("/?tema=espiritualidade&formato=baralho#catalogo");
    const items = within(screen.getByRole("list", { name: "Obras do catálogo" })).getAllByRole("listitem");
    expect(items).toHaveLength(1);
    expect(items[0]).toHaveTextContent("Cartas Alfabeto do Divino");
  });

  it("still finds Raízes do Nome by search", () => {
    baseRender(<MemoryRouter initialEntries={["/?q=Raízes"]}><CatalogSection /></MemoryRouter>);
    const items = within(screen.getByRole("list", { name: "Obras do catálogo" })).getAllByRole("listitem");
    expect(items).toHaveLength(1);
    expect(items[0]).toHaveTextContent("Raízes do Nome");
  });

  it("never labels a Hotmart URL as another store", () => {
    render(<CatalogSection />);
    cards().forEach((item) => {
      const link = within(item).getByRole("link", { name: /^Comprar na/ });
      const href = link.getAttribute("href") ?? "";
      if (href.includes("hotmart.com")) expect(link.getAttribute("aria-label")).toMatch(/^Comprar na Hotmart/);
    });
  });
});
