"use client";

const TESTIMONIALS = [
  {
    quote:
      "NeuralFlow AI cut our data pipeline build time from 3 weeks to 2 days. The AI Co-Pilot alone is worth the subscription.",
    name: "Priya Sharma",
    title: "Head of Engineering",
    company: "FinStack Technologies",
    avatar: "#6C3AFA",
    initials: "PS",
    stars: 5,
  },
  {
    quote:
      "We replaced 4 separate automation tools with NeuralFlow. The cost savings paid for 3 years of the Pro plan in month one.",
    name: "Marcus Webb",
    title: "CTO",
    company: "Orion Logistics",
    avatar: "#00D4FF",
    initials: "MW",
    stars: 5,
  },
  {
    quote:
      "The ResizeObserver implementation for their bento → accordion is honestly the cleanest frontend I've seen in a SaaS product.",
    name: "Aisha Okonkwo",
    title: "Senior Frontend Engineer",
    company: "DataBridge Corp",
    avatar: "#FF6B6B",
    initials: "AO",
    stars: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="section-pad relative overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      {/* Background decoration */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(0,212,255,0.05) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="text-center max-w-2xl mx-auto mb-16">
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold font-primary mb-4"
            style={{
              background: "rgba(255,107,107,0.1)",
              color: "var(--color-accent)",
              border: "1px solid rgba(255,107,107,0.3)",
            }}
          >
            Customer Stories
          </span>
          <h2
            id="testimonials-heading"
            className="text-3xl md:text-4xl font-bold font-primary mb-4"
          >
            Loved by{" "}
            <span className="gradient-text">5,000+ teams</span>
          </h2>
          <p className="text-muted text-lg">
            Don&apos;t take our word for it — here&apos;s what teams shipping with NeuralFlow AI say.
          </p>
        </header>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map(({ quote, name, title, company, avatar, initials, stars }) => (
            <article
              key={name}
              className="rounded-2xl p-6 border card-hover relative overflow-hidden"
              style={{
                background: "rgba(15,22,41,0.7)",
                borderColor: "var(--color-border)",
              }}
            >
              {/* Shimmer overlay on hover */}
              <div
                className="absolute inset-0 opacity-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.04) 50%, transparent 60%)",
                  backgroundSize: "200% 100%",
                  transition: "opacity 0.3s ease",
                }}
                aria-hidden="true"
              />

              {/* Stars */}
              <div className="flex gap-1 mb-4" role="img" aria-label={`${stars} out of 5 stars`}>
                {Array.from({ length: stars }).map((_, i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#FFD700" aria-hidden="true">
                    <path d="M7 1l1.5 4.5H13l-3.7 2.7 1.4 4.5L7 10.4l-3.7 2.8 1.4-4.5L1 5.5h4.5z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <blockquote>
                <p className="text-text-main text-sm leading-relaxed mb-6">
                  &ldquo;{quote}&rdquo;
                </p>
              </blockquote>

              {/* Author */}
              <footer className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 font-primary"
                  style={{ background: avatar, color: "#fff" }}
                  aria-hidden="true"
                >
                  {initials}
                </div>
                <div>
                  <p className="text-sm font-semibold font-primary text-text-main">{name}</p>
                  <p className="text-xs text-muted">
                    {title} · {company}
                  </p>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
