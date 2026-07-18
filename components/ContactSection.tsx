import ImagePlaceholder from "./ImagePlaceholder";
import ContactForm from "./ContactForm";

const hours = [
  ["Monday", "8AM - 8PM"],
  ["Tuesday", "8AM - 8PM"],
  ["Wednesday", "8AM - 8PM"],
  ["Thursday", "8AM - 8PM"],
  ["Friday", "8AM - 8PM"],
  ["Saturday", "8AM - 8PM"],
  ["Sunday", "8AM - 8PM"],
];

export default function ContactSection() {
  return (
    <section id="contact" className="bg-white px-6 py-16 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">
            Get in Touch
          </p>
          <h2 className="mt-2 text-3xl font-bold text-brand-navy md:text-4xl">
            Reach Out to Royal Steel India
          </h2>
          <p className="mt-4 text-xl font-semibold text-brand-navy">+91-98201 35616</p>
          <p className="text-sm text-slate-500">022-2370 5725 &middot; sales@royalsteelindia.com</p>

          <ImagePlaceholder
            label="Team / factory contact photo"
            className="mt-6 h-56 w-full rounded-xl"
          />

          <h3 className="mt-8 font-semibold text-brand-navy">Working Hours</h3>
          <dl className="mt-3 divide-y divide-slate-200 text-sm">
            {hours.map(([day, time]) => (
              <div key={day} className="flex justify-between py-1.5">
                <dt className="text-slate-600">{day}</dt>
                <dd className="font-medium text-slate-800">{time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
