import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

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

const umLivro = {
  "Vladimir e a Tábua de Esmeralda":
    "https://loja.umlivro.com.br/vladimir-e-a-tabua-de-esmeralda--autoconhecimento--relacionamento-e-transicao-de-carreira-sob-a-otica-da-psicogenealogi-8507665/p",
  "Irmã Clecy: A mãe dos migrantes": "https://loja.umlivro.com.br/irma-clecy--a-mae-dos-migrantes-8515869/p",
};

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
    const labels = cards().map((item) => within(item).getByRole("link").getAttribute("aria-label"));
    expect(new Set(labels).size).toBe(14);
    labels.forEach((label, i) => expect(label).toContain(titles[i]));
  });

  it("keeps the Um Livro links and label on the two books without confirmed price", () => {
    render(<CatalogSection />);
    Object.entries(umLivro).forEach(([title, href]) => {
      const link = screen.getByRole("link", { name: new RegExp(`^Ver na Um Livro: ${title.replace(/[()]/g, "\\$&")}`) });
      expect(link).toHaveAttribute("href", href);
      expect(within(link).queryByText(/^R\$/)).not.toBeInTheDocument();
    });
  });

  it("never labels a Hotmart URL as another store", () => {
    render(<CatalogSection />);
    cards().forEach((item) => {
      const link = within(item).getByRole("link");
      const href = link.getAttribute("href") ?? "";
      if (href.includes("hotmart.com")) expect(link.getAttribute("aria-label")).toMatch(/^Comprar na Hotmart/);
    });
  });
});
