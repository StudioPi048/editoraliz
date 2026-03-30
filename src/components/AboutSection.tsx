import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section className="section-padding">
      <div className="max-w-3xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-sm tracking-[0.25em] uppercase text-sage mb-6 font-body"
        >
          Sobre a Editora
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl font-display leading-relaxed text-foreground mb-8"
        >
          A Editora LIZ nasce com o propósito de traduzir a complexidade da Psicogenealogia em experiências{" "}
          <em className="text-lavender italic">acessíveis, profundas e transformadoras.</em>
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg text-muted-foreground font-body leading-relaxed"
        >
          Cada obra é um convite para olhar sua história com consciência — e transformá-la em potência.
        </motion.p>
      </div>
    </section>
  );
};

export default AboutSection;
