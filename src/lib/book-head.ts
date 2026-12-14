import type { Book } from "@/data/catalog";
import homeHtml from "../../index.html?raw";
import { managedHeadSelector, renderBookHead } from "./book-sharing";

function replaceManagedHead(html: string) {
  const source = new DOMParser().parseFromString(html, "text/html");
  document.head.querySelectorAll(managedHeadSelector).forEach(node => node.remove());
  source.head.querySelectorAll(managedHeadSelector).forEach(node => document.head.appendChild(document.importNode(node, true)));
}

export function applyHomeHead() {
  // Always use the original home, not the initial static book document.
  replaceManagedHead(homeHtml);
}

export function applyBookHead(book?: Book) {
  if (book) replaceManagedHead(`<head>${renderBookHead(book.id)}</head>`);
  else {
    applyHomeHead();
    document.title = "Livro não encontrado | Editora LIZ";
    document.head.querySelector('meta[name="description"]')?.setAttribute("content", "Livro não encontrado no catálogo da Editora LIZ.");
  }
  return applyHomeHead;
}
