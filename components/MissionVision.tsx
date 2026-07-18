import ImagePlaceholder from "./ImagePlaceholder";

export default function MissionVision() {
  return (
    <section className="bg-slate-50 px-6 py-16 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-bold text-brand-navy">Our Mission</h3>
            <p className="mt-2 text-slate-600">
              Our mission is to help our clients and develop new clients and
              will continue to do so. We also involve to provide quality
              products at reasonable cost, schedule and maintain good
              relationship with the best people.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-brand-navy">Our Vision</h3>
            <p className="mt-2 text-slate-600">
              Our vision is to provide the quality products to domestic and
              international markets creating growth through trustful
              relationship, to be known more for our quality of products and
              excellent service.
            </p>
          </div>
        </div>

        <ImagePlaceholder
          label="Mission/vision graphic (target, quality icon, etc.)"
          className="h-64 w-full rounded-xl md:h-80"
        />
      </div>
    </section>
  );
}
