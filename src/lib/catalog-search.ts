import { allBooks, type Book } from "@/data/catalog";
import { editorial, themeLabels } from "@/data/editorial";

export const normalizeSearch = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR").replace(/p\s*&\s*b/g, "pb").replace(/[^a-z0-9]+/g, " ").trim();
export function selectBooks(query: string, theme: string, sort: string, format = ""): Book[] {
  const terms = normalizeSearch(query).split(/\s+/).filter(Boolean);
  const result = allBooks.filter(book => {
    const metadata = editorial[book.id];
    const searchable = normalizeSearch(`${book.title} ${metadata?.author ?? ""} ${metadata?.editor ?? ""} ${metadata?.illustrator ?? ""} ${metadata?.publisher ?? ""} ${(metadata?.themes ?? []).map(theme => themeLabels[theme]).join(" ")} ${book.isbn ?? ""} ${book.id === "livro-da-vida-pb" ? "P&B preto e branco pb" : ""}`);
    const kind = metadata?.format?.toLocaleLowerCase("pt-BR").includes("baralho") ? "baralho" : "livro";
    return terms.every(term => searchable.includes(term)) && (!theme || metadata?.themes?.includes(theme)) && (!format || format === kind);
  });
  if (sort === "titulo") result.sort((a, b) => a.title.localeCompare(b.title, "pt-BR"));
  if (sort === "preco") result.sort((a, b) => a.priceCents - b.priceCents);
  return result;
}
export const availableThemes = () => [...new Set(Object.values(editorial).flatMap(item => item.themes ?? []))];

export const guideInterests = [
  { label: "Explorar minha história familiar", id: "familia" },
  { label: "Ler histórias de vida", id: "historias" },
  { label: "Aprofundar um tema", id: "aprofundar" },
];
export const guidePreferences = [
  [{ id: "memorias", label: "Registrar memórias" }, { id: "geracoes", label: "Infância e gerações" }, { id: "trajetoria", label: "Conhecer uma trajetória" }],
  [{ id: "reais", label: "Histórias reais" }, { id: "ficcao", label: "Ficção e autoconhecimento" }],
  [{ id: "psicogenealogia", label: "Psicogenealogia" }, { id: "espiritualidade", label: "Espiritualidade e símbolos" }, { id: "nomes", label: "Nomes e memória familiar" }],
];
const guideRules: Record<string, string[]>[] = [
  { memorias: ["livro-da-vida-colorido", "livro-da-vida-pb", "irma-clecy"], geracoes: ["tecendo-vida-crianca", "sentido-gestacional", "livro-da-vida-colorido"], trajetoria: ["irma-clecy", "livro-da-vida-colorido"] },
  { reais: ["irma-clecy", "caminho-individual"], ficcao: ["vladimir-tabua-esmeralda", "caminho-individual"] },
  { psicogenealogia: ["manual-psicogenealogia", "ato-simbolico", "raizes-do-nome"], espiritualidade: ["ato-simbolico", "raizes-do-nome", "manual-psicogenealogia"], nomes: ["raizes-do-nome", "manual-psicogenealogia", "ato-simbolico"] },
];
export function guideSuggestions(interest: number, preference: string) {
  const index = guideRules[interest] ? interest : 0;
  const ids = guideRules[index][preference] ?? Object.values(guideRules[index])[0];
  return ids.map(id => allBooks.find(book => book.id === id)!);
}
export function relatedBooks(id: string) {
  const themes = editorial[id]?.themes ?? [];
  return allBooks.filter(book => book.id !== id).map(book => ({ book, shared: (editorial[book.id]?.themes ?? []).filter(theme => themes.includes(theme)) }))
    .filter(item => item.shared.length > 0).sort((a, b) => b.shared.length - a.shared.length).slice(0, 2);
}
