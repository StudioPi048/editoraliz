import vladimirTabuaEsmeralda from "@/assets/vladimir-e-a-tabua-de-esmeralda.jpg.asset.json";
import irmaClecy from "@/assets/irma-clecy-a-mae-dos-migrantes.jpg.asset.json";
import tecendoCrianca from "@/assets/tecendo-crianca.png";
import feComLe from "@/assets/fe-com-le.png";
import caminho from "@/assets/caminho.png";
import livroVidaPb from "@/assets/livro-vida-pb.png";
import livroVidaColorido from "@/assets/livro-vida-colorido.png";
import atoSimbolico from "@/assets/ato-simbolico.png";
import sentidoGestacional from "@/assets/sentido-gestacional.png";
import tecendoOrganizacoes from "@/assets/tecendo-organizacoes.png";
import raizesDoNome from "@/assets/raizes-do-nome.png";
import manual from "@/assets/manual.png";
import alfabetoDivino from "@/assets/alfabeto-divino.png";
import codigoSagrado from "@/assets/codigo-sagrado.png";
import { bookIdentities, type BookId } from "./book-identities";
import commerce from "@/data/commerce.json";

export interface Book {
  id: string;
  title: string;
  price: string;
  link: string;
  image?: string;
  containImage?: boolean;
  priceCents: number;
  isbn?: string;
}

const covers: Record<BookId, Pick<Book, "image" | "containImage">> = {
  "vladimir-tabua-esmeralda": { image: vladimirTabuaEsmeralda.url, containImage: true },
  "irma-clecy": { image: irmaClecy.url, containImage: true },
  "codigo-sagrado-dentes": { image: codigoSagrado },
  "tecendo-vida-crianca": { image: tecendoCrianca },
  "fe-com-le": { image: feComLe },
  "caminho-individual": { image: caminho },
  "livro-da-vida-pb": { image: livroVidaPb },
  "livro-da-vida-colorido": { image: livroVidaColorido },
  "tecendo-vida-organizacoes": { image: tecendoOrganizacoes },
  "ato-simbolico": { image: atoSimbolico },
  "sentido-gestacional": { image: sentidoGestacional },
  "raizes-do-nome": { image: raizesDoNome },
  "alfabeto-divino": { image: alfabetoDivino },
  "manual-psicogenealogia": { image: manual },
};

type CommerceEntry = { merchant: string; priceCents: number; url: string; isbn?: string };
const commerceBooks = commerce.books as Record<string, CommerceEntry>;

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const formatPrice = (cents: number) => brl.format(cents / 100);

export const allBooks: Book[] = bookIdentities.map((b) => {
  const c = commerceBooks[b.id];
  return { ...b, ...covers[b.id], price: formatPrice(c.priceCents), priceCents: c.priceCents, isbn: c.isbn, link: c.url };
});

export const lastChecked = commerce.lastChecked.split("-").reverse().join("/");

export const merchantFor = (url?: string) => {
  if (!url) return undefined;
  if (url.includes("umlivro.com.br")) return "Um Livro";
  if (url.includes("hotmart.com")) return "Hotmart";
  return undefined;
};

export const ctaLabelFor = (book: Book) => {
  const merchant = merchantFor(book.link);
  return merchant ? `Comprar na ${merchant}` : "Ver detalhes";
};

