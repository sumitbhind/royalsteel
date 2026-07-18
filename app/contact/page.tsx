import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import ContactInfoCards from "@/components/ContactInfoCards";
import ContactFormMapSection from "@/components/ContactFormMapSection";

export const metadata: Metadata = {
  title: "Contact Us | Royal Steel India",
  description:
    "Get in touch with Royal Steel India — manufacturer and exporter of flanges, pipe fittings, pipes, forged fittings and fasteners.",
};

export default function ContactPage() {
  return (
    <main>
      <PageBanner title="Contact Us" photoLabel="Contact page banner — factory photo" />
      <ContactInfoCards />
      <ContactFormMapSection />
    </main>
  );
}
