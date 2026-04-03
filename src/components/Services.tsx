"use client";

import { useScrollReveal } from "../hooks/useScrollReveal";

const services = [
  {
    title: "Signature Nail Art",
    description:
      "Hand-painted, one-of-a-kind designs inspired by sneaker culture, street art, and haute couture. Each set is a miniature masterpiece tailored to your style.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Paint brush / nail art brush */}
        <path d="M18.37 2.63a1 1 0 0 1 1.41 0l1.59 1.59a1 1 0 0 1 0 1.41l-9.2 9.2a2 2 0 0 1-1.41.59H8.17l-.59.58a2 2 0 0 1-2.83 0l-.76-.76a2 2 0 0 1 0-2.83l.59-.59V9.63a2 2 0 0 1 .59-1.41l9.2-9.2z" />
        <path d="M5 16l-1 4 4-1" />
        <path d="M14 6l4 4" />
      </svg>
    ),
  },
  {
    title: "Luxury Gel Manicure",
    description:
      "A premium gel experience with meticulous cuticle care, shaping, and flawless application. Long-lasting color and mirror-like shine that lasts for weeks.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Nail polish bottle */}
        <rect x="8" y="1" width="8" height="4" rx="1" />
        <line x1="12" y1="5" x2="12" y2="7" />
        <path d="M7 7h10a2 2 0 0 1 2 2v10a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9a2 2 0 0 1 2-2z" />
        <path d="M7 12h10" />
      </svg>
    ),
  },
  {
    title: "3D & Chrome Extensions",
    description:
      "Sculpted acrylic extensions, chrome finishes, and dimensional embellishments. From subtle elegance to bold statement nails — we push boundaries.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Diamond / gem – representing 3D chrome extensions */}
        <path d="M6 3h12l4 6-10 13L2 9l4-6z" />
        <path d="M2 9h20" />
        <path d="M12 22L8 9l4-6 4 6-4 13z" />
      </svg>
    ),
  },
];

export default function Services() {
  useScrollReveal();

  return (
    <section
      id="services"
      className="py-28 lg:py-36"
      style={{ backgroundColor: "var(--color-surface)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center reveal">
          <span
            className="text-[0.8rem] uppercase tracking-[0.2em] font-medium"
            style={{ color: "var(--color-accent)" }}
          >
            Our Services
          </span>
          <h2
            className="mt-4 font-heading font-semibold"
            style={{
              fontSize: "clamp(2rem, 4vw, 2.75rem)",
              letterSpacing: "-0.02em",
              color: "var(--color-text)",
            }}
          >
            What We Offer
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`reveal reveal-delay-${i + 1} group bg-white rounded-2xl p-8 lg:p-10 border transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl cursor-default`}
              style={{ borderColor: "#e5e5e5" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "var(--color-accent)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "#e5e5e5";
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{
                  backgroundColor: "var(--color-surface)",
                  color: "var(--color-accent)",
                }}
              >
                {service.icon}
              </div>
              <h3
                className="mt-6 text-lg font-semibold"
                style={{ color: "var(--color-text)" }}
              >
                {service.title}
              </h3>
              <p
                className="mt-3 leading-relaxed"
                style={{
                  color: "var(--color-text-muted)",
                  fontSize: "1.05rem",
                  lineHeight: 1.8,
                }}
              >
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center reveal">
          <p
            className="text-lg"
            style={{ color: "var(--color-text-muted)" }}
          >
            Ready to transform your nails?
          </p>
          <a
            href="#contact"
            className="inline-block mt-6 text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:brightness-110"
            style={{ backgroundColor: "var(--color-accent)" }}
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
