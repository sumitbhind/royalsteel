const industries = [
  "Oil & Gas",
  "Marine Equipment",
  "Pharmaceuticals",
  "Sugar",
  "Food & Beverages",
  "Cement",
  "Steel",
  "Fertilizer Plants",
  "Petrochemical Plants",
];

export default function AboutStorySection() {
  return (
    <section className="bg-white px-6 py-16 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-brand-red">Our Story</p>
            <h2 className="mt-3 text-3xl font-bold text-brand-navy md:text-4xl">
              Committed to Quality Since <span className="italic text-brand-red">1999</span>
            </h2>
            <p className="mt-4 text-slate-600">
              Established in 1999, Royal Steel India is one of the leading
              manufacturers, suppliers and exporters of a comprehensive range
              of flanges and pipe fittings products.
            </p>
            <p className="mt-4 text-slate-600">
              Equipped with integrated manufacturing facilities and a trust
              of delivering premium quality since 20 years, and also holding
              ISO 9001:2015 certification, Royal Steel India has emerged to
              be one of the leading manufacturers of flanges and pipe
              fittings products globally.
            </p>
          </div>

          <img
            src="/products/flanges-and-pipes.jpg"
            alt="Royal Steel India flanges and pipes"
            className="h-72 w-full rounded-xl object-cover md:h-96"
          />
        </div>

        <div className="mt-10 space-y-4 text-slate-600">
          <p>
            Royal Steel India&apos;s tradition, sound business principles and
            ethical practices have propelled it to the forefront in this
            industry. Evolving ourselves with time, we have secured a
            special place for ourselves within the industry as well as
            among our clients in the domestic as well as international
            markets.
          </p>
          <p>
            In line with its commitment for world class quality products,
            Royal Steel India operates facilities replete with advanced
            technologies; our products are well known for durability,
            dimensional accuracy, corrosion resistance and capacity to
            withstand temperature variations.
          </p>
          <p>
            We at Royal Steel India manufacture products using exceptional
            quality raw materials such as plates, forgings and rounds, and
            our assortment of industrial products is offered in varied
            sizes, shapes and surface finish. This initiative has helped us
            in benchmarking our products with the competition, thereby
            continuously improving our products &amp; solutions. We promote
            commercial arrangements that are aligned to our customers&apos;
            needs, allowing us to deliver more value to the customer while
            increasing the returns from our most precious asset — our
            people.
          </p>
          <p className="font-semibold text-brand-navy">
            The application of our products are in varied industries namely{" "}
            {industries.join(", ")} and so on.
          </p>
          <p>
            This experience, coupled with the knowledge gained, helps us
            satisfy the most evolving quality requirements of our clients.
            Its success has been made possible by the loyalty demonstrated
            by clients worldwide, so retaining close relationships with them
            and emphasizing a strong customer focus remains of critical
            importance to the company even today and will be in future
            also.
          </p>
          <p>
            Similarly, our lean management structure has streamlined and
            simplified the operation and co-ordination of a business of this
            scale — which also facilitates rapid decision-making. Our
            company&apos;s strong global presence is combined with an
            extremely large product portfolio that encompasses a broad
            range of industrial applications.
          </p>
          <p>
            We develop trust in our reliability and integrity — which we are
            reinforcing, for instance, by developing a global compliance
            network. Our management style has been the key to our success
            as we delegate responsibility to the specific needs of every
            customer, and we have made every customer a member of our
            family. Our company would love to invite you to learn more
            about our products &amp; services and the way we thrive.
          </p>
        </div>
      </div>
    </section>
  );
}
