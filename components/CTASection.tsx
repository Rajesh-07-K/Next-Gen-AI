"use client";

export default function CTASection() {
  return (
    <section
      id="cta"
      className="section-pad relative overflow-hidden"
      aria-labelledby="cta-heading"
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(108,58,250,0.2) 0%, rgba(0,212,255,0.06) 40%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(30,42,74,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(30,42,74,0.2) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Headline */}
        <h2
          id="cta-heading"
          className="text-3xl md:text-5xl font-bold font-primary mb-6"
        >
          Ready to automate{" "}
          <span className="gradient-text">everything?</span>
        </h2>
        <p className="text-muted text-lg mb-10 max-w-xl mx-auto">
          Join 5,000+ teams who&apos;ve eliminated manual data work. Start your free
          trial today — no credit card, no strings attached.
        </p>

        {/* Email capture form — proper semantic markup */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-6"
          aria-label="Start free trial signup"
          noValidate
        >
          <div className="flex-1 flex flex-col gap-1">
            <label
              htmlFor="cta-email"
              className="sr-only"
            >
              Work email address
            </label>
            <input
              id="cta-email"
              type="email"
              name="email"
              placeholder="you@company.com"
              required
              autoComplete="email"
              className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all duration-200"
              style={{
                background: "rgba(15,22,41,0.9)",
                border: "1px solid var(--color-border-light)",
                color: "var(--color-text)",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "var(--color-primary)";
                e.currentTarget.style.boxShadow  = "0 0 0 3px rgba(108,58,250,0.15)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "var(--color-border-light)";
                e.currentTarget.style.boxShadow  = "none";
              }}
            />
          </div>
          <button
            id="cta-form-submit"
            type="submit"
            className="btn-primary text-sm whitespace-nowrap"
          >
            <span>Start Free Trial</span>
          </button>
        </form>

        {/* Trust line */}
        <p className="text-xs text-muted flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <span className="flex items-center gap-1">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M20 7L9 18l-5-5" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
            No credit card required
          </span>
          <span className="flex items-center gap-1">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M20 7L9 18l-5-5" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
            14-day free trial
          </span>
          <span className="flex items-center gap-1">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M20 7L9 18l-5-5" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
            Cancel anytime
          </span>
        </p>
      </div>
    </section>
  );
}
