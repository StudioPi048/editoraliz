import { describe, expect, it } from "vitest";
import { bookIdentities } from "@/data/book-identities";
import { allBooks } from "@/data/catalog";
import { editorial } from "@/data/editorial";
import { bookPath, publicBookUrl, resolveBookId, renderBookHtml, escapeHtml } from "@/lib/book-sharing";
import homeHtml from "../../index.html?raw";

describe("Static book sharing rules", () => {
  it("keeps the single ordered set of 14 identities used by the catalogue", () => {
    expect(bookIdentities).toHaveLength(14);
    expect(new Set(bookIdentities.map(book => book.id)).size).toBe(14);
    expect(allBooks.map(({ id, title }) => ({ id, title }))).toEqual(bookIdentities);
  });
  it.each(bookIdentities)("resolves exact legacy and literal IDs for $id", ({ id }) => {
    expect(resolveBookId(id)).toBe(id);
    expect(resolveBookId(`${id}.html`)).toBe(id);
    expect(resolveBookId(`${id}.html.html`)).toBeUndefined();
    expect(resolveBookId(`${id}-other`)).toBeUndefined();
    expect(publicBookUrl(id)).toBe(`https://editoraliz.lovable.app${bookPath(id)}`);
  });
  it.each(bookIdentities)("emits one book-specific value per property without JS for $id", ({ id, title }) => {
    const html = renderBookHtml(homeHtml, id);
    const doc = new DOMParser().parseFromString(html, "text/html");
    const one = (selector: string, attribute: string, value: string) => {
      expect(doc.head.querySelectorAll(selector)).toHaveLength(1);
      expect(doc.head.querySelector(selector)?.getAttribute(attribute)).toBe(value);
    };
    expect(doc.title).toBe(`${title} | Editora LIZ`);
    one('meta[property="og:title"]', "content", title);
    one('meta[property="og:description"]', "content", editorial[id].description!);
    one('meta[property="og:url"]', "content", publicBookUrl(id));
    one('link[rel="canonical"]', "href", publicBookUrl(id));
    one('meta[property="og:image"]', "content", `https://editoraliz.lovable.app/capas-whatsapp/${id}.jpg`);
    one('meta[property="og:image:type"]', "content", "image/jpeg");
    one('meta[property="og:image:width"]', "content", "640");
    one('meta[property="og:image:height"]', "content", "640");
  });
  it("escapes ampersands, accents, quotes and HTML delimiters losslessly", () => {
    const text = 'P&B · "Irmã" <nome> \'LIZ\'';
    const doc = new DOMParser().parseFromString(`<meta name="test" content="${escapeHtml(text)}">`, "text/html");
    expect(doc.head.querySelector("meta")?.content).toBe(text);
    expect(escapeHtml(text)).toContain("P&amp;B");
    expect(escapeHtml(text)).toContain("&quot;");
    expect(escapeHtml(text)).toContain("&lt;");
  });
});
