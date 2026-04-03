export default function Footer() {
  return (
    <footer style={{ backgroundColor: "var(--color-primary)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <span className="font-heading text-2xl font-bold text-white">
              SNKRBA<span style={{ color: "var(--color-accent)" }}>E</span>ART
            </span>
            <p className="mt-4 text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
              Bespoke nail artistry in the heart of Chelsea, New York City.
            </p>
          </div>

          {/* Nav Links */}
          <div>
            <h4
              className="text-xs uppercase tracking-[0.2em] font-medium mb-6"
              style={{ color: "rgba(255,255,255,0.4)" }}
            >
              Navigation
            </h4>
            <nav className="flex flex-col gap-3">
              {[
                { label: "Home", href: "#hero" },
                { label: "About", href: "#about" },
                { label: "Services", href: "#services" },
                { label: "Reviews", href: "#reviews" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm transition-colors duration-200 hover:text-white"
                  style={{ color: "rgba(255,255,255,0.5)" }}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-xs uppercase tracking-[0.2em] font-medium mb-6"
              style={{ color: "rgba(255,255,255,0.4)" }}
            >
              Contact
            </h4>
            <div className="space-y-3">
              <a
                href="tel:+17186079583"
                className="block text-sm transition-colors duration-200 hover:text-white"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                (718) 607-9583
              </a>
              <p
                className="text-sm"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                243 W 28th St
                <br />
                New York, NY 10001
              </p>
            </div>
          </div>
        </div>

        {/* Divider + Copyright */}
        <div
          className="mt-12 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderColor: "rgba(255,255,255,0.1)" }}
        >
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
            &copy; 2026 SNKRBAEART. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
            New York City
          </p>
        </div>
      </div>
    </footer>
  );
}
