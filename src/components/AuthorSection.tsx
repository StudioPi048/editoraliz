import { motion } from "framer-motion";

const AuthorSection = () => {
  return (
    <section className="section-padding">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="aspect-square rounded-2xl bg-accent flex items-center justify-center"
          >
            <div className="text-center p-8">
              <p className="font-display text-4xl text-lavender mb-2">LB</p>
              <p className="font-body text-sm text-muted-foreground">Letícia Baccin</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-sm tracking-[0.25em] uppercase text-sage mb-4 font-body">
              Sobre a Autora
            </p>
            <h2 className="text-3xl md:text-4xl font-display text-foreground mb-6">
              Letícia Baccin
            </h2>
            <div className="space-y-4 text-muted-foreground font-body leading-relaxed">
              <p>
                Referência internacional em Psicogenealogia, Letícia Baccin dedica sua vida a traduzir 
                a complexidade das heranças familiares em caminhos de compreensão e transformação.
              </p>
              <p>
                Com formação sólida e uma trajetória profundamente humana, sua missão é tornar a 
                Psicogenealogia acessível — para que cada pessoa possa olhar para sua própria árvore 
                com consciência e acolhimento.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AuthorSection;
