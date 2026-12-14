import { useEffect, useState } from "react";

const links = [
  { href: "#catalogo", label: "Catálogo" },
  { href: "#guia", label: "Por onde começar" },
  { href: "#autora", label: "Autora" },
  { href: "#contato", label: "Contato" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border/60 shadow-sm"
          : "bg-background/60 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 h-14 md:h-16 flex items-center justify-between">
        <a
          href="#"
          className="font-display text-base md:text-lg tracking-wide text-foreground"
        >
          Editora <em className="text-lavender italic font-medium">LIZ</em>
        </a>
        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#catalogo"
          className="hidden md:inline-flex font-body text-xs tracking-wide px-4 py-2 rounded-full border border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          Livros
        </a>
      </div>
      <ul className="md:hidden flex gap-5 overflow-x-auto px-6 pb-2 font-ui text-sm font-semibold">
        {links.map((l) => (
          <li key={l.href} className="shrink-0">
            <a href={l.href} className="text-muted-foreground hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;