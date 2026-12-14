import { bookPath } from "@/lib/book-sharing";
import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { ctaLabelFor, type Book } from "@/data/catalog";
import Comparison from "./Comparison";
import { editorial } from "@/data/editorial";
import { useCatalogNavigation } from "@/hooks/use-catalog-navigation";

export default function BookCard({ book }: { book: Book }) {
  const { openBook } = useCatalogNavigation();
  const metadata = editorial[book.id];
  return <li id={`livro-${book.id}`} className="scroll-anchor min-w-0 flex flex-col border border-rule bg-warm-white">
    <div className="book-cover block border-b border-rule bg-paper p-3 sm:p-5">
      <img src={book.image} alt={book.title} loading="lazy" className="aspect-[3/4] w-full object-contain drop-shadow-[2px_3px_0_hsl(var(--ed-ink)/0.14)]" />
    </div>
    <div className="flex flex-1 flex-col gap-3 p-3 sm:p-4">
      <h3 className="font-display text-base font-semibold leading-snug text-ink sm:text-lg">{book.title}</h3>
      {(metadata?.author || metadata?.editor) && <p className="font-ui text-xs leading-relaxed text-ink/80">{metadata.author ? `Autoria: ${metadata.author}` : `Organização: ${metadata.editor}`}</p>}
      <span id={`preco-${book.id}`} className="mt-auto tabular whitespace-nowrap font-ui text-sm font-semibold text-ink sm:text-base">{book.price}</span>
      <Link id={`detalhes-${book.id}`} to={bookPath(book.id)} onClick={event => openBook(event, book.id, `detalhes-${book.id}`)} aria-label={`Ver detalhes: ${book.title}`} className="flex min-h-11 items-center gap-2 border-t border-rule font-ui text-xs font-semibold text-slate sm:text-sm"><BookOpen size={15} aria-hidden="true" className="shrink-0" />Ver detalhes</Link>
      <a href={book.link} target="_blank" rel="noopener noreferrer" aria-label={`${ctaLabelFor(book)}: ${book.title} (abre em nova aba)`} aria-describedby={`preco-${book.id}`} className="flex min-h-11 items-center justify-between gap-1.5 border border-slate bg-slate px-2 py-2 font-ui text-xs font-semibold leading-snug text-warm-white sm:text-sm"><span className="min-w-0">{ctaLabelFor(book)}</span><ArrowUpRight size={16} aria-hidden="true" className="shrink-0" /></a>
      {book.id === "livro-da-vida-colorido" && <Comparison label="Comparar versões" focusId="comparacao-colorido" />}
    </div>
  </li>;
}