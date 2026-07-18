const certificates = [
  { label: "ISO 9001:2015 Certificate", src: "/certificates/iso-9001-2015.jpg" },
  { label: "QEC UKAS 9001:2015 Certificate", src: "/certificates/qec-ukas-9001-2015.jpg" },
  { label: "Quality Assurance Plan & Inspection Test Plan", src: "/certificates/quality-assurance-plan.jpg" },
  { label: "NSIC Certificate", src: "/certificates/nsic-certificate.jpg" },
  { label: "MSME Certificate", src: "/certificates/msme-certificate.jpg" },
  { label: "EMS Certificate", src: "/certificates/ems-certificate.jpg" },
  { label: "OHSMS Certificate", src: "/certificates/ohsms-certificate.jpg" },
  { label: "Udyam Registration Certificate", src: "/certificates/udyam-registration.jpg" },
  { label: "CE Marking Certificate 2022", src: "/certificates/ce-marking-2022.jpg" },
];

export default function CertificatesGrid() {
  return (
    <section className="bg-white px-6 py-16 md:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">
          Certification
        </p>
        <h2 className="mt-2 text-3xl font-bold text-brand-navy md:text-4xl">
          Established in 1999, Royal Steel India is one of the leading manufacturers, suppliers and exporters of a comprehensive range of flanges and pipe fittings products.
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert) => (
            <a
              key={cert.label}
              href={cert.src}
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden rounded-xl border border-slate-200 shadow-sm transition-shadow hover:shadow-lg"
            >
              <img
                src={cert.src}
                alt={cert.label}
                className="h-72 w-full bg-slate-50 object-contain p-4 transition-transform duration-300 group-hover:scale-105"
              />
              <p className="border-t border-slate-200 bg-slate-50 py-3 text-center text-sm font-semibold text-brand-navy">
                {cert.label}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
