"use client";

import { useScrollReveal } from "../hooks/useScrollReveal";

const reviews = [
  {
    text: "Absolutely incredible work. I showed them a tiny reference image and they recreated it in perfect detail on my nails. The attention to detail is unmatched anywhere in the city.",
    name: "Maya Johnson",
    label: "Google Review",
  },
  {
    text: "I've been to dozens of nail salons in NYC, and nothing comes close to SNKRBAEART. The custom chrome set they did for my birthday was the most stunning thing I've ever worn.",
    name: "Priya Ramirez",
    label: "Google Review",
  },
  {
    text: "The vibe, the artistry, the care they put into every single nail — it's a whole experience. I drive from Brooklyn every time because it's just that good.",
    name: "Jasmine Liu",
    label: "Google Review",
  },
];

export default function Reviews() {
  useScrollReveal();

  return (
    <section
      id="reviews"
      className="py-28 lg:py-36"
      style={{ backgroundColor: "var(--color-surface)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Rating Header */}
        <div className="text-center reveal">
          <span
            className="text-[0.8rem] uppercase tracking-[0.2em] font-medium"
            style={{ color: "var(--color-accent)" }}
          >
            Reviews
          </span>
          <div className="mt-6">
            <span
              className="font-heading font-bold"
              style={{
                fontSize: "6rem",
                lineHeight: 1,
                color: "var(--color-text)",
              }}
            >
              5
            </span>
          </div>
          <div className="flex items-center justify-center gap-1.5 mt-4">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="var(--color-accent)"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>
          <p
            className="mt-3 text-sm"
            style={{ color: "var(--color-text-muted)" }}
          >
            Perfect score from our clients
          </p>
        </div>

        {/* Review Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div
              key={review.name}
              className={`reveal reveal-delay-${i + 1} bg-white rounded-2xl shadow-sm p-8 relative`}
            >
              {/* Decorative quote */}
              <svg
                className="absolute top-6 right-6 opacity-10"
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="var(--color-accent)"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p
                className="italic leading-relaxed"
                style={{
                  color: "var(--color-text)",
                  fontSize: "1.05rem",
                  lineHeight: 1.8,
                }}
              >
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="mt-6 pt-6 border-t" style={{ borderColor: "#f0f0f0" }}>
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, j) => (
                    <svg
                      key={j}
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="var(--color-accent)"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <span
                  className="font-semibold text-sm"
                  style={{ color: "var(--color-text)" }}
                >
                  {review.name}
                </span>
                <span
                  className="block text-xs mt-0.5"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {review.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
