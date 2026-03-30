import { motion } from "framer-motion";

const EmotionalSection = () => {
  return (
    <section className="section-padding bg-lavender-soft">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <span className="text-5xl mb-8 block opacity-30">❝</span>
          <blockquote className="text-2xl md:text-3xl font-display italic leading-relaxed text-foreground mb-8">
            Quando comecei a ler, percebi que não era apenas sobre minha história…
            <br />
            <span className="text-lavender">era sobre todas as mulheres antes de mim.</span>
          </blockquote>
          <div className="divider-organic w-16 mx-auto" />
        </motion.div>
      </div>
    </section>
  );
};

export default EmotionalSection;
