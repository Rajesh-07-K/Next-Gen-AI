"use client";

import { useRef } from "react";

const FAQS = [
  {
    question: "How does NeuralFlow AI differ from tools like Zapier or Make?",
    answer:
      "NeuralFlow AI is built for data-intensive, enterprise-grade automation. Unlike Zapier, it supports complex branching logic, multi-step ML transformations, real-time streaming, and self-healing pipelines. Think of it as Zapier × dbt × an AI engineer in one platform.",
  },
  {
    question: "Do I need coding experience to use NeuralFlow AI?",
    answer:
      "Not at all. Our visual workflow builder lets you create complex automations by dragging and connecting blocks. For power users, we also support custom code blocks in Python and JavaScript. The AI Co-Pilot (Pro+) lets you describe automations in plain English and generates the workflow automatically.",
  },
  {
    question: "What integrations are available?",
    answer:
      "We offer 500+ native integrations including Salesforce, Slack, Notion, Stripe, HubSpot, PostgreSQL, BigQuery, Snowflake, AWS S3, Google Workspace, and many more. We also support any REST API, webhooks, and GraphQL endpoints with our universal connector.",
  },
  {
    question: "How secure is my data?",
    answer:
      "NeuralFlow AI is SOC 2 Type II certified with end-to-end AES-256 encryption in transit and at rest. We offer role-based access control, full audit logs, SSO/SAML (Enterprise), and optional on-premise deployment. Your data is never used to train our models.",
  },
  {
    question: "Can I migrate from my current automation tool?",
    answer:
      "Yes. We provide guided migration tools for Zapier, Make (Integromat), and n8n. Our onboarding team (available on Pro and Enterprise) can handle migrations of up to 500 workflows within 30 days.",
  },
  {
    question: "What happens if I exceed my operation limit?",
    answer:
      "On Starter and Pro plans, workflows continue to run — we'll notify you when you're at 80% and 100% of your limit. Overage is billed at a transparent per-operation rate. Enterprise plans have custom operation limits with no hard caps.",
  },
];

export default function FAQSection() {
  // Same zero-re-render accordion pattern as FeaturesSection
  const openIndexRef   = useRef<number | null>(null);
  const panelRefs      = useRef<(HTMLElement | null)[]>([]);
  const btnRefs        = useRef<(HTMLButtonElement | null)[]>([]);

  function closeAll() {
    panelRefs.current.forEach((panel) => {
      if (!panel) return;
      panel.style.maxHeight = "0px";
      panel.style.opacity   = "0";
    });
    btnRefs.current.forEach((btn) => {
      if (!btn) return;
      btn.setAttribute("aria-expanded", "false");
      const icon = btn.querySelector(".faq-icon");
      if (icon) (icon as HTMLElement).style.transform = "rotate(0deg)";
    });
  }

  function openPanel(index: number) {
    closeAll();
    const panel = panelRefs.current[index];
    const btn   = btnRefs.current[index];
    if (!panel || !btn) return;
    panel.style.maxHeight = "500px";
    panel.style.opacity   = "1";
    btn.setAttribute("aria-expanded", "true");
    const icon = btn.querySelector(".faq-icon");
    if (icon) (icon as HTMLElement).style.transform = "rotate(180deg)";
    openIndexRef.current = index;
  }

  function handleClick(index: number) {
    if (openIndexRef.current === index) {
      closeAll();
      openIndexRef.current = null;
    } else {
      openPanel(index);
    }
  }

  return (
    <section
      id="faq"
      className="section-pad"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="text-center mb-12">
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold font-primary mb-4"
            style={{
              background: "rgba(108,58,250,0.12)",
              color: "var(--color-primary-light)",
              border: "1px solid rgba(108,58,250,0.3)",
            }}
          >
            FAQ
          </span>
          <h2
            id="faq-heading"
            className="text-3xl md:text-4xl font-bold font-primary mb-4"
          >
            Frequently asked{" "}
            <span className="gradient-text">questions</span>
          </h2>
          <p className="text-muted">
            Everything you need to know before you start.
          </p>
        </header>

        {/* Accordion — identical max-height pattern to FeaturesSection */}
        <div
          className="flex flex-col gap-3"
          role="list"
        >
          {FAQS.map(({ question, answer }, i) => (
            <article
              key={i}
              className="rounded-xl overflow-hidden border"
              role="listitem"
              style={{
                background: "rgba(15,22,41,0.6)",
                borderColor: "var(--color-border)",
              }}
            >
              <button
                id={`faq-btn-${i}`}
                ref={(el) => { btnRefs.current[i] = el; }}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                aria-expanded="false"
                aria-controls={`faq-panel-${i}`}
                onClick={() => handleClick(i)}
              >
                <span className="text-sm font-semibold font-primary text-text-main">
                  {question}
                </span>
                <svg
                  className="faq-icon flex-shrink-0 transition-transform duration-300"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  style={{ color: "var(--color-muted)" }}
                >
                  <path
                    d="M6 9l6 6 6-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              {/* Panel — max-height CSS transition, no JS height calculation */}
              <div
                id={`faq-panel-${i}`}
                ref={(el) => { panelRefs.current[i] = el; }}
                role="region"
                aria-labelledby={`faq-btn-${i}`}
                style={{
                  maxHeight: "0px",
                  opacity: "0",
                  overflow: "hidden",
                  transition: "max-height 300ms ease-in-out, opacity 300ms ease-in-out",
                }}
              >
                <div className="px-6 pb-5">
                  <p className="text-muted text-sm leading-relaxed">{answer}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Support CTA */}
        <p className="text-center text-muted text-sm mt-10">
          Still have questions?{" "}
          <a
            href="mailto:support@neuralflow.ai"
            className="font-semibold font-primary"
            style={{ color: "var(--color-primary-light)" }}
          >
            Contact our support team →
          </a>
        </p>
      </div>
    </section>
  );
}
