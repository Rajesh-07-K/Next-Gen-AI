"use client";

import { useEffect, useRef } from "react";
import { LogoSlack, LogoSalesforce, LogoNotion, LogoStripe } from "@/components/icons/SocialLogos";

const STATS = [
  { value: 10_000_000, suffix: "M+", display: "10M+", label: "Automations Run",  prefix: "" },
  { value: 99.9,       suffix: "%",  display: "99.9%",label: "Uptime SLA",        prefix: "" },
  { value: 500,        suffix: "+",  display: "500+", label: "Integrations",       prefix: "" },
  { value: 90,         suffix: "%",  display: "90%",  label: "Manual Work Saved",  prefix: "" },
];

function easeOut(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export default function SocialProof() {
  const statRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const animatedRef = useRef(false);

  useEffect(() => {
    const els = statRefs.current.filter(Boolean) as HTMLSpanElement[];
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (animatedRef.current) return;
        const visible = entries.some((e) => e.isIntersecting);
        if (!visible) return;

        animatedRef.current = true;
        observer.disconnect();

        STATS.forEach((stat, i) => {
          const el = statRefs.current[i];
          if (!el) return;

          const duration = 1800;
          const start = performance.now();
          const isFloat = !Number.isInteger(stat.value);

          function tick(now: number) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = easeOut(progress);
            const current = stat.value * eased;

            if (isFloat) {
              el!.textContent = current.toFixed(1) + stat.suffix;
            } else if (stat.value >= 1_000_000) {
              el!.textContent = (current / 1_000_000).toFixed(0) + stat.suffix;
            } else {
              el!.textContent = Math.floor(current) + stat.suffix;
            }

            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              el!.textContent = stat.display;
            }
          }

          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.3 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="social-proof"
      className="py-16 border-y border-border relative overflow-hidden"
      aria-labelledby="social-proof-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trusted by heading */}
        <p
          id="social-proof-heading"
          className="text-center text-xs font-semibold uppercase tracking-widest text-muted mb-10 font-primary"
        >
          Trusted by teams at world-class companies
        </p>

        {/* Logo strip */}
        <div
          className="flex flex-wrap items-center justify-center gap-8 md:gap-16 mb-16"
          role="list"
          aria-label="Company logos"
        >
          <div role="listitem"><LogoSlack className="h-7 w-auto opacity-60 hover:opacity-100 transition-opacity duration-300" /></div>
          <div role="listitem"><LogoSalesforce className="h-7 w-auto opacity-60 hover:opacity-100 transition-opacity duration-300" /></div>
          <div role="listitem"><LogoNotion className="h-7 w-auto opacity-60 hover:opacity-100 transition-opacity duration-300" /></div>
          <div role="listitem"><LogoStripe className="h-7 w-auto opacity-60 hover:opacity-100 transition-opacity duration-300" /></div>
        </div>

        {/* Stats grid */}
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <article
              key={stat.label}
              className="text-center p-6 rounded-2xl border border-border card-hover"
              style={{ background: "rgba(15,22,41,0.5)" }}
            >
              <dt className="text-sm text-muted font-medium mb-1">{stat.label}</dt>
              <dd>
                <span
                  ref={(el) => { statRefs.current[i] = el; }}
                  className="text-3xl md:text-4xl font-bold font-primary gradient-text"
                  aria-label={`${stat.display} ${stat.label}`}
                >
                  {stat.display}
                </span>
              </dd>
            </article>
          ))}
        </dl>
      </div>
    </section>
  );
}
