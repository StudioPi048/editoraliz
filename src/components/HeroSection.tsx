import { bookPath } from "@/lib/book-sharing";
import { Link, useLocation } from "react-router-dom";
import { useCatalogNavigation } from "@/hooks/use-catalog-navigation";
import { catalogAnchor } from "@/lib/catalog-navigation";
import scene from "@/assets/mesa-editorial.webp.asset.json";
import sceneMobile from "@/assets/mesa-editorial-mobile.webp.asset.json";
import { ArrowDown } from "lucide-react";
import vladimir from "@/assets/vladimir-e-a-tabua-de-esmeralda.jpg.asset.json";
import irmaClecy from "@/assets/irma-clecy-a-mae-dos-migrantes.jpg.asset.json";

const HeroSection = () => {
  const location = useLocation();
  const { openBook } = useCatalogNavigation();
  return (
    <section aria-labelledby="hero-titulo" className="bg-paper">
      <div className="mx-auto grid max-w-[1240px] gap-8 px-4 py-10 sm:px-6 md:grid-cols-[0.48fr_0.52fr] md:items-center md:gap-10 md:py-14 lg:gap-10 lg:px-8">
        <div className="max-w-xl">
          <p className="font-ui text-xs font-semibold uppercase tracking-[0.18em] text-slate">Editora LIZ</p>
          <h1
            id="hero-titulo"
            className="mt-4 font-display text-[2.1rem] font-bold leading-[1.08] text-ink [text-wrap:balance] sm:text-5xl lg:text-[3.6rem]"
          >
            Livros para ler a <em className="font-semibold italic text-slate">própria história.</em>
          </h1>
          <p className="mt-5 font-body text-base leading-relaxed text-ink/80 md:text-lg">
            Explore livros de Psicogenealogia, memória e autoconhecimento publicados pela Editora LIZ.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 font-ui">
            <Link
              to={catalogAnchor(location.search, "#catalogo")}
              className="inline-flex items-center gap-2 border border-ink bg-ink px-6 py-3.5 text-sm font-semibold text-warm-white transition-colors hover:bg-slate hover:border-slate focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate"
            >
              Explorar catálogo
              <ArrowDown size={16} aria-hidden="true" />
            </Link>
            <Link
              to={catalogAnchor(location.search, "#guia")}
              className="text-sm font-semibold text-ink underline decoration-rule decoration-2 underline-offset-[6px] hover:decoration-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate"
            >
              Por onde começar
            </Link>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[420px] md:max-w-none">
          <div className="relative aspect-square overflow-hidden bg-slate">
            <picture><source media="(max-width: 767px)" srcSet={sceneMobile.url} /><img src={scene.url} alt="" width={1280} height={1280} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" /></picture>
            {/* structural rules */}
            <div aria-hidden="true" className="absolute inset-4 border border-ink/15" />
            <div aria-hidden="true" className="absolute inset-x-4 bottom-[14%] h-px bg-ink/15" />
            <Link id="hero-vladimir" onClick={event => openBook(event, "vladimir-tabua-esmeralda", "hero-vladimir")} to={bookPath("vladimir-tabua-esmeralda")} aria-label="Ver detalhes: Vladimir e a Tábua de Esmeralda" className="absolute left-[9%] top-[8%] w-[46%] -rotate-[4deg]">
              <img src={vladimir.url} alt="Capa de Vladimir e a Tábua de Esmeralda" className="w-full border border-ink/30 shadow-[3px_4px_5px_hsl(var(--ed-ink)/0.35)]" />
            </Link>
            <Link id="hero-clecy" onClick={event => openBook(event, "irma-clecy", "hero-clecy")} to={bookPath("irma-clecy")} aria-label="Ver detalhes: Irmã Clecy: A mãe dos migrantes" className="absolute right-[9%] top-[20%] w-[46%] rotate-[3deg]">
              <img src={irmaClecy.url} alt="Capa de Irmã Clecy: A mãe dos migrantes" className="w-full border border-ink/30 shadow-[3px_4px_5px_hsl(var(--ed-ink)/0.35)]" />
            </Link>
            <p className="absolute inset-x-4 bottom-2 bg-paper/95 p-1.5 font-ui text-[10px] leading-relaxed text-ink sm:inset-x-6 sm:bottom-4 sm:p-2 sm:text-xs">Vladimir e a Tábua de Esmeralda<br />Irmã Clecy: A mãe dos migrantes</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
