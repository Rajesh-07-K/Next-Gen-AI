"use client";

import { useEffect, useRef } from "react";
import {
  IconAutomation,
  IconAnalytics,
  IconSecurity,
  IconIntegrations,
  IconWorkflow,
  IconAI,
} from "@/components/icons/FeatureIcons";

const FEATURES = [
  {
    Icon: IconAutomation,
    title: "Smart Automation",
    description:
      "Build self-healing workflows that detect failures, retry intelligently, and adapt in real-time. Zero manual intervention required.",
    tag: "Core",
    color: "#6C3AFA",
  },
  {
    Icon: IconAnalytics,
    title: "Deep Analytics",
    description:
      "Real-time dashboards with predictive insights. Know what's happening in your pipeline before problems arise.",
    tag: "Insights",
    color: "#00D4FF",
  },
  {
    Icon: IconSecurity,
    title: "Enterprise Security",
    description:
      "SOC 2 Type II certified. End-to-end encryption, role-based access, and full audit trails out of the box.",
    tag: "Security",
    color: "#FF6B6B",
  },
  {
    Icon: IconIntegrations,
    title: "500+ Integrations",
    description:
      "Connect any tool in your stack. Native connectors for Salesforce, Slack, Notion, Stripe, and 496 more.",
    tag: "Connect",
    color: "#6C3AFA",
  },
  {
    Icon: IconWorkflow,
    title: "Visual Workflow Builder",
    description:
      "Drag-and-drop canvas with branching logic, loops, and conditionals. No code needed — ever.",
    tag: "Builder",
    color: "#00D4FF",
  },
  {
    Icon: IconAI,
    title: "AI Co-Pilot",
    description:
      "Describe what you want in plain English. NeuralFlow AI builds, tests, and deploys the workflow for you.",
    tag: "AI",
    color: "#FF6B6B",
  },
];

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  // No useState — zero re-renders
  const activeIndexRef       = useRef<number | null>(null);
  const openAccordionIndexRef = useRef<number | null>(null);

  // refs for each bento card (hover glow effect via direct DOM)
  const bentoCardRefs  = useRef<(HTMLElement | null)[]>([]);
  // refs for each accordion panel body
  const accordionPanelRefs = useRef<(HTMLElement | null)[]>([]);
  // refs for each accordion toggle button
  const accordionBtnRefs   = useRef<(HTMLButtonElement | null)[]>([]);

  // Helper: close all accordion panels
  function closeAllAccordion() {
    accordionPanelRefs.current.forEach((panel) => {
      if (!panel) return;
      panel.style.maxHeight = "0px";
      panel.style.opacity   = "0";
    });
    accordionBtnRefs.current.forEach((btn) => {
      if (!btn) return;
      btn.setAttribute("aria-expanded", "false");
      const icon = btn.querySelector(".accordion-icon");
      if (icon) (icon as HTMLElement).style.transform = "rotate(0deg)";
    });
  }

  // Helper: open a specific accordion panel
  function openAccordion(index: number) {
    closeAllAccordion();
    const panel = accordionPanelRefs.current[index];
    const btn   = accordionBtnRefs.current[index];
    if (!panel || !btn) return;
    panel.style.maxHeight = "500px";
    panel.style.opacity   = "1";
    btn.setAttribute("aria-expanded", "true");
    const icon = btn.querySelector(".accordion-icon");
    if (icon) (icon as HTMLElement).style.transform = "rotate(180deg)";
    openAccordionIndexRef.current = index;
  }

  // Accordion click handler (no useState)
  function handleAccordionClick(index: number) {
    if (openAccordionIndexRef.current === index) {
      // toggle off
      closeAllAccordion();
      openAccordionIndexRef.current = null;
    } else {
      openAccordion(index);
    }
  }

  // Bento hover handlers (no useState)
  function handleBentoEnter(index: number) {
    activeIndexRef.current = index;
    const card = bentoCardRefs.current[index];
    if (!card) return;
    card.style.borderColor  = FEATURES[index].color;
    card.style.boxShadow    = `0 20px 60px ${FEATURES[index].color}33`;
    card.style.transform    = "translateY(-4px)";
  }

  function handleBentoLeave(index: number) {
    activeIndexRef.current = null;
    const card = bentoCardRefs.current[index];
    if (!card) return;
    card.style.borderColor = "var(--color-border)";
    card.style.boxShadow   = "none";
    card.style.transform   = "translateY(0)";
  }

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new ResizeObserver((entries) => {
      const width = entries[0].contentRect.width;
      if (width < 768 && activeIndexRef.current !== null) {
        // Crossing into mobile: transfer bento hover index → accordion open index
        const idx = activeIndexRef.current;
        openAccordion(idx);
      }
    });

    observer.observe(section);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="section-pad relative"
      aria-labelledby="features-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <header className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold font-primary mb-4"
            style={{ background:"rgba(0,212,255,0.1)", color:"var(--color-secondary)", border:"1px solid rgba(0,212,255,0.3)" }}>
            Platform Features
          </span>
          <h2 id="features-heading" className="text-3xl md:text-4xl font-bold font-primary mb-4">
            Everything you need to{" "}
            <span className="gradient-text">automate at scale</span>
          </h2>
          <p className="text-muted text-lg">
            From simple triggers to complex multi-step pipelines — NeuralFlow AI handles
            it all without the DevOps overhead.
          </p>
        </header>

        {/* ── DESKTOP: Asymmetrical Bento Grid (≥768px) ── */}
        <div
          className="hidden md:grid gap-6 grid-cols-3 auto-rows-[280px]"
          role="list"
          aria-label="Features grid"
        >
          {FEATURES.map(({ Icon, title, description, tag, color }, i) => {
            
            // Asymmetrical grid logic
            let spanClass = "";
            let titleSize = "text-xl";
            const iconClass = "w-12 h-12 mb-4 relative z-10";
            let bgIconClass = "hidden";
            
            if (i === 0) {
              spanClass = "col-span-2 row-span-2";
              titleSize = "text-4xl";
              bgIconClass = "absolute -right-12 -bottom-12 w-96 h-96 opacity-5 pointer-events-none z-0";
            } else if (i === 3) {
              spanClass = "col-span-2";
              titleSize = "text-2xl";
              bgIconClass = "absolute -right-8 -top-8 w-64 h-64 opacity-5 pointer-events-none z-0";
            } else if (i === 5) {
              spanClass = "col-span-3";
              titleSize = "text-3xl";
              bgIconClass = "absolute right-12 top-1/2 -translate-y-1/2 w-64 h-64 opacity-5 pointer-events-none z-0";
            } else {
              spanClass = "col-span-1";
            }

            return (
              <article
                key={title}
                ref={(el) => { bentoCardRefs.current[i] = el; }}
                role="listitem"
                className={`relative rounded-3xl p-8 overflow-hidden cursor-default animate-feature-${i + 1} ${spanClass} flex flex-col justify-between`}
                style={{
                  background: "rgba(15,22,41,0.4)",
                  backdropFilter: "blur(20px)",
                  border: "1px solid var(--color-border)",
                  transition: "transform 300ms ease-in-out, border-color 300ms ease-in-out, box-shadow 300ms ease-in-out",
                }}
                onMouseEnter={() => handleBentoEnter(i)}
                onMouseLeave={() => handleBentoLeave(i)}
              >
                {/* Background bleed icon */}
                <div className={bgIconClass} style={{ color }}>
                  <Icon className="w-full h-full" />
                </div>

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className={iconClass} style={{ color }}>
                      <Icon className="w-full h-full" />
                    </div>
                    <span
                      className="text-xs font-bold px-3 py-1.5 rounded-full font-primary uppercase tracking-widest"
                      style={{
                        background: `${color}15`,
                        color,
                        border: `1px solid ${color}33`,
                      }}
                    >
                      {tag}
                    </span>
                  </div>
                  <h3 className={`${titleSize} font-black font-primary text-text-main mb-3 tracking-tight`}>{title}</h3>
                  <p className="text-muted text-base leading-relaxed max-w-md">{description}</p>
                </div>
                
                {/* Hover arrow */}
                <div
                  className="relative z-10 mt-6 flex items-center gap-2 text-sm font-bold font-primary uppercase tracking-wider"
                  style={{ color }}
                >
                  Explore Module
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                  </svg>
                </div>
              </article>
            );
          })}
        </div>

        {/* ── MOBILE: Accordion (<768px) ── */}
        <div
          className="md:hidden flex flex-col gap-2"
          role="list"
          aria-label="Features list"
        >
          {FEATURES.map(({ Icon, title, description, color }, i) => (
            <article
              key={title}
              className="rounded-xl overflow-hidden"
              role="listitem"
              style={{ background: "rgba(15,22,41,0.8)", border: "1px solid var(--color-border)" }}
            >
              {/* Accordion header */}
              <button
                id={`feature-btn-${i}`}
                ref={(el) => { accordionBtnRefs.current[i] = el; }}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                aria-expanded="false"
                aria-controls={`feature-panel-${i}`}
                onClick={() => handleAccordionClick(i)}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-9 h-9 flex-shrink-0" />
                  <span className="font-semibold font-primary text-sm text-text-main">{title}</span>
                </div>
                <svg
                  className="accordion-icon flex-shrink-0 transition-transform duration-300"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  style={{ color: "var(--color-muted)" }}
                >
                  <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>

              {/* Accordion body — max-height CSS transition, no JS height calculation */}
              <div
                id={`feature-panel-${i}`}
                ref={(el) => { accordionPanelRefs.current[i] = el; }}
                role="region"
                aria-labelledby={`feature-btn-${i}`}
                style={{
                  maxHeight: "0px",
                  opacity: "0",
                  overflow: "hidden",
                  transition: "max-height 300ms ease-in-out, opacity 300ms ease-in-out",
                }}
              >
                <div className="px-5 pb-5">
                  <p className="text-muted text-sm leading-relaxed">{description}</p>
                  <span className="inline-block mt-3 text-xs font-semibold font-primary"
                    style={{ color }}>
                    Learn more →
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
