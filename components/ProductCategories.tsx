import { productIcons } from "./productIcons";

const products = Object.keys(productIcons);

export default function ProductCategories() {
  return (
    <section id="products" className="bg-slate-50 px-6 py-16 md:px-10">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="text-3xl font-bold text-brand-navy md:text-4xl">Our Products</h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-500">
          A comprehensive range of flanges, fittings and fasteners manufactured
          to ASME/ANSI standards.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((name) => (
            <div
              key={name}
              className="rounded-lg bg-white p-6 text-left shadow-sm transition-shadow hover:shadow-md"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-red text-white">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  {productIcons[name]}
                </svg>
              </span>
              <h3 className="mt-4 font-semibold text-brand-navy">{name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
