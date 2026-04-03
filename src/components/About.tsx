"use client";

import { useScrollReveal } from "../hooks/useScrollReveal";

export default function About() {
  useScrollReveal();

  return (
    <section id="about" className="py-28 lg:py-36" style={{ backgroundColor: "var(--color-bg)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-center">
          {/* Text Column */}
          <div className="lg:col-span-3 reveal">
            <span
              className="text-[0.8rem] uppercase tracking-[0.2em] font-medium"
              style={{ color: "var(--color-accent)" }}
            >
              About Us
            </span>
            <h2
              className="mt-4 font-heading font-semibold"
              style={{
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                letterSpacing: "-0.02em",
                color: "var(--color-text)",
              }}
            >
              Artistry at Your Fingertips
            </h2>
            <div
              className="mt-8 space-y-6 text-lg leading-relaxed"
              style={{ color: "var(--color-text-muted)", lineHeight: 1.8 }}
            >
              <p>
                Tucked away on West 28th Street in the heart of Chelsea, SNKRBAEART
                was born from a simple belief — your nails are a canvas, and every
                canvas deserves an artist. What started as a passion project in a small
                Manhattan studio has grown into one of the city&apos;s most sought-after
                destinations for bespoke nail art.
              </p>
              <p>
                With over a decade of experience blending fine art techniques with
                modern nail design, our team transforms ordinary manicures into
                wearable masterpieces. We draw inspiration from sneaker culture,
                street art, and high fashion to create looks that are unmistakably
                yours.
              </p>
              <p>
                Every appointment at SNKRBAEART is a collaboration. We listen, we
                sketch, and together we bring your vision to life — one nail at a
                time. Because in New York, the details matter.
              </p>
            </div>
          </div>

          {/* Decorative Column */}
          <div className="lg:col-span-2 reveal reveal-delay-1">
            <div className="relative flex items-center justify-center py-12">
              {/* Abstract composition */}
              <div className="relative w-64 h-80">
                {/* Background rectangle */}
                <div
                  className="absolute inset-4 rounded-3xl"
                  style={{ backgroundColor: "var(--color-surface)" }}
                />
                {/* Accent circle */}
                <div
                  className="absolute -top-4 -right-4 w-32 h-32 rounded-full opacity-80"
                  style={{ backgroundColor: "var(--color-accent)" }}
                />
                {/* Rating display */}
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                  <span
                    className="font-heading font-bold leading-none"
                    style={{
                      fontSize: "5rem",
                      color: "var(--color-primary)",
                    }}
                  >
                    5.0
                  </span>
                  <div className="flex gap-1 mt-3">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="var(--color-accent)"
                      >
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <span
                    className="mt-3 text-sm font-medium uppercase tracking-wider"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    Perfect Rating
                  </span>
                </div>
                {/* Decorative small shapes */}
                <div
                  className="absolute -bottom-3 -left-3 w-16 h-16 rounded-xl rotate-12 opacity-20"
                  style={{ backgroundColor: "var(--color-accent)" }}
                />
                <div
                  className="absolute top-1/2 -left-6 w-3 h-3 rounded-full"
                  style={{ backgroundColor: "var(--color-accent)" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
