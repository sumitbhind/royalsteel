const clients = ["Indian Oil", "ONGC", "Bharat Petroleum", "BHEL"];

export default function ClientsSection() {
  return (
    <section className="bg-slate-50 px-6 py-16 md:px-10">
      <div className="mx-auto max-w-6xl text-center">
        <p className="text-slate-500">We work with our partners to deliver quality, on time.</p>
        <h2 className="mt-1 text-2xl font-bold text-brand-red md:text-3xl">Our Clients</h2>

        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {clients.map((client) => (
            <div
              key={client}
              className="flex h-20 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 text-center text-sm font-semibold text-slate-500"
            >
              {/* Swap this text badge for the real client logo image once available */}
              {client}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
