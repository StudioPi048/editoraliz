import { motion } from "framer-motion";

const CtaSection = () => {
  return (
    <section className="section-padding bg-lavender-soft">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display text-foreground leading-snug mb-4">
            Sua história não começou em você.
          </h2>
          <p className="text-2xl md:text-3xl font-display italic text-lavender mb-12">
            Mas pode ser transformada por você.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#catalogo"
              className="px-8 py-4 bg-primary text-primary-foreground font-body text-sm tracking-wide rounded-lg hover:opacity-90 transition-opacity"
            >
              Explorar os livros
            </a>
            <a
              href="#guia"
              className="px-8 py-4 border border-primary text-primary font-body text-sm tracking-wide rounded-lg hover:bg-accent transition-colors"
            >
              Começar minha jornada
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaSection;
