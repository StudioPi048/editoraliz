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

export interface Book {
  id: string;
  title: string;
  price?: string;
  image?: string;
  link?: string;
  linkLabel?: string;
  containImage?: boolean;
}

export const allBooks: Book[] = [
  {
    id: "vladimir-tabua-esmeralda",
    title: "Vladimir e a Tábua de Esmeralda",
    image: vladimirTabuaEsmeralda.url,
    link: "https://loja.umlivro.com.br/vladimir-e-a-tabua-de-esmeralda--autoconhecimento--relacionamento-e-transicao-de-carreira-sob-a-otica-da-psicogenealogi-8507665/p",
    linkLabel: "Ver na Um Livro",
    containImage: true,
  },
  {
    id: "irma-clecy",
    title: "Irmã Clecy: A mãe dos migrantes",
    image: irmaClecy.url,
    link: "https://loja.umlivro.com.br/irma-clecy--a-mae-dos-migrantes-8515869/p",
    linkLabel: "Ver na Um Livro",
    containImage: true,
  },
  { id: "codigo-sagrado-dentes", title: "O Código Sagrado dos Dentes", price: "R$ 135", image: codigoSagrado, link: "https://hotmart.com/pt-br/marketplace/produtos/o-codigo-secreto-do-dentes/X106406130U" },
  { id: "tecendo-vida-crianca", title: "Tecendo a Vida para a nossa Criança", price: "R$ 55", image: tecendoCrianca, link: "https://hotmart.com/pt-br/marketplace/produtos/tecendo-a-vida-para-a-nossa-crianca-sob-o-olha-da-psicogenealogia/D87917245P" },
  { id: "fe-com-le", title: "Fé com Lê, Lê com Fé", price: "R$ 65", image: feComLe, link: "https://hotmart.com/pt-br/marketplace/produtos/fe-com-le-le-com-fe/V97168099I" },
  { id: "caminho-individual", title: "O Caminho é Individual, a Caminhada é Coletiva", price: "R$ 85", image: caminho, link: "https://hotmart.com/pt-br/marketplace/produtos/o-caminho-e-individual-a-caminhada-e-coletiva/V101419597E" },
  { id: "livro-da-vida-pb", title: "O Livro da Vida (P&B)", price: "R$ 110", image: livroVidaPb, link: "https://hotmart.com/pt-br/marketplace/produtos/o-livro-da-vida-preto-e-branco/I97168064N" },
  { id: "livro-da-vida-colorido", title: "O Livro da Vida (Colorido)", price: "R$ 130", image: livroVidaColorido, link: "https://go.hotmart.com/D97168130X" },
  { id: "tecendo-vida-organizacoes", title: "Tecendo a Vida nas Organizações", price: "R$ 110", image: tecendoOrganizacoes, link: "https://go.hotmart.com/Y97168090R?dp=1" },
  { id: "ato-simbolico", title: "O Ato Simbólico na Psicogenealogia", price: "R$ 123", image: atoSimbolico, link: "https://hotmart.com/pt-br/marketplace/produtos/o-ato-simbolico-na-psicogenealogia/X103458951P" },
  { id: "sentido-gestacional", title: "Projeto Sentido Gestacional", price: "R$ 145", image: sentidoGestacional, link: "https://go.hotmart.com/N97168080L?dp=1" },
  { id: "raizes-do-nome", title: "Raízes do Nome", price: "R$ 223", image: raizesDoNome, link: "https://go.hotmart.com/V97663066Y?dp=1" },
  { id: "alfabeto-divino", title: "Cartas Alfabeto do Divino", price: "R$ 165", image: alfabetoDivino, link: "https://go.hotmart.com/W97168120J" },
  { id: "manual-psicogenealogia", title: "Manual da Psicogenealogia", price: "R$ 230", image: manual, link: "https://go.hotmart.com/F101419556L" },
];

export const merchantFor = (url?: string) => {
  if (!url) return undefined;
  if (url.includes("umlivro.com.br")) return "Um Livro";
  if (url.includes("hotmart.com")) return "Hotmart";
  return undefined;
};

export const ctaLabelFor = (book: Book) => {
  const merchant = merchantFor(book.link);
  if (book.linkLabel) return book.linkLabel;
  return merchant ? `Comprar na ${merchant}` : "Ver detalhes";
};

const BookCard = ({ book }: { book: Book }) => {
  const cta = ctaLabelFor(book);
  return (
    <li id={`livro-${book.id}`} className="scroll-anchor flex">
      <a
        href={book.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${cta}: ${book.title} (abre em nova aba)`}
        className="group flex w-full flex-col bg-warm-white border border-rule transition-colors hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate"
      >
        <div className="bg-paper border-b border-rule p-3 sm:p-5">
          <div className="aspect-[3/4] flex items-center justify-center">
            <img
              src={book.image}
              alt={book.title}
              className="h-full w-full object-contain drop-shadow-[2px_3px_0_hsl(var(--ed-ink)/0.14)]"
              loading="lazy"
            />
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-3 sm:p-4">
          <h3 className="font-display text-[0.95rem] sm:text-lg font-semibold leading-snug text-ink">
            {book.title}
          </h3>
          <div className="mt-auto flex flex-col items-start gap-1.5 sm:flex-row sm:items-end sm:justify-between sm:gap-2 border-t border-rule pt-3 font-ui">
            {book.price ? (
              <span className="tabular whitespace-nowrap text-sm sm:text-base font-semibold text-ink">{book.price}</span>
            ) : (
              <span aria-hidden="true" className="hidden sm:block" />
            )}
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate underline-offset-4 group-hover:underline sm:text-right">
              {cta}
              <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0 transition-transform motion-safe:group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.25"><path d="M2 8h11M9 4l4 4-4 4" /></svg>
            </span>
          </div>
        </div>
      </a>
    </li>
  );
};

const CatalogSection = () => {
  return (
    <section id="catalogo" aria-labelledby="catalogo-titulo" className="scroll-anchor bg-paper border-t border-rule">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <header className="mb-8 md:mb-10 flex flex-col gap-4 border-b border-ink pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="catalogo-titulo" className="font-display text-4xl md:text-5xl font-bold text-ink">
              Catálogo
            </h2>
            <p className="mt-2 font-ui text-sm font-medium text-ink/70">
              <span className="tabular">{allBooks.length}</span> obras
            </p>
          </div>
          <nav aria-label="Atalhos do catálogo" className="font-ui text-sm font-semibold text-slate flex flex-wrap gap-x-6 gap-y-2">
            <a href="#guia" className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate">Por onde começar</a>
            <a href="#autora" className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate">Sobre a autora</a>
          </nav>
        </header>
        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {allBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default CatalogSection;
