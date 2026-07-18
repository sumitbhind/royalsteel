import ImagePlaceholder from "./ImagePlaceholder";

const points = [
  "We strive to be the best in our industry.",
  "We care about our customers.",
  "We do always aim to be trustworthy and reliable.",
  "We strive to design with integrity and fairness.",
  "Designing, building and testing with high quality.",
];

export default function QualitySection() {
  return (
    <section className="bg-white px-6 py-16 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        <ImagePlaceholder
          label="Close-up: hot forged fitting / molten metal"
          className="mx-auto h-72 w-72 rounded-full md:h-96 md:w-96"
        />

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">
            Our Solutions and Services
          </p>
          <h2 className="mt-2 text-3xl font-bold text-brand-navy md:text-4xl">
            Royal Steel India always ensures quality work.
          </h2>
          <ul className="mt-6 space-y-4">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-slate-700">
                <span className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-red">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                    <path d="m5 13 4 4L19 7" />
                  </svg>
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
