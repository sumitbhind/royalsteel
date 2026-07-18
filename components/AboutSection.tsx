import ImagePlaceholder from "./ImagePlaceholder";

const highlights = [
  "Integrity",
  "Ownership & Sense of Belonging",
  "Responsibility & Ethical Business",
  "Customer Satisfaction",
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-white px-6 pb-16 pt-20 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-brand-red">Our Story</p>
          <h2 className="mt-3 text-3xl font-bold text-brand-navy md:text-4xl">
            We are Royal Steel <span className="italic text-brand-red">[&quot;India&quot;]</span>
          </h2>
          <p className="mt-4 text-slate-600">
            Established in 1999, Royal Steel India manufactures products
            using exceptional raw materials such as plates, forgings, and
            rounds. We are one of the leading manufacturers, suppliers and
            exporters of a comprehensive range of flanges and pipe fittings,
            serving industries like Oil &amp; Gas, Marine, Pharmaceuticals,
            Sugar, Food &amp; Beverages, Cement, Steel, Fertilizers and
            Petrochemicals.
          </p>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-red">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                    <path d="m5 13 4 4L19 7" />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href="/about"
            className="mt-8 inline-block rounded-md bg-brand-red px-6 py-2.5 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-brand-red-dark"
          >
            READ MORE
          </a>
        </div>

        <ImagePlaceholder
          label="Factory / machining shop photo"
          className="h-72 w-full rounded-xl md:h-96"
        />
      </div>
    </section>
  );
}
