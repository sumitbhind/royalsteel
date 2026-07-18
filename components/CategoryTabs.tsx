"use client";

import { useState } from "react";
import ImagePlaceholder from "./ImagePlaceholder";
import { productIcons } from "./productIcons";

const tabs = [
  {
    label: "Flanges",
    description:
      "A flange connects pipes, valves, pumps and other equipment to form a piping system, giving easy access for cleaning, inspection or modification. Every flange goes through rigorous quality control and is engineered to ASME/ANSI standards, available in Stainless Steel, Carbon Steel, Alloy Steel, Duplex, Super Duplex, Nickel, Copper Nickel, Titanium and Galvanized grades.",
    image: "/products/flange-stainless-steel.jpg",
  },
  {
    label: "Pipe Fittings",
    description:
      "Built for durability, strength and corrosion resistance — elbows (45°/90°/180°), tees, reducers, couplings, unions, caps and stub ends. Manufactured in Stainless Steel (304/316/321), Carbon Steel (ASTM A234 WPB/WPC), Alloy Steel (ASTM A182 F5/F9/F11), Duplex, Nickel Alloy, Copper Nickel, Titanium and Galvanized variants for Oil & Gas, Petrochemical, Pharma and Marine industries.",
    image: null,
  },
  {
    label: "Forged Fittings",
    description:
      "A supreme range of forged fittings, engineered to fit the criteria dictated by the industry and offered at affordable rates, backed by rigorous quality control. Available as Stainless Steel Forged Fittings, Stainless Steel Threaded Fittings, Mild Steel Forged Fittings and ASTM A105 Forged Fittings.",
    image: null,
  },
  {
    label: "Fasteners",
    description:
      "Industrial fasteners engineered and quality-checked to industry standards, covering special bolts, nuts & washers, self-tapping screws, anchor fasteners, machine screws, threaded rods and socket screws.",
    image: null,
  },
];

export default function CategoryTabs() {
  const [active, setActive] = useState(0);
  const current = tabs[active];

  return (
    <div className="relative z-10 mx-auto -mt-10 w-full max-w-6xl px-6 md:px-10">
      <div className="grid grid-cols-2 gap-3 rounded-t-xl bg-white p-3 shadow-xl sm:grid-cols-4">
        {tabs.map((tab, i) => {
          const isActive = i === active;
          return (
            <button
              key={tab.label}
              type="button"
              onClick={() => setActive(i)}
              className={`flex flex-col items-center gap-2 rounded-lg px-4 py-5 text-sm font-semibold transition-colors duration-200 ${
                isActive ? "bg-brand-red text-white" : "bg-slate-50 text-brand-navy hover:bg-slate-100"
              }`}
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                {productIcons[tab.label]}
              </svg>
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Description + photo for whichever tab is selected. The `key` forces
          a remount on tab change so the fade-in animation replays. */}
      <div
        key={current.label}
        className="animate-fade-in-up grid gap-6 rounded-b-xl bg-white px-6 pb-8 pt-2 shadow-xl md:grid-cols-3 md:px-8"
      >
        <div className="md:col-span-2">
          <h3 className="text-lg font-bold text-brand-navy">{current.label}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{current.description}</p>
        </div>
        {current.image ? (
          <img
            src={current.image}
            alt={`${current.label} product photo`}
            className="h-32 w-full rounded-lg object-cover md:h-full"
          />
        ) : (
          <ImagePlaceholder label={`${current.label} product photo`} className="h-32 w-full rounded-lg md:h-full" />
        )}
      </div>
    </div>
  );
}
