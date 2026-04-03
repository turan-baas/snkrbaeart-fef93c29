export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: "var(--color-primary)" }}
    >
      {/* Background gradient mesh */}
      <div className="absolute inset-0">
        {/* Base gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, #1a1a1a 0%, #2D2D2D 40%, #3a3a3a 60%, #2D2D2D 100%)",
          }}
        />
        {/* Accent radial glow */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 70% 40%, var(--color-accent), transparent)",
          }}
        />
        <div
          className="absolute inset-0 opacity-15"
          style={{
            background:
              "radial-gradient(ellipse 60% 80% at 20% 80%, var(--color-accent), transparent)",
          }}
        />
      </div>

      {/* Nail art themed background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large nail polish brush stroke – sweeping diagonal */}
        <div
          className="animate-float-slow absolute opacity-[0.08]"
          style={{
            width: "600px",
            height: "180px",
            top: "10%",
            right: "-80px",
            background: "linear-gradient(135deg, var(--color-accent), transparent)",
            borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
            transform: "rotate(-15deg)",
          }}
        />
        {/* Second brush stroke – opposite angle */}
        <div
          className="animate-float absolute opacity-[0.06]"
          style={{
            width: "450px",
            height: "120px",
            bottom: "18%",
            left: "-60px",
            background: "linear-gradient(225deg, var(--color-accent), transparent)",
            borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
            transform: "rotate(12deg)",
          }}
        />

        {/* Nail silhouette – top left */}
        <svg
          className="animate-float-slow absolute opacity-[0.07]"
          style={{ top: "8%", left: "8%", width: "140px", height: "200px" }}
          viewBox="0 0 80 120"
          fill="var(--color-accent)"
        >
          <path d="M40 5 C18 5 8 25 8 50 C8 72 15 95 20 110 L25 115 L55 115 L60 110 C65 95 72 72 72 50 C72 25 62 5 40 5Z" />
        </svg>

        {/* Nail silhouette – bottom right */}
        <svg
          className="animate-float absolute opacity-[0.05]"
          style={{ bottom: "12%", right: "10%", width: "180px", height: "260px", transform: "rotate(15deg)" }}
          viewBox="0 0 80 120"
          fill="var(--color-accent)"
        >
          <path d="M40 5 C18 5 8 25 8 50 C8 72 15 95 20 110 L25 115 L55 115 L60 110 C65 95 72 72 72 50 C72 25 62 5 40 5Z" />
        </svg>

        {/* Sparkle accents – scattered */}
        <svg className="animate-sparkle absolute" style={{ top: "22%", right: "20%", width: "24px", height: "24px", opacity: 0.5 }} viewBox="0 0 24 24" fill="var(--color-accent)">
          <path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10Z" />
        </svg>
        <svg className="animate-sparkle-delay absolute" style={{ top: "65%", left: "15%", width: "18px", height: "18px", opacity: 0.4 }} viewBox="0 0 24 24" fill="var(--color-accent)">
          <path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10Z" />
        </svg>
        <svg className="animate-sparkle absolute" style={{ top: "40%", left: "30%", width: "14px", height: "14px", opacity: 0.3 }} viewBox="0 0 24 24" fill="var(--color-accent)">
          <path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10Z" />
        </svg>
        <svg className="animate-sparkle-delay absolute" style={{ bottom: "30%", right: "35%", width: "20px", height: "20px", opacity: 0.35 }} viewBox="0 0 24 24" fill="var(--color-accent)">
          <path d="M12 0L14 10L24 12L14 14L12 24L10 14L0 12L10 10Z" />
        </svg>

        {/* Subtle polish drip – right edge */}
        <div
          className="absolute opacity-[0.06]"
          style={{
            width: "60px",
            height: "300px",
            top: "0",
            right: "18%",
            background: "linear-gradient(180deg, var(--color-accent) 0%, transparent 100%)",
            borderRadius: "0 0 50% 50%",
          }}
        />

        {/* Soft dot texture (like glitter) */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle, var(--color-accent) 1px, transparent 1px), radial-gradient(circle, var(--color-accent) 0.5px, transparent 0.5px)",
            backgroundSize: "50px 50px, 30px 30px",
            backgroundPosition: "0 0, 15px 15px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <h1
          className="font-heading font-bold text-white animate-fade-in-up"
          style={{
            fontSize: "clamp(2.75rem, 8vw, 5rem)",
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
          }}
        >
          SNKRBA<span style={{ color: "var(--color-accent)" }}>E</span>ART
        </h1>
        <p
          className="mt-6 text-lg md:text-xl font-body font-light max-w-xl mx-auto animate-fade-in-up-delay-1"
          style={{ color: "rgba(255,255,255,0.7)", lineHeight: 1.8 }}
        >
          Where nails become a canvas. Bespoke nail artistry
          in the heart of New York City.
        </p>
        <div className="mt-10 animate-fade-in-up-delay-2">
          <a
            href="#contact"
            className="inline-block text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:brightness-110"
            style={{ backgroundColor: "var(--color-accent)" }}
          >
            Book Your Session
          </a>
        </div>
        {/* Scroll indicator */}
        <div className="mt-20 animate-fade-in-up-delay-3">
          <div className="w-[1px] h-16 mx-auto bg-white/20 relative">
            <div
              className="absolute top-0 left-0 w-full bg-white/60"
              style={{
                height: "30%",
                animation: "scrollDown 2s ease-in-out infinite",
              }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scrollDown {
          0% { top: 0; opacity: 1; }
          80% { top: 70%; opacity: 0; }
          100% { top: 0; opacity: 0; }
        }
      `}</style>
    </section>
  );
}
