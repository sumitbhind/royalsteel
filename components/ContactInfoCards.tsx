const cards = [
  {
    label: "Address",
    lines: ["Plot No. 246, Kolsa Bundar,", "Darukhana, Mumbai - 400 010"],
    icon: (
      <>
        <path d="M12 21s7-6.5 7-11.5A7 7 0 0 0 5 9.5C5 14.5 12 21 12 21Z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </>
    ),
  },
  {
    label: "Email",
    lines: ["sales@royalsteelindia.com"],
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
  },
  {
    label: "Phone",
    lines: ["+91-98201 35616", "022-2370 5725"],
    icon: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2Z" />
    ),
  },
];

export default function ContactInfoCards() {
  return (
    <section className="bg-white px-6 pt-16 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.label}
            className="group flex flex-col items-center gap-3 rounded-xl border border-slate-200 px-6 py-8 text-center transition-all duration-300 hover:border-brand-red hover:shadow-lg"
          >
            <svg
              width="72"
              height="72"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#d01020"
              strokeWidth="1.5"
              className="transition-transform duration-300 group-hover:scale-110"
            >
              {card.icon}
            </svg>
            <h3 className="text-lg font-bold uppercase tracking-wide text-slate-900">{card.label}</h3>
            <div className="text-base text-slate-500">
              {card.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
