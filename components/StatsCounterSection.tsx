const stats = [
  { value: "1999", label: "Year Established" },
  { value: "20+", label: "Years of Experience" },
  { value: "ISO 9001:2015", label: "Certified Company" },
  { value: "9+", label: "Industries Served" },
];

export default function StatsCounterSection() {
  return (
    <section className="bg-brand-navy px-6 py-12 text-white md:px-10">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 text-center lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="text-2xl font-bold text-white md:text-3xl">{stat.value}</p>
            <p className="mt-1 text-sm text-white/70">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
