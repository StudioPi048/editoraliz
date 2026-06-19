import { motion } from "framer-motion";
import { ArrowRight, Flame, ShoppingBag } from "lucide-react";
import bannerImage from "@/assets/banner-prevenda.png";

const BUY_URL =
  "https://hotmart.com/pt-br/marketplace/produtos/o-codigo-secreto-do-dentes/X106406130U";

const PreSaleBanner = () => {
  return (
    <section
      aria-label="O Código Sagrado dos Dentes — Disponível para compra"
      className="relative w-full bg-gradient-to-b from-background via-accent/40 to-background px-2 sm:px-4 md:px-6 pt-2 md:pt-4 pb-4 md:pb-6"
    >
      {/* Warm golden glow behind the banner */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[92%] h-[85%] bg-[radial-gradient(circle_at_center,hsl(var(--warm)/0.22),transparent_70%)] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative max-w-7xl mx-auto rounded-xl md:rounded-2xl overflow-hidden ring-[3px] ring-warm/60 shadow-[0_30px_60px_-25px_hsl(var(--deep)/0.55),0_0_60px_-20px_hsl(var(--warm)/0.45)]"
      >
        {/* Launch ribbon */}
        <div className="absolute top-4 left-4 md:top-6 md:left-6 z-20">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-warm text-background text-[10px] md:text-xs font-body tracking-[0.2em] uppercase shadow-md ring-1 ring-warm/40">
            <Flame className="w-3 h-3 text-background" />
            Já Disponível
          </span>
        </div>

        {/* "Novo" floating badge */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-4 right-4 md:top-6 md:right-6 z-20"
        >
          <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-[10px] md:text-xs font-body tracking-[0.15em] uppercase shadow-[0_6px_20px_-6px_hsl(var(--primary)/0.8)] ring-1 ring-primary-foreground/20">
            <ShoppingBag className="w-3 h-3" />
            Lançamento
          </span>
        </motion.div>

        {/* Image with overlay for legibility on the right side */}
        <div className="relative">
          <img
            src={bannerImage}
            alt="O Código Sagrado dos Dentes — Letícia Kuchockowolec Baccin"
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
            href={BUY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 px-6 sm:px-7 md:px-8 py-3.5 md:py-4 rounded-full bg-warm text-background font-body text-sm sm:text-base font-medium tracking-wide shadow-[0_12px_30px_-10px_hsl(var(--warm)/0.7)] ring-1 ring-background/20 hover:translate-y-[-2px] hover:shadow-[0_18px_45px_-12px_hsl(var(--warm)/0.9)] transition-all duration-300"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Comprar agora</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Inner golden border highlight for relief */}
        <div className="pointer-events-none absolute inset-0 rounded-xl md:rounded-2xl ring-[6px] ring-inset ring-warm/10" />
      </motion.div>
    </section>
  );
};

export default PreSaleBanner;