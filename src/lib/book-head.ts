import type { Book } from "@/data/catalog";
import { editorial } from "@/data/editorial";

export function applyBookHead(book?: Book) {
  const previousTitle = document.title;
  const previous: { node: Element; content: string | null; attribute: string; created: boolean }[] = [];
  const set = (selector: string, tag: string, attributes: Record<string, string>, value: string, attribute = "content") => {
    const existing = document.head.querySelector(selector);
    const node = existing ?? document.createElement(tag);
    previous.push({ node, content: node.getAttribute(attribute), attribute, created: !existing });
    Object.entries(attributes).forEach(([key, text]) => node.setAttribute(key, text));
    node.setAttribute(attribute, value);
    if (!existing) document.head.appendChild(node);
  };
  const title = book ? `${book.title} | Editora LIZ` : "Livro não encontrado | Editora LIZ";
  const description = book ? editorial[book.id]?.description ?? `Conheça ${book.title} no catálogo da Editora LIZ.` : "Livro não encontrado no catálogo da Editora LIZ.";
  document.title = title;
  set('meta[name="description"]', "meta", { name: "description" }, description);
  const url = `https://editoraliz.lovable.app${book ? `/livros/${book.id}` : "/"}`;
  for (const [property, value] of Object.entries({ "og:title": title, "og:description": description, "og:url": url, "og:type": "website" })) {
    set(`meta[property="${property}"]`, "meta", { property }, value);
  }
  for (const [name, value] of Object.entries({ "twitter:title": title, "twitter:description": description, "twitter:card": "summary_large_image", "twitter:url": url })) {
    set(`meta[name="${name}"]`, "meta", { name }, value);
  }
  if (book?.image) {
    const image = new URL(book.image, "https://editoraliz.lovable.app").href;
    set('meta[property="og:image"]', "meta", { property: "og:image" }, image);
    set('meta[name="twitter:image"]', "meta", { name: "twitter:image" }, image);
  }
  set('link[rel="canonical"]', "link", { rel: "canonical" }, url, "href");
  return () => {
    document.title = previousTitle;
    previous.reverse().forEach(({ node, content, attribute, created }) => {
      if (created) node.remove(); else if (content === null) node.removeAttribute(attribute); else node.setAttribute(attribute, content);
    });
  };
}