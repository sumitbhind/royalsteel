import ImagePlaceholder from "./ImagePlaceholder";

const industries = [
  "Oil & Gas",
  "Marine",
  "Pharmaceutical",
  "Cement",
  "Sugar",
  "Steel",
  "Food & Beverages",
  "Chemical",
];

export default function IndustriesGrid() {
  return (
    <section className="bg-brand-navy-dark px-6 py-16 md:px-10">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="text-3xl font-bold text-white md:text-4xl">Industries We Cater To</h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-300">
          Our flanges, fittings and pipes are trusted across critical
          industries worldwide.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3">
          {industries.map((industry) => (
            <div key={industry} className="relative overflow-hidden rounded-lg pb-4">
              <ImagePlaceholder label={`${industry} photo`} className="h-32 w-full sm:h-40" />
              <span className="absolute bottom-0 left-3 rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-brand-navy shadow-md">
                {industry}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
