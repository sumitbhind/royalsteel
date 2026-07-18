import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import CertificatesGrid from "@/components/CertificatesGrid";

export const metadata: Metadata = {
  title: "Certification | Royal Steel India",
  description:
    "ISO 9001:2015, QEC UKAS, NSIC, MSME, EMS, OHSMS, Udyam Registration and CE Marking certificates held by Royal Steel India.",
};

export default function CertificationPage() {
  return (
    <main>
      <PageBanner title="Certification" photoLabel="Certification page banner — factory photo" />
      <CertificatesGrid />
    </main>
  );
}
