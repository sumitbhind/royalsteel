import ContactForm from "./ContactForm";

const MAP_QUERY = encodeURIComponent("Darukhana, Mumbai, Maharashtra 400010");

export default function ContactFormMapSection() {
  return (
    <section className="bg-slate-50 px-6 py-16 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
        <ContactForm heading="Send Message Us" showSubject />

        <iframe
          title="Royal Steel India location"
          src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`}
          className="h-80 w-full rounded-xl border border-slate-200 lg:h-full"
          loading="lazy"
        />
      </div>
    </section>
  );
}
