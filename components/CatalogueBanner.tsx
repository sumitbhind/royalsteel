export default function CatalogueBanner() {
  return (
    <section className="bg-brand-red px-6 py-8 text-white md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-xl font-bold md:text-2xl">
            Wide range of products — get our full dimensions catalogue.
          </h3>
        </div>
        <a
          href="/catalogue.pdf"
          className="w-fit rounded-full border border-white/80 px-6 py-2.5 text-sm font-semibold tracking-wide transition-colors hover:bg-white hover:text-brand-red"
        >
          DOWNLOAD CATALOGUE
        </a>
      </div>
    </section>
  );
}
