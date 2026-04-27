import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import bannerImage from "@/assets/banner-prevenda.png";

const FORM_URL =
  "https://docs.google.com/forms/d/1Jo3TLST_9AeDUVUN9ODtX1t9Gje-K08-0VJmsAT9LiM/viewform";

const PreSaleBanner = () => {
  return (
    <section
      aria-label="Pré-venda - O Código Sagrado dos Dentes"
      className="relative w-full bg-gradient-to-b from-background via-accent/30 to-background px-4 sm:px-6 md:px-10 pt-6 md:pt-8 pb-8 md:pb-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative max-w-6xl mx-auto rounded-2xl md:rounded-[28px] overflow-hidden ring-1 ring-primary/15 shadow-[0_30px_60px_-25px_hsl(var(--deep)/0.55),0_8px_20px_-12px_hsl(var(--deep)/0.4)]"
      >
        {/* Pre-sale ribbon */}
        <div className="absolute top-4 left-4 md:top-6 md:left-6 z-20">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background/90 backdrop-blur-sm text-foreground text-[10px] md:text-xs font-body tracking-[0.2em] uppercase shadow-md ring-1 ring-primary/20">
            <Sparkles className="w-3 h-3 text-warm" />
            Pré-venda · Lançamento
          </span>
        </div>

        {/* Image with overlay for legibility on the right side */}
        <div className="relative">
          <img
            src={bannerImage}
            alt="Pré-venda - O Código Sagrado dos Dentes, por Letícia Kuchockowolec Baccin"
            className="w-full h-auto block select-none"
            draggable={false}
          />
          {/* Soft right-side gradient so the CTA sits on a clean area */}
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-[hsl(var(--deep)/0.55)] via-[hsl(var(--deep)/0.15)] to-transparent hidden md:block" />
          {/* Bottom gradient on mobile for the CTA */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[hsl(var(--deep)/0.7)] to-transparent md:hidden" />
        </div>

        {/* CTA — desktop: bottom-right safe zone; mobile: bottom-center */}
        <div className="absolute inset-0 flex md:items-end md:justify-end items-end justify-center p-4 sm:p-6 md:p-8 lg:p-10">
          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-5 sm:px-6 md:px-7 py-3 md:py-3.5 rounded-full bg-primary text-primary-foreground font-body text-xs sm:text-sm tracking-wide shadow-[0_12px_30px_-10px_hsl(var(--primary)/0.7)] ring-1 ring-primary-foreground/10 hover:translate-y-[-1px] hover:shadow-[0_18px_40px_-12px_hsl(var(--primary)/0.85)] transition-all duration-300"
          >
            <span>Garanta sua pré-venda</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Subtle inner highlight for relief */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl md:rounded-[28px] ring-1 ring-inset ring-white/5" />
      </motion.div>
    </section>
  );
};

export default PreSaleBanner;