import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import AsmeB169Fittings from "@/components/AsmeB169Fittings";

export const metadata: Metadata = {
  title: "ASME B16.9 Fittings | Royal Steel India",
  description:
    "ASME B16.9 buttweld pipe fittings — elbows, tees, reducers, stub ends and return bends in stainless, carbon and alloy steel, manufactured by Royal Steel India.",
};

export default function AsmeB169Page() {
  return (
    <main>
      <PageBanner
        title="ASME B16.9 Fittings"
        photoLabel="ASME B16.9 fittings banner"
        photoSrc="/asme-b16-9/asme_b16.9_fittings.png"
      />
      <AsmeB169Fittings />
    </main>
  );
}
