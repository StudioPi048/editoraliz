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

const covers: Omit<Book, "price" | "link" | "priceCents" | "isbn">[] = [
  {
    id: "vladimir-tabua-esmeralda",
    title: "Vladimir e a Tábua de Esmeralda",
    image: vladimirTabuaEsmeralda.url,
    containImage: true,
  },
  {
    id: "irma-clecy",
    title: "Irmã Clecy: A mãe dos migrantes",
    image: irmaClecy.url,
    containImage: true,
  },
  { id: "codigo-sagrado-dentes", title: "O Código Sagrado dos Dentes", image: codigoSagrado },
  { id: "tecendo-vida-crianca", title: "Tecendo a Vida para a nossa Criança", image: tecendoCrianca },
  { id: "fe-com-le", title: "Fé com Lê, Lê com Fé", image: feComLe },
  { id: "caminho-individual", title: "O Caminho é Individual, a Caminhada é Coletiva", image: caminho },
  { id: "livro-da-vida-pb", title: "O Livro da Vida (P&B)", image: livroVidaPb },
  { id: "livro-da-vida-colorido", title: "O Livro da Vida (Colorido)", image: livroVidaColorido },
  { id: "tecendo-vida-organizacoes", title: "Tecendo a Vida nas Organizações", image: tecendoOrganizacoes },
  { id: "ato-simbolico", title: "O Ato Simbólico na Psicogenealogia", image: atoSimbolico },
  { id: "sentido-gestacional", title: "Projeto Sentido Gestacional", image: sentidoGestacional },
  { id: "raizes-do-nome", title: "Raízes do Nome", image: raizesDoNome },
  { id: "alfabeto-divino", title: "Cartas Alfabeto do Divino", image: alfabetoDivino },
  { id: "manual-psicogenealogia", title: "Manual da Psicogenealogia", image: manual },
];

type CommerceEntry = { merchant: string; priceCents: number; url: string; isbn?: string };
const commerceBooks = commerce.books as Record<string, CommerceEntry>;

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const formatPrice = (cents: number) => brl.format(cents / 100);

export const allBooks: Book[] = covers.map((b) => {
  const c = commerceBooks[b.id];
  return { ...b, price: formatPrice(c.priceCents), priceCents: c.priceCents, isbn: c.isbn, link: c.url };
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

