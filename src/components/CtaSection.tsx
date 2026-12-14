const CtaSection = () => {
  return (
    <section aria-label="Voltar ao catálogo" className="bg-slate text-warm-white">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-5 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <p className="font-display text-2xl leading-snug md:text-3xl">
          Sua história não começou em você.{" "}
          <em className="text-print-lavender">Mas pode ser transformada por você.</em>
        </p>
        <a
          href="#catalogo"
          className="inline-flex shrink-0 items-center gap-2 self-start border border-warm-white px-6 py-3.5 font-ui text-sm font-semibold hover:bg-warm-white hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-white md:self-auto"
        >
          Ver o catálogo
          <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.25"><path d="M2 8h11M9 4l4 4-4 4" /></svg>
        </a>
      </div>
    </section>
  );
};

export default CtaSection;
