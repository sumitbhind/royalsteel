const values = [
  "Business Excellence",
  "Sustainable Development",
  "Integrity, Ownership & Sense of Belonging",
  "Responsibility",
  "Ethical Business Practices",
  "Complete Customer Satisfaction",
  "Latest Technology",
  "Customization",
];

export default function CoreValuesSection() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2">
      <img
        src="/products/flange-stainless-steel.jpg"
        alt="Royal Steel India stainless steel flange"
        className="h-72 w-full object-cover lg:h-full"
      />

      <div className="bg-brand-red px-6 py-12 text-white md:px-10 lg:py-16">
        <h2 className="text-2xl font-bold md:text-3xl">Why Should You Work With Us?</h2>
        <p className="mt-2 max-w-md text-white/85">
          Eight principles that guide every product we manufacture and every
          relationship we build.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {values.map((value) => (
            <div
              key={value}
              className="flex min-h-[76px] items-center gap-3 rounded-lg bg-black/10 px-4 py-3 transition-colors duration-300 hover:bg-black/15"
            >
              <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-white/20">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                  <path d="m5 13 4 4L19 7" />
                </svg>
              </span>
              <span className="text-sm font-semibold leading-snug">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
