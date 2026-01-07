import HeroSection from "@/components/HeroSection";
import ValueProposition from "@/components/ValueProposition";
import FeaturesSection from "@/components/FeaturesSection";
import ScreenshotsGallery from "@/components/ScreenshotsGallery";
import DownloadSection from "@/components/DownloadSection";
import TrustSection from "@/components/TrustSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <HeroSection />
      <ValueProposition />
      <FeaturesSection />
      <ScreenshotsGallery />
      <DownloadSection />
      <TrustSection />
      <Footer />
    </main>
  );
};

export default Index;
