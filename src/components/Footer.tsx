const links = [
  { href: "#catalogo", label: "Catálogo" },
  { href: "#guia", label: "Por onde começar" },
  { href: "#autora", label: "Autora" },
];

const Footer = () => {
  return (
    <footer id="contato" className="scroll-anchor border-t border-ink bg-paper">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-4 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="font-display text-lg font-semibold text-ink">Editora LIZ</p>
          <p className="mt-1 font-body text-sm text-ink/70">Portal de entrada para a Psicogenealogia</p>
        </div>
        <nav aria-label="Rodapé" className="flex flex-wrap gap-x-6 gap-y-2 font-ui text-sm font-semibold text-slate">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
