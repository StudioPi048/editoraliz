import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { catalogAnchor, updateCatalogUrl } from "@/lib/catalog-navigation";
import { themeLabels } from "@/data/editorial";
import { Search, SlidersHorizontal } from "lucide-react";
import { allBooks, lastChecked } from "@/data/catalog";
import commerce from "@/data/commerce.json";
import { availableThemes, selectBooks } from "@/lib/catalog-search";
import BookCard from "./BookCard";
import Comparison from "./Comparison";
export { allBooks, formatPrice, merchantFor, ctaLabelFor, lastChecked } from "@/data/catalog";

export default function CatalogSection() {
  const [params] = useSearchParams();
  const location = useLocation(), navigate = useNavigate();
  const query = params.get("q") ?? "", theme = params.get("tema") ?? "", sort = params.get("ordem") ?? "editorial";
  const format = params.get("formato") ?? "";
  const books = selectBooks(query, theme, sort, format);
  const update = (key: string, value: string) => navigate(updateCatalogUrl(location.search, location.hash, key, value), { replace: true, state: null });
  const clear = () => navigate(updateCatalogUrl(location.search, location.hash), { replace: true, state: null });
  return <section id="catalogo" aria-labelledby="catalogo-titulo" className="scroll-anchor border-t border-rule bg-paper">
    <div className="editorial-container py-12 md:py-16">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-ink pb-5">
        <div><h2 id="catalogo-titulo" className="font-display text-4xl font-bold md:text-5xl">Catálogo</h2><p role="status" aria-live="polite" className="mt-2 font-ui text-sm text-slate"><span className="tabular">{books.length}</span> {books.length === 1 ? "obra" : "obras"}{books.length !== allBooks.length && ` de ${allBooks.length}`}</p></div>
        <Link to={catalogAnchor(location.search, "#guia")} className="editorial-action">Guia de leitura</Link>
      </header>
      <p className="my-5 font-ui text-xs leading-relaxed text-ink/80 sm:text-sm">Preços à vista. Frete e disponibilidade na loja. Última conferência: <time dateTime={commerce.lastChecked} className="tabular">{lastChecked}</time>.</p>
      <div className="mb-7 grid items-end gap-4 sm:grid-cols-[1fr_auto_auto]">
        <div><label htmlFor="catalog-search" className="mb-2 block font-ui text-sm font-semibold">Buscar no catálogo</label><div className="flex items-center gap-3 border border-slate bg-warm-white px-3"><Search size={18} aria-hidden="true" className="shrink-0 text-slate" /><input id="catalog-search" type="search" value={query} onChange={e => update("q", e.target.value)} placeholder="Título, autor ou ISBN" className="min-h-12 min-w-0 w-full bg-transparent font-ui text-base text-ink" /></div></div>
        <div><label htmlFor="catalog-sort" className="mb-2 flex items-center gap-2 font-ui text-sm font-semibold"><SlidersHorizontal size={16} aria-hidden="true" />Ordenar por</label><select id="catalog-sort" value={sort} onChange={e => update("ordem", e.target.value)} className="min-h-12 w-full border border-slate bg-warm-white px-3 font-ui text-sm"><option value="editorial">Editorial</option><option value="titulo">Título</option><option value="preco">Menor preço</option></select></div>
        <div><label htmlFor="catalog-format" className="mb-2 block font-ui text-sm font-semibold">Formato</label><select id="catalog-format" value={format} onChange={e => update("formato", e.target.value)} className="min-h-12 w-full border border-slate bg-warm-white px-3 font-ui text-sm"><option value="">Todos</option><option value="livro">Livro</option><option value="baralho">Baralho</option></select></div>
        {availableThemes().length > 0 && <div role="group" aria-label="Filtrar por tema" className="flex flex-wrap gap-2 sm:col-span-3"><button aria-pressed={!theme} className="editorial-action" onClick={() => update("tema", "")}>Todos os temas</button>{availableThemes().map(item => <button key={item} aria-pressed={theme === item} onClick={() => update("tema", item)} className="editorial-action">{themeLabels[item]}</button>)}</div>}
        {(query || theme || format || sort !== "editorial") && <button className="editorial-action justify-self-start" onClick={clear}>Limpar filtros</button>}
      </div>
      {books.length ? <ul aria-label="Obras do catálogo" className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">{books.map(book => <BookCard key={book.id} book={book} />)}</ul> : <div className="border-y border-rule py-12 text-center"><h3 className="font-display text-2xl">Nenhuma obra encontrada</h3><p className="my-3 font-body">Tente “Claudia”, “Ninete”, “P&B” ou um ISBN do catálogo.</p><button onClick={clear} className="editorial-action">Limpar busca</button></div>}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-rule py-5"><p className="font-body text-sm">Conheça as duas versões de O Livro da Vida.</p><Comparison /></div>
    </div>
  </section>;
}
