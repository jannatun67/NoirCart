import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-subtle mt-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* ── Brand ── */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <span className="text-display-sm font-semibold tracking-[0.15em] uppercase">
                Tonda
              </span>
            </Link>
            <p className="mt-4 text-body-md text-muted max-w-md leading-relaxed">
              Curated essentials for the modern wardrobe. Minimal design, maximum impact. Every piece is considered, intentional, and built to last.
            </p>
          </div>

          {/* ── Navigation ── */}
          <div>
            <h4 className="text-label text-muted mb-6">Navigate</h4>
            <ul className="space-y-3">
              {["Shop", "Outerwear", "Essentials", "Accessories"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/shop?category=${item.toLowerCase()}`}
                    className="text-body-md text-white/50 hover:text-accent line-hover transition-colors duration-500"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Info ── */}
          <div>
            <h4 className="text-label text-muted mb-6">Info</h4>
            <ul className="space-y-3">
              {["About", "Shipping", "Returns", "Contact"].map((item) => (
                <li key={item}>
                  <span className="text-body-md text-white/50 hover:text-accent line-hover transition-colors duration-500 cursor-pointer">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Bottom ── */}
        <div className="mt-16 pt-8 border-t border-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-body-sm text-faint">
            &copy; {new Date().getFullYear()} Tonda. All rights reserved.
          </p>
          <p className="text-body-sm text-faint">
            Designed with restraint.
          </p>
        </div>
      </div>
    </footer>
  );
}