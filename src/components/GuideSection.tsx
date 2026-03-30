import { motion } from "framer-motion";

const guides = [
  {
    question: "Quero me entender melhor",
    answer: "O Caminho é Individual, a Caminhada é Coletiva",
    icon: "🔍",
  },
  {
    question: "Quero entender minha família",
    answer: "O Livro da Vida",
    icon: "🌳",
  },
  {
    question: "Quero aprofundar de verdade",
    answer: "Manual da Psicogenealogia",
    icon: "📖",
  },
];

const GuideSection = () => {
  return (
    <section id="guia" className="section-padding">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-sm tracking-[0.25em] uppercase text-sage mb-4 font-body">
            Guia rápido
          </p>
          <h2 className="text-3xl md:text-4xl font-display text-foreground">
            Não sabe por onde começar?
          </h2>
        </motion.div>

        <div className="space-y-4">
          {guides.map((g, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group flex items-center gap-6 p-6 rounded-xl bg-card border border-border hover:border-lavender-light hover:shadow-md transition-all cursor-pointer"
            >
              <span className="text-2xl flex-shrink-0">{g.icon}</span>
              <div className="flex-1">
                <p className="font-body text-muted-foreground text-sm mb-1">{g.question}</p>
                <p className="font-display text-lg text-foreground group-hover:text-lavender transition-colors">
                  {g.answer}
                </p>
              </div>
              <span className="text-muted-foreground group-hover:text-lavender transition-colors text-xl">→</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GuideSection;
