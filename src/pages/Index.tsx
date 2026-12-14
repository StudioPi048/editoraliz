import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HookSection from "@/components/HookSection";
import AboutSection from "@/components/AboutSection";
import CatalogSection from "@/components/CatalogSection";
import GuideSection from "@/components/GuideSection";
import EmotionalSection from "@/components/EmotionalSection";
import AuthorSection from "@/components/AuthorSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="overflow-x-clip">
      <Navbar />
      <HeroSection />
      <CatalogSection />
      <GuideSection />
      <HookSection />
      <AboutSection />
      <EmotionalSection />
      <AuthorSection />
      <CtaSection />
      <Footer />
    </main>
  );
};

export default Index;
