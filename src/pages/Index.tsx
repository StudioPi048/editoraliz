import { applyHomeHead } from "@/lib/book-head";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CatalogSection from "@/components/CatalogSection";
import GuideSection from "@/components/GuideSection";
import EditorialSections from "@/components/EditorialSections";
import { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { readCatalogOrigin, type CatalogOrigin } from "@/lib/catalog-navigation";
import Footer from "@/components/Footer";

const Index = () => {
  const location = useLocation();
  useLayoutEffect(() => { applyHomeHead(); }, []);
  const previous = useRef<{ hash: string; search: string }>();
  useLayoutEffect(() => {
    const restore = (location.state as { catalogRestore?: CatalogOrigin } | null)?.catalogRestore;
    const valid = readCatalogOrigin({ catalogOrigin: restore });
    if (valid) {
      const frame = requestAnimationFrame(() => {
        document.getElementById(valid.focusId)?.focus({ preventScroll: true });
        window.scrollTo({ top: valid.scrollY, behavior: "instant" });
      });
      previous.current = { hash: location.hash, search: location.search };
      return () => cancelAnimationFrame(frame);
    }
    if (!previous.current || previous.current.hash !== location.hash) {
      if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
    }
    previous.current = { hash: location.hash, search: location.search };
  }, [location]);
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
