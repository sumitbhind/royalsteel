"use client";

import { useState } from "react";

const charts = [
  { src: "/dimensions/1.jpg", label: "Dimensions of Class 150 Flanges" },
  { src: "/dimensions/2.jpg", label: "Dimensions of Class 300 Flanges" },
  { src: "/dimensions/3.jpg", label: "Dimensions of Class 400 Flanges" },
  { src: "/dimensions/4.jpg", label: "Dimensions of Class 600 Flanges" },
  { src: "/dimensions/5.jpg", label: "Dimensions of Class 900 Flanges" },
  { src: "/dimensions/6.jpg", label: "Dimensions of Class 1500 Flanges" },
  { src: "/dimensions/7.jpg", label: "Dimensions of Class 2500 Flanges" },
  { src: "/dimensions/8.jpg", label: "Bore (w.r.t) Schedules" },
  { src: "/dimensions/9.jpg", label: "Dimension of Ring-Joint Facings — ASME B16.5-2003" },
  { src: "/dimensions/10.jpg", label: "BS 4504 1993 — PN 6 & 10" },
  { src: "/dimensions/11.jpg", label: "BS 4504 1993 — PN 16, 25 & 40" },
  { src: "/dimensions/12.jpg", label: "Spectacle Blinds to API 590 — Class 150, 300 & 600" },
  { src: "/dimensions/13.jpg", label: "ASME B16.47-1996 Series A — Class 300 & 600" },
  { src: "/dimensions/14.jpg", label: "ASME B16.47-1996 Series B — Class 150 & 300" },
  { src: "/dimensions/15.jpg", label: "ASME B16.47-1996 Series B — Class 600 & 900" },
  { src: "/dimensions/16.jpg", label: "ANSI B1.36-1988 — Orifice Flanges" },
  { src: "/dimensions/17.jpg", label: "Long Welding Necks" },
  { src: "/dimensions/18.jpg", label: "BS 3293 — Classes 150, 300 & 600" },
  { src: "/dimensions/19.jpg", label: "Approx. Weights ANSI B16.5 Forged Flanges — Class 150# & 300#" },
  { src: "/dimensions/20.jpg", label: "Approx. Weights ANSI B16.5 Forged Flanges — Class 600#/900#/1500#/2500#" },
  { src: "/dimensions/21.jpg", label: "Material Specifications for Forged Components (ASTM)" },
  { src: "/dimensions/22.jpg", label: "General Tolerances" },
  { src: "/dimensions/23.jpg", label: "British Standard Pipe Flanges (BS-10) — Tables D, E, F & H" },
  { src: "/dimensions/24.jpg", label: "British Standard Pipe Flanges (BS-10) — Tables J & K" },
  { src: "/dimensions/25.jpg", label: "Carbon Steel Seamless Pipe Dimension & Weight (ANSI B36.10)" },
  { src: "/dimensions/26.jpg", label: "Mild Steel Pipes (IS 1239) & Big Diameter ERW Pipes (IS 3589)" },
  { src: "/dimensions/27.jpg", label: "Butt Welding Fittings to ANSI B16.9" },
  { src: "/dimensions/28.jpg", label: "Forged Screwed Fittings to ANSI B16.11 — 3000/6000 LBS" },
];

export default function DimensionsGrid() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = () => setActiveIndex(null);
  const showPrev = () =>
    setActiveIndex((i) => (i === null ? null : (i - 1 + charts.length) % charts.length));
  const showNext = () =>
    setActiveIndex((i) => (i === null ? null : (i + 1) % charts.length));

  return (
    <section className="bg-white px-6 py-16 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">
              Dimensions
            </p>
            <h2 className="mt-2 text-3xl font-bold text-brand-navy md:text-4xl">
              Reference Charts &amp; Dimension Tables
            </h2>
          </div>
          <a
            href="/dimensions/royal-steel-brochure.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-red px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-red-dark"
          >
            Download Brochure
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {charts.map((chart, i) => (
            <button
              key={chart.src}
              type="button"
              onClick={() => setActiveIndex(i)}
              className="group overflow-hidden rounded-xl border border-slate-200 text-left shadow-sm transition-shadow hover:shadow-lg"
            >
              <img
                src={chart.src}
                alt={chart.label}
                className="h-56 w-full bg-slate-50 object-cover object-top transition-transform duration-300 group-hover:scale-105"
              />
              <p className="border-t border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-brand-navy">
                {chart.label}
              </p>
            </button>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute right-5 top-5 text-3xl font-bold text-white hover:text-brand-red"
            aria-label="Close"
          >
            &times;
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-2xl text-white hover:bg-brand-red md:left-6"
            aria-label="Previous"
          >
            &#8249;
          </button>

          <img
            src={charts[activeIndex].src}
            alt={charts[activeIndex].label}
            className="max-h-[85vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-2xl text-white hover:bg-brand-red md:right-6"
            aria-label="Next"
          >
            &#8250;
          </button>

          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1.5 text-sm text-white">
            {charts[activeIndex].label} — {activeIndex + 1} / {charts.length}
          </p>
        </div>
      )}
    </section>
  );
}
