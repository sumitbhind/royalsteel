import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import AboutStorySection from "@/components/AboutStorySection";
import StatsCounterSection from "@/components/StatsCounterSection";
import CoreValuesSection from "@/components/CoreValuesSection";
import ProductRangeSection from "@/components/ProductRangeSection";
import ContactHighlights from "@/components/ContactHighlights";

export const metadata: Metadata = {
  title: "About Us | Royal Steel India",
  description:
    "Established in 1999, Royal Steel India is a leading manufacturer, supplier and exporter of flanges and pipe fittings, ISO 9001:2015 certified.",
};

export default function AboutPage() {
  return (
    <main>
      <PageBanner title="About Us" photoLabel="About page banner" photoSrc="/about-banner.png" />
      <AboutStorySection />
      <StatsCounterSection />
      <CoreValuesSection />
      <ProductRangeSection />
      <ContactHighlights />
    </main>
  );
}
