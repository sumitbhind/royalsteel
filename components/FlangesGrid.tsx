const flangeTypes = [
  "Weld Neck Flange",
  "Slip On Flange",
  "Blind Flange",
  "Socket Weld Flange",
  "Threaded Flange",
  "Lap Joint Flange",
  "Orifice Flange",
  "Spectacle Blind Flange",
  "Long Weld Neck Flange",
  "Reducing Flange",
];

const flangeMaterials = [
  { label: "Stainless Steel Flanges", src: "/flanges/stainless-steel.jpg" },
  { label: "Carbon Steel Flanges", src: "/flanges/carbon-steel.jpg" },
  { label: "Alloy Steel Flanges", src: "/flanges/alloy-steel.jpg" },
  { label: "Duplex Flanges", src: "/flanges/duplex.jpg" },
  { label: "Super Duplex Flanges", src: "/flanges/super-duplex.jpg" },
  { label: "Nickel Flanges", src: "/flanges/nickel.jpg" },
  { label: "Copper Nickel Flange", src: "/flanges/copper-nickel.jpg" },
  { label: "Titanium Flanges", src: "/flanges/titanium.jpg" },
  { label: "Galvanized Flanges", src: "/flanges/galvanized.jpg" },
];

const standards = ["ASME B16.5", "ASME B16.47", "ANSI", "DIN", "EN", "JIS", "BS"];

const pressureRatings = ["Class 150", "Class 300", "Class 600", "Class 900", "Class 1500", "Class 2500"];

const applications = [
  "Oil & Gas Industry",
  "Petrochemical Plants",
  "Chemical Processing",
  "Power Plants",
  "Marine & Offshore",
  "Water Treatment Plants",
  "Food & Beverage Industry",
  "Pharmaceutical Industry",
  "Paper & Pulp Industry",
  "Construction Projects",
];

const whyChooseUs = [
  "Premium Quality Materials",
  "Precision Manufacturing",
  "International Standards Compliance",
  "Wide Product Range",
  "Competitive Pricing",
  "Timely Delivery",
  "Custom Sizes Available",
  "Experienced Technical Support",
  "Global Export Capability",
];

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-brand-red/30 bg-brand-red/5 px-4 py-2 text-sm font-medium text-brand-red">
      {children}
    </span>
  );
}

function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-red text-white">
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
          <path d="m5 13 4 4L19 7" />
        </svg>
      </span>
      <span className="text-slate-600">{children}</span>
    </li>
  );
}

export default function FlangesGrid() {
  return (
    <section className="bg-white px-6 py-16 md:px-10">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold text-brand-navy md:text-4xl">
          Industrial Flanges Manufacturer, Supplier &amp; Exporter
        </h1>

        <div className="mt-6 max-w-4xl space-y-4 text-slate-600">
          <p>
            Industrial flanges are essential components used to connect pipes, valves, pumps and
            pressure vessels in piping systems. They provide a secure, leak-proof and
            easy-to-maintain connection, making installation, inspection and maintenance much more
            convenient. Flanges are widely used in industries such as oil &amp; gas, petrochemical,
            chemical processing, power generation, water treatment, marine, pharmaceutical, food
            processing and construction.
          </p>
          <p>
            At <strong className="font-semibold text-brand-navy">Royal Steel India</strong>, we
            manufacture, supply and export premium-quality industrial flanges in a wide range of
            materials, sizes, pressure ratings and international standards. Our flanges are
            manufactured with precision engineering and undergo strict quality inspections to
            ensure superior strength, dimensional accuracy, corrosion resistance and long service
            life.
          </p>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold text-brand-navy">Available Standards</h2>
            <p className="mt-2 text-sm text-slate-500">
              Manufactured in accordance with internationally recognized standards.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {standards.map((std) => (
                <Pill key={std}>{std}</Pill>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-navy">Pressure Ratings</h2>
            <p className="mt-2 text-sm text-slate-500">Available across all standard pressure classes.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {pressureRatings.map((rating) => (
                <Pill key={rating}>{rating}</Pill>
              ))}
            </div>
          </div>
        </div>

        <h2 className="mt-14 text-xl font-bold text-brand-navy">Applications</h2>
        <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {applications.map((app) => (
            <CheckItem key={app}>{app}</CheckItem>
          ))}
        </ul>

        <div className="mt-14 rounded-xl bg-slate-50 p-8">
          <h2 className="text-xl font-bold text-brand-navy">Why Choose Royal Steel India?</h2>
          <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((reason) => (
              <CheckItem key={reason}>{reason}</CheckItem>
            ))}
          </ul>
        </div>

        <h2 className="mt-14 text-xl font-bold text-brand-navy">Flange Types</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {flangeTypes.map((type) => (
            <div
              key={type}
              className="group flex flex-col items-center gap-3 rounded-xl border border-slate-200 px-4 py-6 text-center transition-all duration-300 hover:border-brand-red hover:shadow-lg"
            >
              <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-brand-red/10 text-brand-red transition-colors group-hover:bg-brand-red group-hover:text-white">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </span>
              <span className="text-sm font-semibold text-brand-navy">{type}</span>
            </div>
          ))}
        </div>

        <h2 className="mt-14 text-xl font-bold text-brand-navy">Flange Materials</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {flangeMaterials.map((grade) => (
            <div
              key={grade.label}
              className="group overflow-hidden rounded-xl border border-slate-200 shadow-sm transition-shadow hover:shadow-lg"
            >
              <img
                src={grade.src}
                alt={grade.label}
                className="h-56 w-full bg-slate-50 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <p className="border-t border-slate-200 bg-slate-50 py-3 text-center text-sm font-semibold text-brand-navy">
                {grade.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-xl bg-brand-red px-6 py-10 text-center text-white">
          <h2 className="text-2xl font-bold">Looking for the Right Flange for Your Application?</h2>
          <p className="mx-auto mt-2 max-w-2xl text-white/85">
            Whether you require standard or customized industrial flanges, Royal Steel India is
            committed to delivering reliable, high-performance solutions that meet the highest
            quality standards.
          </p>
          <a
            href="/contact"
            className="mt-6 inline-block rounded-full bg-white px-7 py-3 text-sm font-semibold text-brand-red transition-transform hover:scale-105"
          >
            Get a Quote
          </a>
        </div>
      </div>
    </section>
  );
}
