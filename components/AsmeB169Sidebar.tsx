"use client";

import { useState } from "react";
import Link from "next/link";
import { productIcons } from "./productIcons";

const categories = [
  {
    label: "Flanges",
    icon: "Flanges",
    items: [
      "Stainless Steel Flanges",
      "Carbon Steel Flanges",
      "Alloy Steel Flanges",
      "Duplex Flanges",
      "Super Duplex Flanges",
      "Nickel Flanges",
      "Copper Nickel Flange",
      "Titanium Flanges",
      "Galvanized Flanges",
    ],
  },
  {
    label: "Pipes & Fittings",
    icon: "Pipe Fittings",
    items: [
      "Stainless Steel Pipe Fittings",
      "Carbon Steel Pipe Fittings",
      "Alloy Steel Pipe Fittings",
      "Duplex Pipe Fittings",
      "Super Duplex Pipe Fittings",
      "Nickel Alloy Pipe Fittings",
      "Copper Nickel Pipe Fittings",
      "Titanium Pipe Fittings",
      "Galvanized Pipe Fittings",
    ],
  },
  {
    label: "Forged Fittings",
    icon: "Forged Fittings",
    items: [
      "Stainless Steel Forged Fittings",
      "Stainless Steel Threaded Fittings",
      "Mild Steel Forged Fittings",
      "ASTM A105 Forged Fittings",
    ],
  },
  {
    label: "Fasteners",
    icon: "Fasteners",
    items: [
      "Special Fasteners Bolts Nut Washer",
      "Self Tapping Screws",
      "Washers",
      "Anchor Fasteners",
      "Machine Screws",
      "Fasteners Nuts",
      "Threaded Rods",
      "Socket Screws",
      "Bolts Screws",
    ],
  },
] as const;

export default function AsmeB169Sidebar() {
  const [open, setOpen] = useState(0);

  return (
    <aside className="overflow-hidden rounded-xl border border-slate-200 shadow-sm">
      <div className="bg-brand-navy px-6 py-5">
        <h3 className="text-lg font-bold text-white">Our Products</h3>
      </div>

      <div className="divide-y divide-slate-100 p-3">
        {categories.map((category, i) => {
          const isOpen = open === i;
          return (
            <div key={category.label} className={isOpen ? "rounded-lg bg-slate-50" : ""}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center gap-3 px-3 py-3.5 text-left"
              >
                <span
                  className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full transition-colors ${
                    isOpen ? "bg-brand-red text-white" : "bg-brand-red/10 text-brand-red"
                  }`}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    {productIcons[category.icon]}
                  </svg>
                </span>
                <span className="flex-1 text-sm font-semibold text-brand-navy">{category.label}</span>
                <span className="relative flex h-4 w-4 flex-shrink-0 items-center justify-center text-brand-red">
                  <span className="absolute h-0.5 w-3.5 rounded-full bg-current" />
                  <span
                    className={`absolute h-0.5 w-3.5 rounded-full bg-current transition-transform duration-200 ${
                      isOpen ? "rotate-0 opacity-0" : "rotate-90"
                    }`}
                  />
                </span>
              </button>
              {isOpen && (
                <ul className="space-y-1 px-3 pb-3">
                  {category.items.map((item) => (
                    <li key={item}>
                      <Link
                        href="#"
                        className="group flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-slate-600 transition-all duration-200 hover:translate-x-1 hover:bg-white hover:text-brand-red hover:shadow-sm"
                      >
                        <span className="text-brand-red/40 transition-colors group-hover:text-brand-red">
                          &rsaquo;
                        </span>
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
