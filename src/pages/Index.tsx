import Navbar from "@/components/Navbar";
import PreSaleBanner from "@/components/PreSaleBanner";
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
    <main className="overflow-x-hidden">
      <Navbar />
      <PreSaleBanner />
      <HeroSection />
      <HookSection />
      <AboutSection />
      <CatalogSection />
      <GuideSection />
      <EmotionalSection />
      <AuthorSection />
      <CtaSection />
      <Footer />
    </main>
  );
};

export default Index;
