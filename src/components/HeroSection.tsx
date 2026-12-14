import vladimir from "@/assets/vladimir-e-a-tabua-de-esmeralda.jpg.asset.json";
import irmaClecy from "@/assets/irma-clecy-a-mae-dos-migrantes.jpg.asset.json";

const HeroSection = () => {
  return (
    <section aria-labelledby="hero-titulo" className="bg-paper">
      <div className="mx-auto grid max-w-[1240px] gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-10 md:py-14 lg:gap-16 lg:px-8">
        <div className="max-w-xl">
          <p className="font-ui text-xs font-semibold uppercase tracking-[0.18em] text-slate">Editora LIZ</p>
          <h1
            id="hero-titulo"
            className="mt-4 font-display text-[2.1rem] font-bold leading-[1.08] text-ink [text-wrap:balance] sm:text-5xl lg:text-[3.6rem]"
          >
            Histórias que revelam aquilo que a sua alma <em className="font-semibold italic text-slate">sempre soube.</em>
          </h1>
          <p className="mt-5 font-body text-base leading-relaxed text-ink/80 md:text-lg">
            A Psicogenealogia como caminho para compreender sua história, curar padrões e ressignificar sua jornada.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 font-ui">
            <a
              href="#catalogo"
              className="inline-flex items-center gap-2 border border-ink bg-ink px-6 py-3.5 text-sm font-semibold text-warm-white transition-colors hover:bg-slate hover:border-slate focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate"
            >
              Explorar catálogo
              <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.25"><path d="M2 8h11M9 4l4 4-4 4" /></svg>
            </a>
            <a
              href="#guia"
              className="text-sm font-semibold text-ink underline decoration-rule decoration-2 underline-offset-[6px] hover:decoration-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate"
            >
              Por onde começar
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[420px] md:max-w-[460px]">
          <div className="relative aspect-[4/5] overflow-hidden bg-slate sm:aspect-[4/5]">
            {/* structural rules */}
            <div aria-hidden="true" className="absolute inset-4 border border-print-lavender/25" />
            <div aria-hidden="true" className="absolute inset-x-4 bottom-[14%] h-px bg-print-lavender/25" />
            <img
              src={vladimir.url}
              alt="Capa de Vladimir e a Tábua de Esmeralda"
              className="absolute left-[10%] top-[10%] w-[50%] -rotate-[4deg] border border-ink/30 shadow-[6px_8px_0_hsl(var(--ed-ink)/0.35)]"
            />
            <img
              src={irmaClecy.url}
              alt="Capa de Irmã Clecy: A mãe dos migrantes"
              className="absolute right-[10%] top-[24%] w-[50%] rotate-[3deg] border border-ink/30 shadow-[6px_8px_0_hsl(var(--ed-ink)/0.35)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
