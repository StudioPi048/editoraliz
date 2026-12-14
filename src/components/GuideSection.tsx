const guides = [
  { question: "Quero me entender melhor", answer: "O Caminho é Individual, a Caminhada é Coletiva", target: "caminho-individual" },
  { question: "Quero entender minha família", answer: "O Livro da Vida", target: "livro-da-vida-colorido" },
  { question: "Quero aprofundar de verdade", answer: "Manual da Psicogenealogia", target: "manual-psicogenealogia" },
];

const GuideSection = () => {
  return (
    <section id="guia" aria-labelledby="guia-titulo" className="scroll-anchor bg-warm-white border-t border-rule">
      <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <p className="font-ui text-xs font-semibold uppercase tracking-[0.18em] text-slate">Guia rápido</p>
        <h2 id="guia-titulo" className="mt-3 font-display text-3xl font-bold text-ink md:text-4xl">
          Não sabe por onde começar?
        </h2>
        <ul className="mt-8 grid border-t border-ink md:grid-cols-3">
          {guides.map((g) => (
            <li key={g.target} className="border-b border-rule md:border-b-0 md:border-r md:last:border-r-0">
              <a
                href={`#livro-${g.target}`}
                className="group flex h-full items-start justify-between gap-4 py-6 md:px-6 md:first:pl-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate"
              >
                <span>
                  <span className="block font-body text-sm text-ink/70">{g.question}</span>
                  <span className="mt-1 block font-display text-xl font-semibold leading-snug text-ink group-hover:text-slate">
                    {g.answer}
                  </span>
                </span>
                <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-6 h-4 w-4 shrink-0 text-slate" fill="none" stroke="currentColor" strokeWidth="1.25"><path d="M2 8h11M9 4l4 4-4 4" /></svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default GuideSection;
