import bannerImage from "@/assets/banner-prevenda.png";

const PreSaleBanner = () => {
  return (
    <a
      href="https://docs.google.com/forms/d/1Jo3TLST_9AeDUVUN9ODtX1t9Gje-K08-0VJmsAT9LiM/viewform"
      target="_blank"
      rel="noopener noreferrer"
      className="relative block w-full group"
      aria-label="Pré-venda do novo livro O Código Sagrado dos Dentes"
    >
      <img
        src={bannerImage}
        alt="Pré-venda - O Código Sagrado dos Dentes, por Letícia Kuchockowolec Baccin"
        className="w-full h-auto block"
      />
      <div className="absolute inset-0 flex items-end justify-end p-4 sm:p-6 md:p-8 lg:pr-16">
        <span className="inline-flex items-center px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-primary text-primary-foreground font-body text-xs sm:text-sm tracking-wide shadow-lg hover:opacity-90 transition-opacity">
          Garanta sua pré-venda
        </span>
      </div>
    </a>
  );
};

export default PreSaleBanner;