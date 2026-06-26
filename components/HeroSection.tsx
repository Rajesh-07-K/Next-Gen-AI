"use client";

import HeroIllustration from "@/components/icons/HeroIllustration";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-16 bg-mesh overflow-hidden"
      aria-labelledby="hero-headline"
    >
      {/* Decorative background orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(108,58,250,0.18) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(0,212,255,0.12) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
        aria-hidden="true"
      />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(30,42,74,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(30,42,74,0.25) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center py-20 lg:py-0 min-h-screen">
          {/* Left — copy */}
          <div className="flex flex-col gap-6">
            {/* Trust badge — animate-nav (50ms) */}
            <div className="inline-flex items-center gap-2 self-start">
              <span
                className="px-3 py-1 rounded-full text-xs font-semibold border font-primary animate-nav"
                style={{
                  background: "rgba(108,58,250,0.15)",
                  borderColor: "rgba(108,58,250,0.4)",
                  color: "var(--color-primary-light)",
                }}
              >
                ✦ Now in Public Beta
              </span>
              <span className="text-xs text-muted animate-nav">
                5,000+ teams onboarded
              </span>
            </div>

            {/* Headline — animate-hero (0ms, 300ms) */}
            <h1
              id="hero-headline"
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight font-primary animate-hero"
            >
              Automate Everything{" "}
              <span className="gradient-text-hero animate-gradient">
                With Neural Precision
              </span>
            </h1>

            {/* Sub-headline — animate-feature-1 (100ms) */}
            <p className="text-lg sm:text-xl text-muted max-w-lg leading-relaxed animate-feature-1">
              NeuralFlow AI turns your messy data pipelines into intelligent,
              self-healing workflows. Cut manual work by <strong className="text-text-main">90%</strong> and
              ship automations that actually work at scale.
            </p>

            {/* CTAs — animate-feature-2 (175ms) */}
            <div className="flex flex-col sm:flex-row gap-4 animate-feature-2">
              <a
                href="#pricing"
                id="hero-cta-primary"
                className="btn-primary text-base text-center"
              >
                <span>Start Free — No Card Needed</span>
              </a>
              <a
                href="#features"
                id="hero-cta-secondary"
                className="btn-outline text-base text-center flex items-center justify-center gap-2"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-label="Play demo video" role="img">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M10 8.5l5 3.5-5 3.5V8.5z" fill="currentColor"/>
                </svg>
                Watch Demo
              </a>
            </div>

            {/* Social proof micro-strip — animate-feature-3 (250ms) */}
            <div className="flex items-center gap-4 mt-2 animate-feature-3">
              {/* Avatar stack */}
              <div className="flex -space-x-2" aria-label="Customer avatars">
                {["#8A63FB","#00D4FF","#FF6B6B","#22c55e","#6C3AFA"].map((color, i) => (
                  <span
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-bg flex items-center justify-center text-xs font-bold"
                    style={{ background: color }}
                    aria-hidden="true"
                  >
                    {["A","B","C","D","E"][i]}
                  </span>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map((s) => (
                    <svg key={s} width="12" height="12" viewBox="0 0 12 12" fill="#FFD700" aria-hidden="true">
                      <path d="M6 1l1.3 3.9H11L8 7.2l1.2 3.8L6 8.9l-3.2 2.1L4 7.2 1 4.9h3.7z"/>
                    </svg>
                  ))}
                  <span className="text-xs text-muted ml-1">4.9/5</span>
                </div>
                <p className="text-xs text-muted">from 1,482 reviews</p>
              </div>
            </div>
          </div>

          {/* Right — hero illustration */}
          <figure className="relative flex items-center justify-center animate-fade-in-up delay-200 lg:block hidden" aria-label="Neural network visualization">
            {/* Spinning ring */}
            <div
              className="absolute inset-0 m-auto w-72 h-72 rounded-full border border-primary/20 animate-spin-slow pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 m-auto w-96 h-96 rounded-full border border-secondary/10 animate-spin-slow pointer-events-none"
              style={{ animationDirection: "reverse", animationDuration: "20s" }}
              aria-hidden="true"
            />

            <div className="animate-float">
              <HeroIllustration className="w-full max-w-xl drop-shadow-2xl" />
            </div>

            {/* Floating stat card 1 */}
            <aside
              className="absolute top-8 right-0 card-glass rounded-xl p-3 flex items-center gap-3 animate-slide-in-right"
              style={{ animationDelay: "0.6s", animationFillMode: "both" }}
              aria-label="Stat: 10M automations run"
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(0,212,255,0.15)" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#00D4FF" aria-hidden="true">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold text-text-main font-primary">10M+</p>
                <p className="text-xs text-muted">automations run</p>
              </div>
            </aside>

            {/* Floating stat card 2 */}
            <aside
              className="absolute bottom-12 left-0 card-glass rounded-xl p-3 flex items-center gap-3 animate-slide-in-right"
              style={{ animationDelay: "0.8s", animationFillMode: "both" }}
              aria-label="Stat: 99.9% uptime"
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(34,197,94,0.15)" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M20 7L9 18l-5-5" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold text-text-main font-primary">99.9%</p>
                <p className="text-xs text-muted">uptime SLA</p>
              </div>
            </aside>
          </figure>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float" aria-hidden="true">
        <div className="w-6 h-10 rounded-full border border-border flex items-start justify-center pt-2">
          <div className="w-1 h-2 rounded-full bg-primary animate-bounce" />
        </div>
      </div>
    </section>
  );
}
