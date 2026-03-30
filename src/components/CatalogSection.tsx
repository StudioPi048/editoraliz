import { motion } from "framer-motion";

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

interface Book {
  title: string;
  price: string;
  image?: string;
  link?: string;
}

interface JourneyStage {
  icon: string;
  label: string;
  description: string;
  books: Book[];
  bgClass: string;
}

const stages: JourneyStage[] = [
  {
    icon: "🌱",
    label: "Início da Jornada",
    description: "Para quem está começando a olhar para si com mais sensibilidade e presença.",
    bgClass: "bg-sage-soft",
    books: [
      { title: "Tecendo a Vida para a nossa Criança", price: "R$ 55", image: tecendoCrianca, link: "https://hotmart.com/pt-br/marketplace/produtos/tecendo-a-vida-para-a-nossa-crianca-sob-o-olha-da-psicogenealogia/D87917245P" },
      { title: "Fé com Lê, Lê com Fé", price: "R$ 65", image: feComLe, link: "https://hotmart.com/pt-br/marketplace/produtos/fe-com-le-le-com-fe/V97168099I" },
    ],
  },
  {
    icon: "🌿",
    label: "Despertar da Consciência",
    description: "Obras que ampliam a percepção sobre sua história e seus vínculos.",
    bgClass: "bg-lavender-soft",
    books: [
      { title: "O Caminho é Individual, a Caminhada é Coletiva", price: "R$ 85", image: caminho, link: "https://hotmart.com/pt-br/marketplace/produtos/o-caminho-e-individual-a-caminhada-e-coletiva/V101419597E" },
      { title: "O Livro da Vida (P&B)", price: "R$ 105", image: livroVidaPb, link: "https://hotmart.com/pt-br/marketplace/produtos/o-livro-da-vida-preto-e-branco/I97168064N" },
      { title: "O Livro da Vida (Colorido)", price: "R$ 130", image: livroVidaColorido, link: "https://go.hotmart.com/D97168130X" },
    ],
  },
  {
    icon: "🌳",
    label: "Aprofundamento",
    description: "Para quem deseja compreender padrões e estruturas invisíveis.",
    bgClass: "bg-warm-soft",
    books: [
      { title: "Tecendo a Vida nas Organizações", price: "R$ 115", image: tecendoOrganizacoes },
      { title: "O Ato Simbólico na Psicogenealogia", price: "R$ 123", image: atoSimbolico, link: "https://hotmart.com/pt-br/marketplace/produtos/o-ato-simbolico-na-psicogenealogia/X103458951P" },
      { title: "Projeto Sentido Gestacional", price: "R$ 145", image: sentidoGestacional, link: "https://hotmart.com/pt-br/marketplace/produtos/hagsxd-projeto-sentido-gestacional-tjr08/K97614085L" },
    ],
  },
  {
    icon: "🌌",
    label: "Especialização",
    description: "Leituras profundas para integrar conhecimento e transformação.",
    bgClass: "bg-lavender-soft",
    books: [
      { title: "Raízes do Nome", price: "R$ 223", image: raizesDoNome, link: "https://loja.umlivro.com.br/raizes-do-nome-leticia-kuchockowolec-baccin-7422762/p" },
      { title: "Manual da Psicogenealogia", price: "R$ 230", image: manual, link: "https://go.hotmart.com/F101419556L" },
    ],
  },
];

const BookCard = ({ book, index }: { book: Book; index: number }) => {
  const content = (
    <>
      <div className="aspect-[3/4] rounded-lg overflow-hidden bg-muted mb-4 relative">
        {book.image ? (
          <img
            src={book.image}
            alt={book.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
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
      <p className="font-body text-sm text-lavender font-medium">{book.price}</p>
    </>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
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
    <section id="catalogo" className="py-20">
      <div className="max-w-6xl mx-auto px-6 md:px-12 mb-16 text-center">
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
          className="text-3xl md:text-4xl lg:text-5xl font-display text-foreground"
        >
          Uma jornada em etapas
        </motion.h2>
      </div>

      {stages.map((stage, stageIdx) => (
        <div key={stage.label} className={`${stage.bgClass} py-16`}>
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-10"
            >
              <span className="text-3xl mb-3 block">{stage.icon}</span>
              <h3 className="text-2xl md:text-3xl font-display text-foreground mb-3">
                {stage.label}
              </h3>
              <p className="text-muted-foreground font-body text-base max-w-xl">
                {stage.description}
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
              {stage.books.map((book, bookIdx) => (
                <BookCard key={book.title} book={book} index={bookIdx} />
              ))}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default CatalogSection;
