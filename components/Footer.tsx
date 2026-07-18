import Link from "next/link";
import NewsletterForm from "./NewsletterForm";
import ScrollToTop from "./ScrollToTop";

const companyLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Dimensions", href: "/dimensions" },
  { label: "Certification", href: "/certification" },
  { label: "Contact Us", href: "/contact" },
];

const productLinks = [
  { label: "Flanges", href: "/flanges" },
  { label: "Pipe Fittings", href: "/#products" },
  { label: "Pipes", href: "/#products" },
  { label: "Forged Fittings", href: "/#products" },
  { label: "Fasteners", href: "/#products" },
];

const bottomLinks = [
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/#products" },
  { label: "Contact Us", href: "/contact" },
];

// Social hrefs are placeholders until real profile links are available.
// Each brand keeps its own recognizable colour instead of one flat tint.
const socials = [
  { label: "Facebook", href: "#", color: "#3b5998", path: "M13 22v-9h3l1-4h-4V7c0-1.1.9-2 2-2h2V1h-2a5 5 0 0 0-5 5v3H8v4h2v9Z" },
  {
    label: "Twitter",
    href: "#",
    color: "#1da1f2",
    path: "M22 5.9c-.7.3-1.5.6-2.3.7a4 4 0 0 0 1.8-2.2 8 8 0 0 1-2.5 1 4 4 0 0 0-6.8 3.6A11.4 11.4 0 0 1 3.8 4.7a4 4 0 0 0 1.2 5.3 4 4 0 0 1-1.8-.5v.1a4 4 0 0 0 3.2 4 4 4 0 0 1-1.8.1 4 4 0 0 0 3.7 2.8A8 8 0 0 1 2 18.4a11.3 11.3 0 0 0 6.1 1.8c7.3 0 11.3-6.1 11.3-11.3v-.5A8 8 0 0 0 22 5.9Z",
  },
  {
    label: "LinkedIn",
    href: "#",
    color: "#0077b5",
    path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3ZM10 9h3.6v1.7h.05c.5-.95 1.75-1.95 3.6-1.95 3.85 0 4.75 2.5 4.75 5.9V21h-4v-5.6c0-1.35-.03-3.1-1.9-3.1-1.9 0-2.2 1.5-2.2 3v5.7h-4Z",
  },
  {
    label: "Instagram",
    href: "#",
    color: "#965251",
    path: "M12 2c2.7 0 3.1 0 4.2.06 1.1.05 1.8.22 2.4.46.7.27 1.2.6 1.7 1.1.5.5.9 1 1.1 1.7.24.6.4 1.3.46 2.4.06 1.1.06 1.5.06 4.2s0 3.1-.06 4.2c-.05 1.1-.22 1.8-.46 2.4a4.5 4.5 0 0 1-1.1 1.7 4.5 4.5 0 0 1-1.7 1.1c-.6.24-1.3.4-2.4.46-1.1.06-1.5.06-4.2.06s-3.1 0-4.2-.06c-1.1-.05-1.8-.22-2.4-.46a4.5 4.5 0 0 1-1.7-1.1 4.5 4.5 0 0 1-1.1-1.7c-.24-.6-.4-1.3-.46-2.4C2 15.1 2 14.7 2 12s0-3.1.06-4.2c.05-1.1.22-1.8.46-2.4.27-.7.6-1.2 1.1-1.7a4.5 4.5 0 0 1 1.7-1.1c.6-.24 1.3-.4 2.4-.46C8.9 2 9.3 2 12 2Zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Zm5.2-8.4a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0Z",
  },
];

function FooterLinkList({ links }: { links: { label: string; href: string }[] }) {
  return (
    <ul className="space-y-3 text-base text-white/60">
      {links.map((link) => (
        <li key={link.label}>
          <Link href={link.href} className="flex items-center gap-1.5 transition-colors hover:text-white">
            <span className="text-brand-red">&rsaquo;</span>
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-navy-dark px-6 py-14 text-white md:px-10 md:py-16">
      {/* Faint diagonal texture, purely decorative */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(255,255,255,0.03) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.03) 50%, rgba(255,255,255,0.03) 75%, transparent 75%, transparent)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Top bar: logo + quick contact */}
      <div className="relative mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 border-b border-white/10 pb-10">
        <Link href="/">
          <img src="/rs.png" alt="Royal Steel India" className="h-14 w-auto brightness-0 invert" />
        </Link>

        <div className="flex flex-wrap items-center gap-10">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-white/30 text-brand-red">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2Z" />
              </svg>
            </span>
            <div>
              <p className="text-sm text-white/60">Need Any Help</p>
              <p className="text-lg font-bold">+91-98201 35616</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-white/30 text-brand-red">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </span>
            <div>
              <p className="text-sm text-white/60">Send Email</p>
              <p className="text-lg font-bold">sales@royalsteelindia.com</p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-10 grid max-w-6xl gap-x-10 gap-y-10 md:grid-cols-12">
        <div className="rounded-xl bg-white/5 p-5 md:col-span-4">
          <p className="text-base leading-relaxed text-white/80">
            Established in 1999, Royal Steel India is one of the leading
            manufacturers, suppliers and exporters of a comprehensive range
            of flanges and pipe fittings products.
          </p>
        </div>

        <div className="md:col-span-2">
          <h4 className="relative mb-6 pb-3 text-xl font-semibold">
            Our Products
            <span className="absolute bottom-0 left-0 h-0.5 w-10 bg-brand-red" />
          </h4>
          <FooterLinkList links={productLinks} />
        </div>

        <div className="md:col-span-2">
          <h4 className="relative mb-6 pb-3 text-xl font-semibold">
            Useful Links
            <span className="absolute bottom-0 left-0 h-0.5 w-10 bg-brand-red" />
          </h4>
          <FooterLinkList links={companyLinks} />
        </div>

        <div className="rounded-xl bg-white/5 p-5 md:col-span-4">
          <h4 className="mb-3 text-lg font-bold">
            Subscribe to our newsletter &amp; event right to be updated
          </h4>
          <NewsletterForm />
          <div className="mt-4 flex gap-3">
            {socials.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                aria-label={social.label}
                style={{ backgroundColor: social.color }}
                className="flex h-10 w-10 items-center justify-center rounded-full text-white opacity-90 transition-opacity hover:opacity-100"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d={social.path} />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-sm md:text-base text-white/50 sm:flex-row">
        <p>
          Copyright &copy; {new Date().getFullYear()}{" "}
          <span className="text-brand-red">Royal Steel India</span>. All Rights Reserved.
        </p>
        <div className="flex gap-2">
          {bottomLinks.map((link, i) => (
            <span key={link.label} className="flex items-center gap-2">
              <Link href={link.href} className="hover:text-white">
                {link.label}
              </Link>
              {i < bottomLinks.length - 1 && <span>/</span>}
            </span>
          ))}
        </div>
      </div>

      <div className="fixed bottom-6 right-6 z-40">
        <ScrollToTop />
      </div>
    </footer>
  );
}
