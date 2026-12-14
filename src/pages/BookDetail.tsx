import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Share2 } from "lucide-react";
import { allBooks, ctaLabelFor, lastChecked } from "@/data/catalog";
import { relatedBooks } from "@/lib/catalog-search";
import ProductImageDialog from "@/components/ProductImageDialog";
import { editorial, themeLabels } from "@/data/editorial";
import Comparison from "@/components/Comparison";

export default function BookDetail() {
  const { id } = useParams();
  const location = useLocation(), navigate = useNavigate();
  const book = allBooks.find(item => item.id === id);
  const metadata = book ? editorial[book.id] : undefined;
  const [feedback, setFeedback] = useState("");
  useEffect(() => {
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const oldDescription = description?.content;
    document.title = book ? `${book.title} | Editora LIZ` : "Livro não encontrado | Editora LIZ";
    if (description) description.content = metadata?.description ?? (book ? `Conheça ${book.title}, consulte o preço à vista e acesse a loja pelo catálogo da Editora LIZ.` : "Livro não encontrado no catálogo da Editora LIZ.");
    window.scrollTo({ top: 0, behavior: "instant" });
    return () => { document.title = "Editora LIZ | Catálogo de livros"; if (description && oldDescription) description.content = oldDescription; };
  }, [book, metadata]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(`${window.location.origin}/livros/${book.id}`); setFeedback("Link copiado."); }
    catch { setFeedback("Não foi possível copiar. Copie o endereço na barra do navegador."); }
  };
  const related = relatedBooks(id ?? "");
  return <main className="min-h-screen bg-paper text-ink"><div className="editorial-container py-8 md:py-12">
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4"><Link to="/" className="font-display text-xl">Editora LIZ</Link>{location.state?.catalogUrl ? <button className="editorial-action" onClick={() => navigate(-1)}><ArrowLeft size={17} aria-hidden="true" />Voltar ao catálogo</button> : <Link to="/#catalogo" className="editorial-action"><ArrowLeft size={17} aria-hidden="true" />Voltar ao catálogo</Link>}</div>
    {!book ? <div className="py-16"><h1 className="font-display text-4xl font-bold">Livro não encontrado</h1><p className="mt-4 font-body">Este identificador não corresponde a uma obra do catálogo.</p><Link to="/#catalogo" className="editorial-action mt-6">Explorar catálogo</Link></div> : <>
      <div className="grid items-start gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-14"><div className="border border-rule bg-warm-white p-5 sm:p-8"><img src={book.image} alt={book.title} className="mx-auto aspect-[3/4] max-h-[640px] w-full object-contain" /></div><div><p className="font-ui text-xs font-semibold uppercase tracking-[0.15em] text-slate">Catálogo · Editora LIZ</p><h1 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{book.title}</h1>
        {metadata?.author && <p className="mt-4 font-body">Autoria: {metadata.author}</p>}
        {metadata?.editor && <p className="mt-3 font-body">Organização: {metadata.editor}</p>}{metadata?.illustrator && <p className="mt-3 font-body">Ilustração: {metadata.illustrator}</p>}{metadata?.publisher && <p className="mt-3 font-body">Responsabilidade empresarial: {metadata.publisher}</p>}
        <dl className="mt-6 space-y-3 border-y border-rule py-5 font-ui text-sm">{book.isbn && <div><dt className="font-semibold text-slate">ISBN</dt><dd className="tabular">{book.isbn}</dd></div>}{book.id.startsWith("livro-da-vida-") && <div><dt className="font-semibold text-slate">Versão</dt><dd>{book.id.endsWith("pb") ? "P&B" : "Colorido"}</dd></div>}{metadata?.format && <div><dt>Formato</dt><dd>{metadata.format}</dd></div>}{metadata?.pages && <div><dt>Páginas</dt><dd>{metadata.pages}</dd></div>}{metadata?.edition && <div><dt>Edição</dt><dd>{metadata.edition}</dd></div>}{metadata?.year && <div><dt>Ano</dt><dd>{metadata.year}</dd></div>}</dl>
        {metadata?.description && <p className="mt-6 font-body leading-relaxed">{metadata.description}</p>}{metadata?.themes?.length > 0 && <p className="mt-4 font-ui text-sm">Temas: {metadata.themes.map(theme => themeLabels[theme]).join(" · ")}</p>}
        <p className="mt-7 tabular font-ui text-2xl font-semibold">{book.price}</p><p className="mt-2 font-ui text-sm leading-relaxed">Preço à vista. Conferido em {lastChecked}. Frete e disponibilidade na loja.</p>
        <a href={book.link} target="_blank" rel="noopener noreferrer" className="editorial-action mt-5 bg-slate text-warm-white" aria-label={`${ctaLabelFor(book)}: ${book.title} (abre em nova aba)`}>{ctaLabelFor(book)}<ArrowUpRight size={18} aria-hidden="true" /></a>
        <div className="mt-4"><button onClick={copy} className="editorial-action"><Share2 size={17} aria-hidden="true" />Copiar link</button><p role="status" className="mt-2 font-ui text-sm">{feedback}</p></div>
        {book.id.startsWith("livro-da-vida-") && <div className="mt-5"><Comparison /></div>}
        {book.id === "alfabeto-divino" && <div className="mt-6 border-t border-rule pt-5"><h2 className="font-display text-2xl font-semibold">Cartas Alfabeto do Divino</h2><p className="mt-3 font-body text-sm leading-relaxed">Imagem promocional do produto. Consulte as especificações na Hotmart. Não há visualização de faces ou conteúdo interno nesta ficha.</p><ProductImageDialog image={book.image} title={book.title} /></div>}
      </div></div>
      {related.length > 0 && <section className="mt-12 border-t border-rule pt-8"><h2 className="font-display text-2xl">Leituras relacionadas</h2><div className="mt-4 flex flex-wrap gap-4">{related.map(({ book: item, shared }) => <div key={item.id} className="max-w-lg"><Link to={`/livros/${item.id}`} state={location.state} className="editorial-action">{item.title}</Link><p className="mt-2 font-body text-sm">Afinidade: {shared.map(theme => themeLabels[theme]).join(" · ")}.</p></div>)}</div></section>}
    </>}
  </div></main>;
}