import { productIcons } from "./productIcons";

const products = [
  {
    name: "Flanges",
    description: "Manufactured to ASME B16.5 standards for secure pipe, valve and equipment connections.",
  },
  {
    name: "Pipe Fittings",
    description: "Elbows, tees, reducers and couplings in stainless, carbon and alloy steel grades.",
  },
  {
    name: "Pipes",
    description: "Seamless and welded steel pipes built for durability and pressure resistance.",
  },
  {
    name: "Forged Fittings",
    description: "ASTM A105 and stainless steel forged fittings engineered to industry standards.",
  },
  {
    name: "Fasteners",
    description: "Bolts, nuts, washers and screws manufactured for industrial-grade reliability.",
  },
  {
    name: "Hot Dip Galvanizer",
    description: "Corrosion-resistant galvanizing for long-term protection in harsh environments.",
  },
];

export default function ProductRangeSection() {
  return (
    <section className="bg-slate-50 px-6 py-16 md:px-10">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="text-3xl font-bold text-brand-navy md:text-4xl">
          Our Product Range Includes
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-500">
          A comprehensive range of industrial products manufactured to
          benchmark quality, backed by ISO 9001:2015 certified processes.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-8 text-left sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <div
              key={product.name}
              className="group relative flex min-h-[320px] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-10 shadow-sm"
            >
              {/* Brand-red fill that slides in left-to-right on hover */}
              <div className="absolute inset-0 origin-left scale-x-0 bg-brand-red transition-transform duration-700 ease-in-out group-hover:scale-x-100" />

              <span className="pointer-events-none absolute right-4 top-2 text-7xl font-black text-slate-100 transition-colors duration-700 group-hover:text-white/20">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="relative z-10">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="text-brand-red transition-colors duration-700 group-hover:text-white"
                >
                  {productIcons[product.name]}
                </svg>
                <h3 className="mt-8 text-xl font-bold text-brand-navy transition-colors duration-700 group-hover:text-white">
                  {product.name}
                </h3>
                <p className="mt-4 text-slate-500 transition-colors duration-700 group-hover:text-white/90">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
