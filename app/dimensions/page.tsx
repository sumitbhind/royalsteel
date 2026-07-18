import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import DimensionsGrid from "@/components/DimensionsGrid";

export const metadata: Metadata = {
  title: "Dimensions | Royal Steel India",
  description:
    "Dimension charts for flanges, fittings, pipes and forged components across ASME, BS, DIN and ANSI standards, manufactured by Royal Steel India.",
};

export default function DimensionsPage() {
  return (
    <main>
      <PageBanner title="Dimensions" photoLabel="Dimensions page banner" />
      <DimensionsGrid />
    </main>
  );
}
