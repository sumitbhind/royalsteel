"use client";

import Link from "next/link";
import { useState } from "react";
import ImagePlaceholder from "./ImagePlaceholder";

const slides = [
  {
    tag: "Royal Steel India",
    heading: "Trusted Manufacturer & Exporter of Pipe Fittings & Flanges",
    text: "Serving oil & gas, power, and petrochemical industries worldwide with ISO 9001:2015 certified quality.",
    photoLabel: "Hero background — factory/pipe manufacturing photo",
  },
  {
    tag: "Since 1999",
    heading: "5+ Manufacturing Facilities, Exporting to 10+ Countries",
    text: "On-time delivery and full traceability across every batch of flanges, fittings and fasteners we ship.",
    photoLabel: "Hero background — export/shipping yard photo",
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const slide = slides[active];

  function go(step: number) {
    setActive((current) => (current + step + slides.length) % slides.length);
  }

  return (
    <section className="relative flex h-[520px] w-full items-center overflow-hidden bg-brand-navy-dark text-white">
      <ImagePlaceholder label={slide.photoLabel} className="absolute inset-0 h-full w-full" />
      {/* Dark overlay so white text stays readable over any photo dropped in */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />

      {/* `key` forces a remount on slide change so the fade-in animation replays */}
      <div key={slide.heading} className="animate-fade-in-up relative z-10 mx-auto w-full max-w-6xl px-6 md:px-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-red">
          {slide.tag}
        </p>
        <h1 className="max-w-2xl text-4xl font-bold leading-tight md:text-5xl">
          {slide.heading}
        </h1>
        <p className="mt-4 max-w-xl text-slate-200">{slide.text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/about"
            className="rounded-md bg-brand-red px-6 py-2.5 text-sm font-semibold tracking-wide transition-colors hover:bg-brand-red-dark"
          >
            ABOUT US
          </Link>
          <Link
            href="#products"
            className="rounded-md border border-white/70 px-6 py-2.5 text-sm font-semibold tracking-wide transition-colors hover:border-white hover:bg-white/10"
          >
            OUR PRODUCTS
          </Link>
        </div>
      </div>

      {/* Prev/next arrows */}
      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => go(-1)}
        className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => go(1)}
        className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((s, i) => (
          <button
            key={s.heading}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setActive(i)}
            className={`h-2 rounded-full transition-all ${
              i === active ? "w-6 bg-brand-red" : "w-2 bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
