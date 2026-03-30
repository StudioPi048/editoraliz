import { motion } from "framer-motion";

const HookSection = () => {
  const lines = [
    "Você sente que repete histórias que não escolheu?",
    "Já percebeu padrões que atravessam gerações?",
    "Existe algo na sua vida que pede compreensão — mas ainda não encontrou linguagem?",
  ];

  return (
    <section className="section-padding bg-lavender-soft">
      <div className="max-w-3xl mx-auto text-center">
        <div className="space-y-6 mb-12">
          {lines.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.2 }}
              className="text-xl md:text-2xl font-display text-foreground leading-relaxed"
            >
              {line}
            </motion.p>
          ))}
        </div>

        <div className="divider-organic w-24 mx-auto mb-8" />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-lg md:text-xl font-display italic text-lavender"
        >
          Talvez a resposta esteja na sua árvore.
        </motion.p>
      </div>
    </section>
  );
};

export default HookSection;
