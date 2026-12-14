import { Link, useLocation } from "react-router-dom";
const links = [
  { href: "/#catalogo", label: "Catálogo" },
  { href: "/#guia", label: "Guia de leitura" },
  { href: "/#sobre", label: "Sobre a Editora" },
];

const focus = "rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate";

const Navbar = () => {
  const location = useLocation();
  return (
  <nav aria-label="Principal" className="sticky top-0 z-40 w-full border-b border-rule bg-paper/95 backdrop-blur-sm">
    <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-3 sm:px-6 lg:px-8">
      <a href="#" className={`font-display text-base md:text-lg tracking-wide text-ink ${focus}`}>
        Editora <em className="font-medium italic text-slate">LIZ</em>
      </a>
      <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 font-ui text-sm font-semibold sm:gap-x-8">
        {links.map((l) => (
          <li key={l.href}>
            <Link to={{ pathname: "/", search: location.search, hash: l.href.slice(1) }} className={`text-ink/75 hover:text-ink underline-offset-4 hover:underline ${focus}`}>
              {l.label}
            </Link>
          </li>
        ))}
        <li>
          <a href="https://academializ.com.br/#ecossistema" className={`text-slate hover:text-ink underline-offset-4 hover:underline ${focus}`}>
            Voltar ao Instituto LIZ
          </a>
        </li>
      </ul>
    </div>
  </nav>
);
};

export default Navbar;
