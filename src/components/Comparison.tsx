import { bookPath } from "@/lib/book-sharing";
import { useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { useCatalogNavigation } from "@/hooks/use-catalog-navigation";
import type { CatalogOrigin } from "@/lib/catalog-navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { Columns2, X } from "lucide-react";
import { Link } from "react-router-dom";
import { allBooks, ctaLabelFor, merchantFor } from "@/data/catalog";
import { editorial } from "@/data/editorial";

export default function Comparison({ label = "Comparar O Livro da Vida", focusId = "comparacao-catalogo" }: { label?: string; focusId?: string }) {
  const triggerId = focusId, location = useLocation();
  const { openBook, origin } = useCatalogNavigation();
  const [snapshot, setSnapshot] = useState<CatalogOrigin>();
  const [open, setOpen] = useState(false);
  const leaving = useRef(false);
  const books = allBooks.filter(book => ["livro-da-vida-pb", "livro-da-vida-colorido"].includes(book.id));
  return <Dialog.Root open={open} onOpenChange={setOpen}><Dialog.Trigger id={triggerId} onClick={() => { leaving.current = false; setSnapshot(location.pathname === "/" ? { url: `${location.pathname}${location.search}${location.hash || "#catalogo"}`, focusId: triggerId, scrollY: window.scrollY } : origin); }} className="editorial-action"><Columns2 size={18} aria-hidden="true" />{label}</Dialog.Trigger>
    <Dialog.Portal><Dialog.Overlay className="fixed inset-0 z-50 bg-ink/60" /><Dialog.Content onCloseAutoFocus={event => { if (leaving.current) event.preventDefault(); }} className="fixed left-1/2 top-1/2 z-50 max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto border border-rule bg-paper p-5 text-ink sm:p-8">
      <Dialog.Title className="pr-8 font-display text-2xl font-bold">Compare as duas versões</Dialog.Title>
      <Dialog.Description className="mt-2 font-body text-sm">Compare O Livro da Vida em preto e branco e colorido. Consulte frete e disponibilidade na loja.</Dialog.Description>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">{books.map(book => <div key={book.id} className="min-w-0 border-t border-rule pt-4">
        <img src={book.image} alt={book.title} loading="lazy" className="mx-auto aspect-[3/4] w-36 object-contain" />
        <h3 className="my-4 font-display text-lg font-semibold">{book.title}</h3>
        <dl className="space-y-2 font-ui text-sm"><div><dt className="text-slate">Versão</dt><dd>{book.id.endsWith("pb") ? "P&B" : "Colorido"}</dd></div>{book.isbn && <div><dt className="text-slate">ISBN</dt><dd>{book.isbn}</dd></div>}{editorial[book.id]?.format && <div><dt>Formato</dt><dd>{editorial[book.id].format}</dd></div>}{editorial[book.id]?.pages && <div><dt>Páginas</dt><dd>{editorial[book.id].pages}</dd></div>}<div><dt className="text-slate">Preço à vista</dt><dd className="tabular font-semibold">{book.price}</dd></div><div><dt className="text-slate">Loja</dt><dd>{merchantFor(book.link)}</dd></div></dl>
        <a className="editorial-action mt-4" href={book.link} target="_blank" rel="noopener noreferrer" aria-label={`${ctaLabelFor(book)}: ${book.title}`}>{ctaLabelFor(book)}</a>
        <Link onClick={event => { if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) { leaving.current = true; setOpen(false); } openBook(event, book.id, triggerId, snapshot); }} className="block py-3 font-ui text-sm underline" to={bookPath(book.id)}>Ver ficha de {book.title}</Link>
      </div>)}</div>
      <Dialog.Close className="editorial-action mt-5">Voltar à leitura</Dialog.Close><Dialog.Close aria-label="Fechar comparação" className="absolute right-4 top-4 p-2"><X size={20} /></Dialog.Close>
    </Dialog.Content></Dialog.Portal>
  </Dialog.Root>;
}