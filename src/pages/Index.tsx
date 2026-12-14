import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CatalogSection from "@/components/CatalogSection";
import GuideSection from "@/components/GuideSection";
import EditorialSections from "@/components/EditorialSections";
import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { catalogReturn } from "@/components/BookCard";
import Footer from "@/components/Footer";

const Index = () => {
  const location = useLocation(), navigation = useNavigationType();
  useEffect(() => {
    if (navigation === "POP" && catalogReturn.url === `${location.pathname}${location.search}#catalogo`) {
      requestAnimationFrame(() => {
        window.scrollTo({ top: catalogReturn.scrollY, behavior: "instant" });
        document.getElementById(`detalhes-${catalogReturn.id}`)?.focus({ preventScroll: true });
      });
    } else if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    }
  }, [location, navigation]);
  return (
    <main className="bg-paper text-ink">
      <Navbar />
      <HeroSection />
      <CatalogSection />
      <GuideSection />
      <EditorialSections />
      <Footer />
    </main>
  );
};

export default Index;
