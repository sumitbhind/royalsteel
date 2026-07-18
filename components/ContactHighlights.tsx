const items = [
  {
    label: "Company Address",
    lines: ["Plot No. 246, Kolsa Bundar,", "Darukhana, Mumbai - 400 010"],
    icon: (
      <>
        <path d="M12 21s7-6.5 7-11.5A7 7 0 0 0 5 9.5C5 14.5 12 21 12 21Z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </>
    ),
  },
  {
    label: "E-mail",
    lines: ["sales@royalsteelindia.com"],
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
  },
  {
    label: "Phone Numbers",
    lines: ["Mobile: +91-98201 35616", "Office: 022-2370 5725"],
    icon: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2Z" />
    ),
  },
  {
    label: "Office Hours",
    lines: ["Monday - Sunday", "8AM - 8PM"],
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </>
    ),
  },
];

export default function ContactHighlights() {
  return (
    <section className="bg-brand-red px-6 py-14 md:px-10">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.label}
            className="group relative overflow-hidden rounded-lg bg-white p-6"
          >
            <h3 className="text-xl font-bold text-slate-900">{item.label}</h3>
            <div className="relative z-10 mt-3 space-y-1 text-base text-slate-400">
              {item.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <svg
              width="90"
              height="90"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="pointer-events-none absolute -bottom-3 -right-3 text-slate-300 transition-transform duration-300 group-hover:scale-150 group-hover:rotate-12"
            >
              {item.icon}
            </svg>
          </div>
        ))}
      </div>
    </section>
  );
}
