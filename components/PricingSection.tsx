"use client";

import { useRef, useEffect } from "react";
import { BadgeStarter, BadgePro, BadgeEnterprise } from "@/components/icons/PricingBadges";

/* ─────────────────────────────────────────────────────────────
   PRICING DATA — single source of truth
───────────────────────────────────────────────────────────── */
const PRICING_MATRIX = {
  starter: {
    INR: { monthly: 999,  annual: 799  },
    USD: { monthly: 12,   annual: 10   },
    EUR: { monthly: 11,   annual: 9    },
  },
  pro: {
    INR: { monthly: 2499, annual: 1999 },
    USD: { monthly: 29,   annual: 23   },
    EUR: { monthly: 27,   annual: 22   },
  },
  enterprise: {
    INR: { monthly: 5999, annual: 4799 },
    USD: { monthly: 79,   annual: 63   },
    EUR: { monthly: 73,   annual: 58   },
  },
} as const;

type Currency = "INR" | "USD" | "EUR";
type Cycle    = "monthly" | "annual";

const CURRENCY_SYMBOLS: Record<Currency, string> = { INR: "₹", USD: "$", EUR: "€" };

const STARTER_FEATURES  = ["5 workflows", "10K operations/mo", "3 integrations", "Email support", "Basic analytics"];
const PRO_FEATURES      = ["Unlimited workflows", "500K operations/mo", "100+ integrations", "Priority support", "Advanced analytics", "AI Co-Pilot (beta)", "Custom webhooks"];
const ENTERPRISE_FEATURES = ["Unlimited everything", "Custom operations", "500+ integrations", "Dedicated CSM", "SLA 99.99%", "SSO / SAML", "On-premise option", "Custom contracts"];

/* ─────────────────────────────────────────────────────────────
   PRICING SECTION — parent component NEVER re-renders on
   currency/cycle change. All mutations are direct DOM writes.
───────────────────────────────────────────────────────────── */
export default function PricingSection() {
  // Price display refs — mutated directly, zero re-render
  const starterPriceRef    = useRef<HTMLSpanElement | null>(null);
  const proPriceRef        = useRef<HTMLSpanElement | null>(null);
  const enterprisePriceRef = useRef<HTMLSpanElement | null>(null);

  // Cycle period label refs
  const starterCycleRef    = useRef<HTMLSpanElement | null>(null);
  const proCycleRef        = useRef<HTMLSpanElement | null>(null);
  const enterpriseCycleRef = useRef<HTMLSpanElement | null>(null);

  // Annual savings badge array ref — all 3 spans, mutated directly
  const savingsBadgeRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Internal state via useRef — no useState bubbles up to parent
  const currencyRef = useRef<Currency>("INR");
  const cycleRef    = useRef<Cycle>("monthly");

  // DOM element refs for toggle buttons (to update active styles)
  const monthlyBtnRef    = useRef<HTMLButtonElement | null>(null);
  const annualBtnRef     = useRef<HTMLButtonElement | null>(null);
  const inrBtnRef        = useRef<HTMLButtonElement | null>(null);
  const usdBtnRef        = useRef<HTMLButtonElement | null>(null);
  const eurBtnRef        = useRef<HTMLButtonElement | null>(null);

  function updatePrices() {
    const currency = currencyRef.current;
    const cycle    = cycleRef.current;
    const symbol   = CURRENCY_SYMBOLS[currency];

    const s = PRICING_MATRIX.starter[currency][cycle];
    const p = PRICING_MATRIX.pro[currency][cycle];
    const e = PRICING_MATRIX.enterprise[currency][cycle];

    // Direct DOM mutation — ZERO component re-render
    if (starterPriceRef.current)    starterPriceRef.current.textContent    = `${symbol}${s}`;
    if (proPriceRef.current)        proPriceRef.current.textContent        = `${symbol}${p}`;
    if (enterprisePriceRef.current) enterprisePriceRef.current.textContent = `${symbol}${e}`;

    // Cycle label
    const cycleLabel = cycle === "monthly" ? "/mo" : "/mo, billed annually";
    if (starterCycleRef.current)    starterCycleRef.current.textContent    = cycleLabel;
    if (proCycleRef.current)        proCycleRef.current.textContent        = cycleLabel;
    if (enterpriseCycleRef.current) enterpriseCycleRef.current.textContent = cycleLabel;

    // Savings badge visibility
    const showSavings = cycle === "annual";
    savingsBadgeRefs.current.forEach((el) => {
      if (!el) return;
      el.style.opacity    = showSavings ? "1" : "0";
      el.style.visibility = showSavings ? "visible" : "hidden";
    });
  }

  function setCycle(c: Cycle) {
    if (cycleRef.current === c) return;
    cycleRef.current = c;
    updatePrices();

    // Update toggle button styles via direct DOM
    const activeStyle   = { background: "var(--color-primary)", color: "#fff" };
    const inactiveStyle = { background: "transparent", color: "var(--color-muted)" };

    if (monthlyBtnRef.current && annualBtnRef.current) {
      const [monthlyEl, annualEl] = [monthlyBtnRef.current, annualBtnRef.current];
      const [activeEl, inactiveEl] = c === "monthly" ? [monthlyEl, annualEl] : [annualEl, monthlyEl];
      Object.assign(activeEl.style, activeStyle);
      Object.assign(inactiveEl.style, inactiveStyle);
    }
  }

  function setCurrency(cur: Currency) {
    if (currencyRef.current === cur) return;
    currencyRef.current = cur;
    updatePrices();

    // Update currency button styles
    const btnMap: Record<Currency, HTMLButtonElement | null> = {
      INR: inrBtnRef.current,
      USD: usdBtnRef.current,
      EUR: eurBtnRef.current,
    };

    (["INR", "USD", "EUR"] as Currency[]).forEach((key) => {
      const btn = btnMap[key];
      if (!btn) return;
      if (key === cur) {
        btn.style.borderColor   = "var(--color-primary)";
        btn.style.color         = "var(--color-primary-light)";
        btn.style.background    = "rgba(108,58,250,0.15)";
      } else {
        btn.style.borderColor   = "var(--color-border)";
        btn.style.color         = "var(--color-muted)";
        btn.style.background    = "transparent";
      }
    });
  }

  // Set initial display on mount
  useEffect(() => { updatePrices(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section
      id="pricing"
      className="section-pad relative"
      aria-labelledby="pricing-heading"
    >
      {/* Background decoration */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full pointer-events-none"
        style={{ background:"radial-gradient(ellipse,rgba(108,58,250,0.08) 0%,transparent 70%)", filter:"blur(40px)" }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <header className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold font-primary mb-4"
            style={{ background:"rgba(108,58,250,0.12)", color:"var(--color-primary-light)", border:"1px solid rgba(108,58,250,0.3)" }}>
            Pricing
          </span>
          <h2 id="pricing-heading" className="text-3xl md:text-4xl font-bold font-primary mb-4">
            Simple, transparent{" "}
            <span className="gradient-text">pricing</span>
          </h2>
          <p className="text-muted text-lg">
            Start free, scale as you grow. No hidden fees, no surprises.
          </p>
        </header>

        {/* Controls row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          {/* Monthly/Annual pill toggle */}
          <div
            className="flex items-center rounded-full p-1 border border-border"
            style={{ background:"rgba(15,22,41,0.8)" }}
            role="group"
            aria-label="Billing cycle"
          >
            <button
              id="toggle-monthly"
              ref={monthlyBtnRef}
              onClick={() => setCycle("monthly")}
              className="px-5 py-2 rounded-full text-sm font-semibold font-primary transition-all duration-200"
              style={{ background:"var(--color-primary)", color:"#fff" }}
              aria-pressed="true"
            >
              Monthly
            </button>
            <button
              id="toggle-annual"
              ref={annualBtnRef}
              onClick={() => setCycle("annual")}
              className="px-5 py-2 rounded-full text-sm font-semibold font-primary transition-all duration-200"
              style={{ background:"transparent", color:"var(--color-muted)" }}
              aria-pressed="false"
            >
              Annual
              <span className="ml-2 text-xs px-1.5 py-0.5 rounded-full font-semibold"
                style={{ background:"rgba(34,197,94,0.2)", color:"#22c55e" }}>
                −20%
              </span>
            </button>
          </div>

          {/* Currency selector */}
          <div
            className="flex items-center gap-2"
            role="group"
            aria-label="Currency selector"
          >
            {(["INR","USD","EUR"] as Currency[]).map((cur) => {
              const btnRefs = { INR: inrBtnRef, USD: usdBtnRef, EUR: eurBtnRef };
              return (
                <button
                  key={cur}
                  id={`currency-${cur.toLowerCase()}`}
                  ref={btnRefs[cur]}
                  onClick={() => setCurrency(cur)}
                  className="px-3 py-1.5 rounded-lg border text-sm font-semibold font-primary transition-all duration-200"
                  style={
                    cur === "INR"
                      ? { borderColor:"var(--color-primary)", color:"var(--color-primary-light)", background:"rgba(108,58,250,0.15)" }
                      : { borderColor:"var(--color-border)", color:"var(--color-muted)", background:"transparent" }
                  }
                  aria-pressed={cur === "INR" ? "true" : "false"}
                >
                  {CURRENCY_SYMBOLS[cur]} {cur}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pricing cards */}
        <div className="pricing-grid md:grid-cols-3 gap-6 lg:gap-8">

          {/* ── Starter ── */}
          <article
            className="rounded-2xl p-8 flex flex-col gap-6 border card-hover"
            style={{ background:"rgba(15,22,41,0.6)", borderColor:"var(--color-border)" }}
            aria-labelledby="plan-starter"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 id="plan-starter" className="text-lg font-bold font-primary">Starter</h3>
                <p className="text-xs text-muted mt-1">Perfect for individuals & small teams</p>
              </div>
              <BadgeStarter className="w-14 h-14" />
            </div>

            <div>
              <div className="flex items-end gap-1">
                <span
                  ref={starterPriceRef}
                  className="text-4xl font-bold font-primary gradient-text"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  ₹999
                </span>
                <span
                  ref={starterCycleRef}
                  className="text-muted text-sm mb-1"
                >
                  /mo
                </span>
              </div>
              <span
                ref={(el) => { savingsBadgeRefs.current[0] = el; }}
                className="text-xs font-semibold text-success"
                style={{ opacity:0, visibility:"hidden", transition:"opacity 0.3s ease" }}
                aria-live="polite"
              >
                You save 20% annually
              </span>
            </div>

            <ul className="flex flex-col gap-3" role="list">
              {STARTER_FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-muted">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="flex-shrink-0">
                    <circle cx="12" cy="12" r="10" fill="rgba(108,58,250,0.15)"/>
                    <path d="M8 12l3 3 5-5" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  {f}
                </li>
              ))}
            </ul>

            <a
              href="#"
              id="cta-starter"
              className="btn-outline text-sm text-center mt-auto"
            >
              Get Started Free
            </a>
          </article>

          {/* ── Pro (Most Popular) ── */}
          <article
            className="rounded-2xl p-8 flex flex-col gap-6 relative"
            style={{
              background: "linear-gradient(135deg, rgba(108,58,250,0.2) 0%, rgba(15,22,41,0.9) 60%)",
              border: "2px solid var(--color-primary)",
              boxShadow: "0 0 40px rgba(108,58,250,0.25)",
            }}
            aria-labelledby="plan-pro"
          >
            {/* Most popular badge */}
            <div
              className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold font-primary"
              style={{ background:"var(--color-primary)", color:"#fff" }}
            >
              ✦ Most Popular
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 id="plan-pro" className="text-lg font-bold font-primary">Pro</h3>
                <p className="text-xs text-muted mt-1">For growing teams that mean business</p>
              </div>
              <BadgePro className="w-14 h-14" />
            </div>

            <div>
              <div className="flex items-end gap-1">
                <span
                  ref={proPriceRef}
                  className="text-4xl font-bold font-primary gradient-text"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  ₹2499
                </span>
                <span
                  ref={proCycleRef}
                  className="text-muted text-sm mb-1"
                >
                  /mo
                </span>
              </div>
              <span
                ref={(el) => { savingsBadgeRefs.current[1] = el; }}
                className="text-xs font-semibold text-success"
                style={{ opacity:0, visibility:"hidden", transition:"opacity 0.3s ease" }}
                aria-live="polite"
              >
                You save 20% annually
              </span>
            </div>

            <ul className="flex flex-col gap-3" role="list">
              {PRO_FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-text-main">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="flex-shrink-0">
                    <circle cx="12" cy="12" r="10" fill="rgba(108,58,250,0.3)"/>
                    <path d="M8 12l3 3 5-5" stroke="var(--color-primary-light)" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  {f}
                </li>
              ))}
            </ul>

            <a
              href="#"
              id="cta-pro"
              className="btn-primary text-sm text-center mt-auto animate-glow-pulse"
            >
              <span>Start Pro Trial</span>
            </a>
          </article>

          {/* ── Enterprise ── */}
          <article
            className="rounded-2xl p-8 flex flex-col gap-6 border card-hover"
            style={{ background:"rgba(15,22,41,0.6)", borderColor:"var(--color-border)" }}
            aria-labelledby="plan-enterprise"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 id="plan-enterprise" className="text-lg font-bold font-primary">Enterprise</h3>
                <p className="text-xs text-muted mt-1">Custom scale for large organisations</p>
              </div>
              <BadgeEnterprise className="w-14 h-14" />
            </div>

            <div>
              <div className="flex items-end gap-1">
                <span
                  ref={enterprisePriceRef}
                  className="text-4xl font-bold font-primary gradient-text"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  ₹5999
                </span>
                <span
                  ref={enterpriseCycleRef}
                  className="text-muted text-sm mb-1"
                >
                  /mo
                </span>
              </div>
              <span
                ref={(el) => { savingsBadgeRefs.current[2] = el; }}
                className="text-xs font-semibold text-success"
                style={{ opacity:0, visibility:"hidden", transition:"opacity 0.3s ease" }}
                aria-live="polite"
              >
                You save 20% annually
              </span>
            </div>

            <ul className="flex flex-col gap-3" role="list">
              {ENTERPRISE_FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-muted">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="flex-shrink-0">
                    <circle cx="12" cy="12" r="10" fill="rgba(0,212,255,0.15)"/>
                    <path d="M8 12l3 3 5-5" stroke="var(--color-secondary)" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  {f}
                </li>
              ))}
            </ul>

            <a
              href="#"
              id="cta-enterprise"
              className="btn-outline text-sm text-center mt-auto"
              style={{ borderColor:"var(--color-secondary)", color:"var(--color-secondary)" }}
            >
              Contact Sales
            </a>
          </article>
        </div>

        {/* Money-back guarantee */}
        <p className="text-center text-sm text-muted mt-10 flex items-center justify-center gap-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"
              fill="rgba(34,197,94,0.3)" stroke="#22c55e" strokeWidth="1.5"/>
          </svg>
          30-day money-back guarantee · No credit card required to start
        </p>
      </div>
    </section>
  );
}
