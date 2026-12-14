import { bookPath } from "@/lib/book-sharing";
import { Link, useLocation } from "react-router-dom";
import { useCatalogNavigation } from "@/hooks/use-catalog-navigation";
import { catalogAnchor } from "@/lib/catalog-navigation";
import scene from "@/assets/mesa-editorial.webp.asset.json";
import sceneMobile from "@/assets/mesa-editorial-mobile.webp.asset.json";
import { ArrowDown } from "lucide-react";
import manual from "@/assets/manual.png";
import codigoSagrado from "@/assets/codigo-sagrado.png";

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
            <Link id="hero-manual" onClick={event => openBook(event, "manual-psicogenealogia", "hero-manual")} to={bookPath("manual-psicogenealogia")} aria-label="Ver detalhes: Manual da Psicogenealogia" className="absolute left-[8%] top-[9%] w-[37%] -rotate-[3deg]">
              <img src={manual} alt="Capa de Manual da Psicogenealogia" width={1080} height={1920} className="block w-full border border-ink/30 shadow-[3px_4px_5px_hsl(var(--ed-ink)/0.35)]" />
            </Link>
            <Link id="hero-codigo" onClick={event => openBook(event, "codigo-sagrado-dentes", "hero-codigo")} to={bookPath("codigo-sagrado-dentes")} aria-label="Ver detalhes: O Código Sagrado dos Dentes" className="absolute right-[8%] top-[17%] w-[41%] rotate-[3deg]">
              <img src={codigoSagrado} alt="Capa de O Código Sagrado dos Dentes" width={1320} height={1755} className="block w-full border border-ink/30 shadow-[3px_4px_5px_hsl(var(--ed-ink)/0.35)]" />
            </Link>
            <p className="absolute inset-x-4 bottom-2 bg-paper/95 p-1.5 font-ui text-[10px] leading-relaxed text-ink sm:inset-x-6 sm:bottom-4 sm:p-2 sm:text-xs">Manual da Psicogenealogia<br />O Código Sagrado dos Dentes</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
