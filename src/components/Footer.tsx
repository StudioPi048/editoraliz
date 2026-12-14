import { Link, useLocation } from "react-router-dom";
const links = [
  { href: "/#catalogo", label: "Catálogo" },
  { href: "/#guia", label: "Guia de leitura" },
  { href: "/#sobre", label: "Sobre a Editora" },
];

const Footer = () => {
  const location = useLocation();
  return (
    <footer id="contato" className="scroll-anchor border-t border-ink bg-paper">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-4 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="font-display text-lg font-semibold text-ink">Editora LIZ</p>
          <p className="mt-1 font-body text-sm text-ink/70">© {new Date().getFullYear()} Editora LIZ · Psicogenealogia e memória</p>
        </div>
        <nav aria-label="Rodapé" className="flex flex-wrap gap-x-6 gap-y-2 font-ui text-sm font-semibold text-slate">
          {links.map((l) => (
            <Link key={l.href} to={{ pathname: "/", search: location.search, hash: l.href.slice(1) }} className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate">
              {l.label}
            </Link>
          ))}
          <a href="https://academializ.com.br/#ecossistema" className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate">
            Voltar ao Instituto LIZ
          </a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
