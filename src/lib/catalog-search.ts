import { allBooks, type Book } from "@/data/catalog";
import { editorial } from "@/data/editorial";

export const normalizeSearch = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR").replace(/p\s*&\s*b/g, "pb").replace(/[^a-z0-9]+/g, " ").trim();
export function selectBooks(query: string, theme: string, sort: string): Book[] {
  const terms = normalizeSearch(query).split(/\s+/).filter(Boolean);
  const result = allBooks.filter(book => {
    const metadata = editorial[book.id];
    const searchable = normalizeSearch(`${book.title} ${metadata?.author ?? ""} ${book.isbn ?? ""} ${book.id === "livro-da-vida-pb" ? "P&B preto e branco pb" : ""}`);
    return terms.every(term => searchable.includes(term)) && (!theme || metadata?.themes?.includes(theme));
  });
  if (sort === "titulo") result.sort((a, b) => a.title.localeCompare(b.title, "pt-BR"));
  if (sort === "preco") result.sort((a, b) => a.priceCents - b.priceCents);
  return result;
}
export const availableThemes = () => [...new Set(Object.values(editorial).flatMap(item => item.themes ?? []))];

export const guideInterests = [
  { label: "Minha história", id: "caminho-individual", secondary: "vladimir-tabua-esmeralda" },
  { label: "Memória familiar", id: "livro-da-vida-colorido", secondary: "livro-da-vida-pb" },
  { label: "Psicogenealogia", id: "manual-psicogenealogia", secondary: "ato-simbolico" },
];
export function guideSuggestions(interest: number, preference: string) {
  const choice = guideInterests[interest] ?? guideInterests[0];
  const ids = preference === "comparar" ? [choice.secondary, choice.id] : [choice.id, choice.secondary];
  return ids.map(id => allBooks.find(book => book.id === id)!);
}