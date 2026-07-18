import AsmeB169Sidebar from "./AsmeB169Sidebar";

const availableProducts = [
  { name: "ASME B16.9 Elbow", img: "stainless-steel-elbow-fittings.jpg" },
  { name: "ASME B16.9 Reducer", img: "stainless-steel-reducer-fittings.jpg" },
  { name: "ASME B16.9 Pipe Cap", img: "stainless-steel-end-cap-fittings.jpg" },
  { name: "ASME B16.9 Stub End", img: "stainless-steel-stub-end-fittings.jpg" },
  { name: "ASME B16.9 Tee", img: "stainless-steel-tee-fittings.jpg" },
  { name: "ASME B16.9 Lateral Tee", img: "lateral-tee-fittings.jpg" },
  { name: "Collar Pipe Fittings", img: "collar-pipe-fitting.jpg" },
  { name: "ASME B16.9 Bend", img: "bend-pipe-fitting.jpg" },
  { name: "Piggable Bends", img: "piggable-bends-fittings.jpg" },
  { name: "MSS-SP-43 Fittings", img: "mss-sp-43-fittings.jpg" },
];

const materialGrades = [
  {
    group: "Stainless Steel Fittings Material Grade",
    items: [
      { name: "Stainless Steel 304 Pipe Fittings", img: "astm-a403-304-pipe-fittings.jpg" },
      { name: "Stainless Steel 304L Pipe Fittings", img: "astm-a403-304l-pipe-fittings.jpg" },
      { name: "Stainless Steel 316 Pipe Fittings", img: "astm-a403-316-pipe-fittings.jpg" },
      { name: "Stainless Steel 316L Pipe Fittings", img: "astm-a403-316l-pipe-fittings.jpg" },
      { name: "Stainless Steel 316Ti Pipe Fittings", img: "astm-a403-316ti-pipe-fittings.jpg" },
      { name: "Stainless Steel 347H Pipe Fittings", img: "astm-a403-347h-pipe-fittings.jpg" },
      { name: "Stainless Steel 410 Pipe Fittings", img: "astm-a403-410-pipe-fittings.jpg" },
      { name: "Stainless Steel 904L Pipe Fittings", img: "astm-a403-904l-pipe-fittings.jpg" },
    ],
  },
  {
    group: "Carbon Steel Fittings Grade",
    items: [
      { name: "ASTM A234 WPB Fittings", img: "cs-astm-a234-wpb-fittings.jpg" },
      { name: "ASTM A420 WPL3 Fittings", img: "cs-astm-a420-wpl3-fittings.jpg" },
      { name: "ASTM A420 WPL6 Fittings", img: "cs-astm-a420-wpl6-fittings.jpg" },
      { name: "WPHY 42 Fittings", img: "cs-wphy-42-fittings.jpg" },
      { name: "WPHY 46 Fittings", img: "cs-wphy-46-fittings.jpg" },
      { name: "WPHY 52 Fittings", img: "cs-wphy-52-fittings.jpg" },
      { name: "WPHY 60 Fittings", img: "cs-wphy-60-fittings.jpg" },
      { name: "WPHY 65 Fittings", img: "cs-wphy-65-fittings.jpg" },
      { name: "WPHY 70 Fittings", img: "cs-wphy-70-fittings.jpg" },
    ],
  },
  {
    group: "Alloy Steel Fittings Grade",
    items: [
      { name: "ASTM A234 WP9 Fittings", img: "alloy-wp9-fittings.jpg" },
      { name: "ASTM A234 WP11 Fittings", img: "alloy-wp11-fittings.jpg" },
      { name: "ASTM A234 WP22 Fittings", img: "alloy-wp22-fittings.jpg" },
      { name: "ASTM A234 WP91 Fittings", img: "alloy-wp91-fittings.jpg" },
    ],
  },
];

const specification = [
  { label: "Specifications Chart", value: "ASME B16.9 Fittings" },
  {
    label: "Manufactured Types",
    value:
      "Elbow (45°/90°/180°, Long & Short Radius), Tee (Reducing, Equal, Unequal, Lateral, Straight, Barred, Split), Reducer (Concentric & Eccentric), End Cap (Square, Round, Rectangular), Stub End (Long & Short), Pipe Bend (45°/90°)",
  },
  { label: "Methods", value: "Buttweld, Welded, Seamless" },
  { label: "Pressure Class", value: "Class 150 and Class 300" },
  { label: "Standard", value: "ASME/ANSI B16.9, MSS-SP-43, EN 10253, DIN 2605-1, DIN 2617, EN 1092-1" },
  { label: "Available Thickness", value: "SCH 5S to SCH XXS" },
  { label: "Bending Radius", value: "R = 1D / 2D / 3D / 5D / 6D / 8D / 10D or custom" },
  { label: "Surface Treatment", value: "Sand blasting / Sand rolling" },
  { label: "Application", value: "Power, gas, petroleum, chemical, metallurgy, shipbuilding, etc." },
  {
    label: "Manufactured Size",
    value:
      "Buttweld ½\" NB to 120\" NB · Seamless ½\" to 24\" · Welded ½\" to 120\" · Two-joint / two-halve fittings 6\" to 48\"",
  },
  {
    label: "Our Service",
    value:
      "NACE MR 01 75, sour service, impact test as per UG 84, macro structure analysis, HIC test, SSCC test, cryogenic & hydrogen services, helium leak test, DP test, MP test, PWHT, ultrasonic test, hydro test",
  },
  { label: "Coating", value: "Anti-rust paint, zinc plated, oil black paint, yellow transparent, cold & hot dip galvanized" },
  { label: "Supporting Material", value: "Gasket, ring joint, flange bolts" },
  {
    label: "Test Certificates",
    value: "EN 10204/3.1B, raw materials certificate, 100% radiography test report, third-party inspection report",
  },
  { label: "Production Technique", value: "Forged / heat treated and machined" },
];

const a106Bend = [
  "Type: Bend 30 Degree / 5D Bend",
  "Material: A106 GR.B",
  "Size: 16 Inch (DN 450)",
  "Wall Thickness (WT): SCH XS",
  "Bending Radius: 3D / 4D / 5D / 6D / 7D / 8D / 9D / 10D",
  "Bending Angle (θ): 15°, 30°, 45°, 60°, 90°, 135°, 180°",
  "Outer Diameter: D ≤ 1800 mm",
  "Wall Thickness: T ≤ 120 mm",
];

const dimensionCharts = [
  { title: "ASME B16.9 Return Bend Dimensions", img: "asme-b16-9-return-bend-dimensions.jpg" },
  { title: "ANSI B16.9 5D Bend Dimensions", img: "ansi-b16-9-5d-bend-dimensions.jpg" },
  { title: "ASME B16.9 3D Bend Dimensions", img: "asme-b16-9-3d-bend-dimensions.jpg" },
  { title: "ASME B16.9 Fittings Dimensions", img: "asme-b16-9-fittings-dimensions.jpg" },
];

const moreCharts = [
  "ASME B16.9 Pipe Fittings Weight",
  "Steel Pipe Fittings Size Chart",
  "ASME B16.9 Thickness",
  "SCH 40 Steel Fittings Dimensions",
  "SCH 80 Pipe Fittings Dimensions",
  "ASME B16.9 Pressure Rating",
];

const applications = [
  { title: "Terminate Pipe Runs", items: ["Adapters", "Unions", "Couplings", "Plugs", "Caps"] },
  { title: "Direction Change", items: ["Elbows", "Tee", "Cross"] },
  { title: "Connect Two or More Pipes", items: ["Tee", "Side-Inlet Elbow", "Wye"] },
  { title: "Size Change", items: ["Pipe Coupling", "Pipe Reducer", "Buttweld Reducing Tee", "Bushings"] },
  { title: "Flow Control", items: ["Valves"] },
  { title: "Connection Types", items: ["Threaded", "Instrumentation", "Hydraulic", "Socket Weld", "Forged"] },
];

const standards = ["ASME B16.9", "ASME B16.28", "DIN 2353", "DIN 2605-1", "P235GH", "EN 10253", "DIN 2617"];

const tolerances = [
  { size: '1/2 to 2 1/2"', od: "1", id: "0.8", wt: "Not less than", center: "2", cc: "7", bf: "7", align: "1" },
  { size: '3 to 3 1/2"', od: "1", id: "1.6", wt: "87.50% of", center: "2", cc: "7", bf: "7", align: "1" },
  { size: '4"', od: "+2 -1", id: "1.6", wt: "nominal", center: "2", cc: "7", bf: "7", align: "1" },
  { size: '5 to 6"', od: "+3 -1", id: "1.6", wt: "thickness", center: "2", cc: "7", bf: "7", align: "1" },
  { size: '8"', od: "2", id: "1.6", wt: "", center: "2", cc: "7", bf: "7", align: "1" },
  { size: '10"', od: "+4 -3", id: "3.2", wt: "", center: "2", cc: "7", bf: "7", align: "2" },
  { size: '12 to 18"', od: "+4 -3", id: "3.2", wt: "3", center: "10", cc: "7", bf: "2", align: "—" },
  { size: '20 to 24"', od: "+6 -5", id: "4.8", wt: "3", center: "10", cc: "7", bf: "2", align: "—" },
  { size: '26 to 30"', od: "+7 -5", id: "4.8", wt: "3", center: "—", cc: "—", bf: "—", align: "—" },
  { size: '32 to 48"', od: "+7 -5", id: "4.8", wt: "5", center: "—", cc: "—", bf: "—", align: "—" },
];

function SectionHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-lg font-bold text-brand-navy">{children}</h3>;
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-brand-red/30 bg-brand-red/5 px-3.5 py-1.5 text-xs font-medium text-brand-red">
      {children}
    </span>
  );
}

function ImageCard({ name, img }: { name: string; img: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm transition-shadow hover:shadow-md">
      <img src={`/asme-b16-9/${img}`} alt={name} className="h-40 w-full bg-slate-50 object-cover" />
      <p className="border-t border-slate-200 px-4 py-3 text-center text-sm font-semibold text-brand-navy">
        {name}
      </p>
    </div>
  );
}

export default function AsmeB169Fittings() {
  return (
    <section className="bg-white px-6 py-16 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <div className="lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto">
            <AsmeB169Sidebar />
          </div>
        </div>

        <div className="lg:col-span-2">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-red">ASME B16.9 Fittings</p>
          <h2 className="mt-2 text-2xl font-bold text-brand-navy md:text-3xl">
            Find Complete Information About ASME B16.9 3D/5D Elbow and Return Bend Including
            Dimensions, Price and Standard Sizes
          </h2>

          <div className="mt-10">
            <SectionHeading>Available Products of ASME B16.9 Fittings</SectionHeading>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {availableProducts.map((product) => (
                <ImageCard key={product.name} name={product.name} img={product.img} />
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-slate-50 p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-semibold text-brand-navy">
                <a href="tel:+919820135616" className="hover:text-brand-red">
                  Call us now +91-98201 35616
                </a>
              </p>
              <p className="mt-1 text-sm text-slate-500">
                <a href="mailto:sales@royalsteelindia.com" className="hover:text-brand-red">
                  Email us at sales@royalsteelindia.com for a quick response
                </a>
              </p>
            </div>
            <a
              href="/contact"
              className="flex-shrink-0 rounded-full bg-brand-red px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-red-dark"
            >
              Send Us Your Requirement
            </a>
          </div>

          <div className="mt-12">
            <SectionHeading>ASME B16.9 Material</SectionHeading>
            <div className="mt-6 space-y-10">
              {materialGrades.map((group) => (
                <div key={group.group}>
                  <h4 className="font-semibold text-brand-navy">{group.group}</h4>
                  <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {group.items.map((item) => (
                      <ImageCard key={item.name} name={item.name} img={item.img} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12">
            <SectionHeading>ASME B16.9 Specification</SectionHeading>
            <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-slate-100">
                  {specification.map((row) => (
                    <tr key={row.label}>
                      <th className="w-48 bg-slate-50 px-5 py-3.5 align-top font-semibold text-brand-navy">
                        {row.label}
                      </th>
                      <td className="px-5 py-3.5 align-top text-slate-600">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {dimensionCharts.map((chart) => (
            <div key={chart.title} className="mt-12">
              <SectionHeading>{chart.title}</SectionHeading>
              <img
                src={`/asme-b16-9/${chart.img}`}
                alt={chart.title}
                className="mt-4 w-full rounded-xl border border-slate-200"
              />
            </div>
          ))}

          <div className="mt-12">
            <SectionHeading>ASME B16.9 A106 Bends Specifications</SectionHeading>
            <ul className="mt-4 space-y-1.5 text-sm text-slate-600">
              {a106Bend.map((line) => (
                <li key={line} className="flex items-center gap-2">
                  <span className="text-brand-red">&rsaquo;</span>
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 rounded-xl bg-slate-50 p-6">
            <SectionHeading>Full Numeric Dimension &amp; Weight Charts</SectionHeading>
            <p className="mt-2 text-sm text-slate-600">
              {moreCharts.join(" · ")} — the complete numeric tables for these are published as
              scanned reference charts on our Dimensions page, to avoid transcription errors on
              hundreds of rows of figures.
            </p>
            <a
              href="/dimensions"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-red hover:text-brand-red-dark"
            >
              View Dimension Charts
              <span aria-hidden>&rarr;</span>
            </a>
          </div>

          <div className="mt-12">
            <SectionHeading>ANSI B16.9 Fittings Advantages</SectionHeading>
            <div className="mt-6 grid gap-8 sm:grid-cols-2">
              {applications.map((group) => (
                <div key={group.title}>
                  <h4 className="text-sm font-semibold text-slate-500">{group.title}</h4>
                  <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="text-brand-red">&rsaquo;</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12">
            <SectionHeading>ASME B16.9 Standard</SectionHeading>
            <div className="mt-4 flex flex-wrap gap-2">
              {standards.map((std) => (
                <Pill key={std}>{std}</Pill>
              ))}
            </div>
            <img
              src="/asme-b16-9/asme-b16-9-standard-pdf.jpg"
              alt="ASME B16.9 Standard"
              className="mt-6 w-full max-w-sm rounded-xl border border-slate-200"
            />
          </div>

          <div className="mt-12">
            <SectionHeading>ASME B16.9 Tolerances</SectionHeading>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full min-w-[720px] text-center text-xs">
                <thead className="bg-slate-50 text-brand-navy">
                  <tr>
                    <th className="px-3 py-3">Normal Size Of Steel Pipe</th>
                    <th className="px-3 py-3">O.D. at Bevel</th>
                    <th className="px-3 py-3">I.D. at End</th>
                    <th className="px-3 py-3">WT (Wall Thickness)</th>
                    <th className="px-3 py-3">Center-End Dia. A-B-C-M</th>
                    <th className="px-3 py-3">Center-Center Dia. (O)</th>
                    <th className="px-3 py-3">Back-Face Dia. (K)</th>
                    <th className="px-3 py-3">Alignment of Ends (U)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  {tolerances.map((row) => (
                    <tr key={row.size}>
                      <td className="px-3 py-2.5 font-semibold text-brand-navy">{row.size}</td>
                      <td className="px-3 py-2.5">{row.od}</td>
                      <td className="px-3 py-2.5">{row.id}</td>
                      <td className="px-3 py-2.5">{row.wt}</td>
                      <td className="px-3 py-2.5">{row.center}</td>
                      <td className="px-3 py-2.5">{row.cc}</td>
                      <td className="px-3 py-2.5">{row.bf}</td>
                      <td className="px-3 py-2.5">{row.align}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-12 rounded-xl bg-brand-red px-6 py-8 text-center text-white">
            <h3 className="text-xl font-bold">Need a Quote on ASME B16.9 Fittings?</h3>
            <p className="mt-1 text-white/85">
              Call, email or send your requirement and our team will get back with pricing.
            </p>
            <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="tel:+919820135616"
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-red transition-transform hover:scale-105"
              >
                Call +91-98201 35616
              </a>
              <a
                href="/contact"
                className="rounded-full border border-white px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-brand-red"
              >
                Send Requirement
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
