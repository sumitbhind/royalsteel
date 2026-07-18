import Link from "next/link";
import ImagePlaceholder from "./ImagePlaceholder";

type PageBannerProps = {
  title: string;
  photoLabel: string;
  /** Real banner photo path (public/). Falls back to a placeholder when omitted. */
  photoSrc?: string;
};

// Breadcrumb hero used at the top of every inner page (Contact, About, etc.)
export default function PageBanner({ title, photoLabel, photoSrc }: PageBannerProps) {
  return (
    <section className="relative flex h-64 w-full items-center overflow-hidden bg-brand-navy-dark text-white">
      {photoSrc ? (
        <img src={photoSrc} alt="" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <ImagePlaceholder label={photoLabel} className="absolute inset-0 h-full w-full" />
      )}
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 md:px-10">
        <h1 className="text-3xl font-bold md:text-4xl">{title}</h1>
        <p className="text-sm text-slate-300">
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <span className="mx-2">&rsaquo;</span>
          {title}
        </p>
      </div>
    </section>
  );
}
