import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import FlangesGrid from "@/components/FlangesGrid";

export const metadata: Metadata = {
  title: "Flanges | Royal Steel India",
  description:
    "Stainless steel, carbon steel, alloy steel, duplex, super duplex, nickel, copper nickel, titanium and galvanized flanges manufactured by Royal Steel India.",
};

export default function FlangesPage() {
  return (
    <main>
      <PageBanner title="Flanges" photoLabel="Flanges banner" photoSrc="/flanges/banner.png" />
      <FlangesGrid />
    </main>
  );
}
