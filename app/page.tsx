import Hero from "@/components/Hero";
import CatalogueBanner from "@/components/CatalogueBanner";
import CategoryTabs from "@/components/CategoryTabs";
import AboutSection from "@/components/AboutSection";
import ProductCategories from "@/components/ProductCategories";
import QualitySection from "@/components/QualitySection";
import MissionVision from "@/components/MissionVision";
import IndustriesGrid from "@/components/IndustriesGrid";
import ContactSection from "@/components/ContactSection";
import ClientsSection from "@/components/ClientsSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <CatalogueBanner />
      <CategoryTabs />
      <AboutSection />
      <ProductCategories />
      <QualitySection />
      <MissionVision />
      <IndustriesGrid />
      <ContactSection />
      <ClientsSection />
    </main>
  );
}
