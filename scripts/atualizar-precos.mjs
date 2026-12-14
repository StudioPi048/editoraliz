// Atualiza os preços Um Livro em src/data/commerce.json (Hotmart não é consultada).
// Grava o arquivo somente se TODOS os livros Um Livro forem confirmados.
import { readFile, writeFile, rename, rm } from "node:fs/promises";

const FILE = new URL("../src/data/commerce.json", import.meta.url);
const HOST = "loja.umlivro.com.br";
const API = `https://${HOST}/api/catalog_system/pub/products/search`;
const TIMEOUT_MS = 15000;
const CONCURRENCY = 2;

const data = JSON.parse(await readFile(FILE, "utf8"));
const entries = Object.entries(data.books).filter(([, b]) => b.merchant === "umlivro");

async function check([id, book]) {
  const url = new URL(book.url);
  if (url.protocol !== "https:" || url.hostname !== HOST) throw new Error(`${id}: URL fora de https://${HOST}`);
  const res = await fetch(API + url.pathname, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (res.status === 403) throw new Error(`${id}: HTTP 403 (acesso recusado pela loja)`);
  if (res.status !== 200) throw new Error(`${id}: HTTP ${res.status}`);
  const products = await res.json();
  if (!Array.isArray(products)) throw new Error(`${id}: resposta inesperada`);
  const items = products.flatMap((p) => p.items ?? []).filter((i) => i.ean === book.isbn);
  if (items.length !== 1) throw new Error(`${id}: ${items.length} itens com ISBN ${book.isbn}`);
  const sellers = (items[0].sellers ?? []).filter((s) => s.sellerName === "UmLivro");
  if (sellers.length !== 1) throw new Error(`${id}: ${sellers.length} vendedores UmLivro`);
  const offer = sellers[0].commertialOffer;
  if (offer?.IsAvailable !== true) throw new Error(`${id}: indisponível`);
  if (typeof offer.Price !== "number" || !Number.isFinite(offer.Price) || !(offer.Price > 0)) throw new Error(`${id}: preço inválido`);
  return [id, Math.round(offer.Price * 100)];
}

const results = [];
for (let i = 0; i < entries.length; i += CONCURRENCY) {
  results.push(...(await Promise.all(entries.slice(i, i + CONCURRENCY).map(check))));
}

for (const [id, cents] of results) {
  const old = data.books[id].priceCents;
  console.log(`${id}: ${old} -> ${cents}${old === cents ? "" : "  (alterado)"}`);
  data.books[id].priceCents = cents;
}
data.lastChecked = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(new Date());
const tmp = new URL(`../src/data/.commerce.${process.pid}.tmp`, import.meta.url);
try {
  await writeFile(tmp, JSON.stringify(data, null, 2) + "\n");
  await rename(tmp, FILE);
} catch (err) {
  await rm(tmp, { force: true });
  throw err;
}
console.log(`OK: ${results.length} livros conferidos em ${data.lastChecked}.`);
