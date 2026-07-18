import Link from "next/link";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Products",
    href: "/#products",
    submenu: [
      { label: "Flanges", href: "/flanges" },
      { label: "Pipe Fittings", href: "/#products" },
      { label: "Pipes", href: "/#products" },
      { label: "Forged Fittings", href: "/#products" },
      { label: "Fasteners", href: "/#products" },
      { label: "Hot Dip Galvanizer", href: "/#products" },
    ],
  },
  { label: "Dimensions", href: "/dimensions" },
  {
    label: "ASME Standards",
    href: "/asme-standards/b16-9-fittings",
    submenu: [
      { label: "ASME B16.9 Fittings", href: "/asme-standards/b16-9-fittings" },
      { label: "ASME B16.5 Flange", href: "#" },
      { label: "ASME B16.11 Fittings", href: "#" },
      { label: "Carbon Steel Weldolet", href: "#" },
    ],
  },
  { label: "Certification", href: "/certification" },
  { label: "Contact Us", href: "/contact" },
];

export default function Header() {
  return (
    <header className="relative z-50 flex h-[90px] w-full items-center bg-[#d01020]">
      {/* Slanted White Background for Logo */}
      <div
        className="absolute top-0 left-0 h-full w-[28%] bg-white z-0"
        style={{ clipPath: "polygon(0 0, 85% 0, 100% 100%, 0 100%)" }}
      ></div>

      {/* 1. Left Side: Logo Container */}
      <div className="z-10 pl-4 md:pl-8 w-[25%]">
        <Link href="/">
          <img
            src="/rs.png"
            alt="Royal Steel India Logo"
            className="h-16 w-auto object-contain brightness-0"
          />
        </Link>
      </div>

      {/* 2. Right Side: Navigation Links and Search Icon */}
      <div className="z-10 flex h-full w-[80%] items-center justify-end space-x-1 pr-4 text-[16px] font-medium text-white md:pr-10">
        {navItems.map((item) => (
          <div key={item.label} className="group relative flex h-full items-center">
            <Link
              href={item.href}
              className="flex items-center space-x-1 rounded-full border border-transparent px-3 py-2 transition-all duration-300 hover:border-white"
            >
              <span>{item.label}</span>
              {item.submenu && (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-200 group-hover:rotate-180"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              )}
            </Link>

            {item.submenu && (
              <div
                className="invisible absolute left-0 top-full w-56 -translate-y-1 rounded-lg bg-white py-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
              >
                {item.submenu.map((sub) => (
                  <Link
                    key={sub.label}
                    href={sub.href}
                    className="block px-4 py-2 text-sm font-medium text-brand-navy transition-colors hover:bg-slate-50 hover:text-brand-red"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </header>
  );
}
