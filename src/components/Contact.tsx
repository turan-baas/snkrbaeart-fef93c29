"use client";

import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Contact() {
  useScrollReveal();

  return (
    <section id="contact" className="py-28 lg:py-36" style={{ backgroundColor: "var(--color-bg)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: Contact Info & Form */}
          <div className="reveal">
            <span
              className="text-[0.8rem] uppercase tracking-[0.2em] font-medium"
              style={{ color: "var(--color-accent)" }}
            >
              Contact
            </span>
            <h2
              className="mt-4 font-heading font-semibold"
              style={{
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                letterSpacing: "-0.02em",
                color: "var(--color-text)",
              }}
            >
              Get in Touch
            </h2>

            {/* Contact Details */}
            <div className="mt-8 space-y-5">
              {/* Phone */}
              <a
                href="tel:+17186079583"
                className="flex items-center gap-4 group"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-200"
                  style={{ backgroundColor: "var(--color-surface)" }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--color-accent)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <span
                  className="text-lg group-hover:underline"
                  style={{ color: "var(--color-text)" }}
                >
                  (718) 607-9583
                </span>
              </a>

              {/* Address */}
              <div className="flex items-center gap-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "var(--color-surface)" }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--color-accent)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <span className="text-lg" style={{ color: "var(--color-text)" }}>
                  243 W 28th St, New York, NY 10001
                </span>
              </div>

              {/* Google Maps Link */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=243+W+28th+St+New+York+NY+10001"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider transition-all duration-200 hover:opacity-80 mt-2"
                style={{ color: "var(--color-accent)" }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
                Open in Google Maps
              </a>
            </div>

            {/* Contact Form */}
            <form className="mt-10 space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-5 py-3.5 rounded-xl border text-base transition-all duration-200"
                  style={{
                    borderColor: "#e5e5e5",
                    backgroundColor: "white",
                    color: "var(--color-text)",
                  }}
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-5 py-3.5 rounded-xl border text-base transition-all duration-200"
                  style={{
                    borderColor: "#e5e5e5",
                    backgroundColor: "white",
                    color: "var(--color-text)",
                  }}
                />
              </div>
              <div>
                <textarea
                  rows={4}
                  placeholder="Your Message"
                  className="w-full px-5 py-3.5 rounded-xl border text-base transition-all duration-200 resize-none"
                  style={{
                    borderColor: "#e5e5e5",
                    backgroundColor: "white",
                    color: "var(--color-text)",
                  }}
                />
              </div>
              <button
                type="submit"
                className="text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
                style={{ backgroundColor: "var(--color-accent)" }}
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Right: Map Placeholder */}
          <div className="reveal reveal-delay-1">
            <div
              className="relative w-full h-full min-h-[400px] rounded-2xl overflow-hidden border-2"
              style={{
                backgroundColor: "#2D2D2D",
                borderColor: "var(--color-accent)",
              }}
            >
              {/* Map illustration */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                {/* Grid pattern */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
                    backgroundSize: "30px 30px",
                  }}
                />
                {/* Pin */}
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="var(--color-accent)"
                  className="relative z-10 drop-shadow-lg"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" fill="#2D2D2D" />
                </svg>
                {/* Pulse ring */}
                <div
                  className="absolute w-16 h-16 rounded-full opacity-20"
                  style={{
                    backgroundColor: "var(--color-accent)",
                    top: "calc(50% - 8px)",
                    animation: "pulse-ring 2s ease-out infinite",
                  }}
                />
              </div>

              {/* Address overlay */}
              <div
                className="absolute bottom-0 left-0 right-0 p-6"
                style={{
                  background:
                    "linear-gradient(transparent, rgba(0,0,0,0.8))",
                }}
              >
                <p className="text-white font-heading font-semibold text-lg">
                  SNKRBAEART
                </p>
                <p className="text-white/70 text-sm mt-1">
                  243 W 28th St, New York, NY 10001
                </p>
              </div>
            </div>

            <style>{`
              @keyframes pulse-ring {
                0% { transform: scale(1); opacity: 0.3; }
                100% { transform: scale(2.5); opacity: 0; }
              }
            `}</style>
          </div>
        </div>
      </div>
    </section>
  );
}
