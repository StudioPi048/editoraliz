import { bookIdentities } from "../data/book-identities";
import { editorial } from "../data/editorial";

export const publicOrigin = "https://editoraliz.lovable.app";
export const bookPath = (id: string) => `/livros/${id}.html`;
export const publicBookUrl = (id: string) => `${publicOrigin}${bookPath(id)}`;

export function resolveBookId(segment?: string) {
  const id = segment?.replace(/\.html$/, "");
  return bookIdentities.find(book => book.id === id)?.id;
}

export function bookSharingMetadata(id: string) {
  const book = bookIdentities.find(item => item.id === id);
  if (!book || !editorial[id]?.description) throw new Error(`Metadados ausentes: ${id}`);
  return {
    title: `${book.title} | Editora LIZ`,
    ogTitle: book.title,
    description: editorial[id].description!,
    url: publicBookUrl(id),
    image: `${publicOrigin}/capas-whatsapp/${id}.jpg`,
    imageAlt: book.title,
    width: 640,
    height: 640,
  };
}

export const managedHeadSelector = 'title, meta[name="description"], meta[property^="og:"], meta[name^="twitter:"], link[rel="canonical"]';
export const escapeHtml = (value: string | number) => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]!));

export function renderBookHead(id: string) {
  const m = bookSharingMetadata(id);
  const og = { "og:title": m.ogTitle, "og:description": m.description, "og:url": m.url, "og:type": "website", "og:image": m.image, "og:image:type": "image/jpeg", "og:image:alt": m.imageAlt, "og:image:width": m.width, "og:image:height": m.height };
  const twitter = { "twitter:card": "summary_large_image", "twitter:title": m.ogTitle, "twitter:description": m.description, "twitter:url": m.url, "twitter:image": m.image, "twitter:image:alt": m.imageAlt };
  return [
    `<title>${escapeHtml(m.title)}</title>`,
    `<meta name="description" content="${escapeHtml(m.description)}">`,
    `<link rel="canonical" href="${escapeHtml(m.url)}">`,
    ...Object.entries(og).map(([key, value]) => `<meta property="${key}" content="${escapeHtml(value)}">`),
    ...Object.entries(twitter).map(([key, value]) => `<meta name="${key}" content="${escapeHtml(value)}">`),
  ].join("\n    ");
}

export function renderBookHtml(template: string, id: string) {
  return template.replace(/<head\b[^>]*>([\s\S]*?)<\/head>/i, (_, head: string) => {
    const clean = head.replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, "").replace(/<(?:meta|link)\b[^>]*>/gi, tag =>
      /\b(?:name|property)\s*=\s*["'](?:description|og:[^"']*|twitter:[^"']*)["']/i.test(tag) || /\brel\s*=\s*["']canonical["']/i.test(tag) ? "" : tag);
    return `<head>${clean}\n    ${renderBookHead(id)}\n  </head>`;
  });
}
