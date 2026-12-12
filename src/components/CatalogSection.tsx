import { motion } from "framer-motion";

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

interface Book {
  title: string;
  price?: string;
  image?: string;
  link?: string;
  linkLabel?: string;
  containImage?: boolean;
}

const allBooks: Book[] = [
  {
    title: "Vladimir e a Tábua de Esmeralda",
    image: vladimirTabuaEsmeralda.url,
    link: "https://loja.umlivro.com.br/vladimir-e-a-tabua-de-esmeralda--autoconhecimento--relacionamento-e-transicao-de-carreira-sob-a-otica-da-psicogenealogi-8507665/p",
    linkLabel: "Ver na Um Livro",
    containImage: true,
  },
  {
    title: "Irmã Clecy: A mãe dos migrantes",
    image: irmaClecy.url,
    link: "https://loja.umlivro.com.br/irma-clecy--a-mae-dos-migrantes-8515869/p",
    linkLabel: "Ver na Um Livro",
    containImage: true,
  },
  { title: "O Código Sagrado dos Dentes", price: "R$ 135", image: codigoSagrado, link: "https://hotmart.com/pt-br/marketplace/produtos/o-codigo-secreto-do-dentes/X106406130U" },
  { title: "Tecendo a Vida para a nossa Criança", price: "R$ 55", image: tecendoCrianca, link: "https://hotmart.com/pt-br/marketplace/produtos/tecendo-a-vida-para-a-nossa-crianca-sob-o-olha-da-psicogenealogia/D87917245P" },
  { title: "Fé com Lê, Lê com Fé", price: "R$ 65", image: feComLe, link: "https://hotmart.com/pt-br/marketplace/produtos/fe-com-le-le-com-fe/V97168099I" },
  { title: "O Caminho é Individual, a Caminhada é Coletiva", price: "R$ 85", image: caminho, link: "https://hotmart.com/pt-br/marketplace/produtos/o-caminho-e-individual-a-caminhada-e-coletiva/V101419597E" },
  { title: "O Livro da Vida (P&B)", price: "R$ 110", image: livroVidaPb, link: "https://hotmart.com/pt-br/marketplace/produtos/o-livro-da-vida-preto-e-branco/I97168064N" },
  { title: "O Livro da Vida (Colorido)", price: "R$ 130", image: livroVidaColorido, link: "https://go.hotmart.com/D97168130X" },
  { title: "Tecendo a Vida nas Organizações", price: "R$ 110", image: tecendoOrganizacoes, link: "https://go.hotmart.com/Y97168090R?dp=1" },
  { title: "O Ato Simbólico na Psicogenealogia", price: "R$ 123", image: atoSimbolico, link: "https://hotmart.com/pt-br/marketplace/produtos/o-ato-simbolico-na-psicogenealogia/X103458951P" },
  { title: "Projeto Sentido Gestacional", price: "R$ 145", image: sentidoGestacional, link: "https://go.hotmart.com/N97168080L?dp=1" },
  { title: "Raízes do Nome", price: "R$ 223", image: raizesDoNome, link: "https://go.hotmart.com/V97663066Y?dp=1" },
  { title: "Cartas Alfabeto do Divino", price: "R$ 165", image: alfabetoDivino, link: "https://go.hotmart.com/W97168120J" },
  { title: "Manual da Psicogenealogia", price: "R$ 230", image: manual, link: "https://go.hotmart.com/F101419556L" },
];

const BookCard = ({ book, index }: { book: Book; index: number }) => {
  const secondaryText = book.price ?? book.linkLabel;

  const content = (
    <>
      <div className="aspect-[3/4] rounded-lg overflow-hidden bg-muted mb-4 relative">
        {book.image ? (
          <img
            src={book.image}
            alt={book.title}
            className={`w-full h-full ${book.containImage ? "object-contain" : "object-cover"} transition-transform duration-700 group-hover:scale-105`}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-accent p-6">
            <p className="font-display text-center text-accent-foreground text-sm leading-relaxed">
              {book.title}
            </p>
          </div>
        )}
      </div>
      <h4 className="font-display text-sm md:text-base text-foreground leading-snug mb-1">
        {book.title}
      </h4>
      {secondaryText && (
        <p className="font-body text-sm text-lavender font-medium">{secondaryText}</p>
      )}
    </>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      className="group cursor-pointer"
    >
      {book.link ? (
        <a href={book.link} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      ) : (
        content
      )}
    </motion.div>
  );
};

const CatalogSection = () => {
  return (
    <section id="catalogo" className="py-20 bg-sage-soft">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="mb-16 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm tracking-[0.25em] uppercase text-sage mb-4 font-body"
          >
            Catálogo
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-display text-foreground mb-4"
          >
            Nossos Livros
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground font-body text-base max-w-xl mx-auto"
          >
            Cada obra é um convite para olhar sua história com consciência — e transformá-la em potência.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 md:gap-8">
          {allBooks.map((book, idx) => (
            <BookCard key={book.title} book={book} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CatalogSection;
