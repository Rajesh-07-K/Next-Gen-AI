"use client";

import { useState, useEffect } from "react";
import NeuralFlowLogo from "@/components/icons/NeuralFlowLogo";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Pricing",  href: "#pricing"  },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ",      href: "#faq"      },
];

export default function Navbar() {
  const [isOpen, setIsOpen]       = useState(false);
  const [scrolled, setScrolled]   = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border"
          : "border-b border-transparent"
      }`}
      style={{
        /* Pure CSS backdrop-filter only — no JS blur */
        backdropFilter: scrolled ? "blur(12px) saturate(180%)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(12px) saturate(180%)" : "none",
        backgroundColor: scrolled ? "rgba(8, 11, 20, 0.85)" : "transparent",
      }}
    >
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 animate-nav"
        aria-label="Main navigation"
      >
        {/* Brand */}
        <a href="#" className="flex-shrink-0" aria-label="NeuralFlow AI home">
          <NeuralFlowLogo />
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="text-muted hover:text-text-main text-sm font-medium transition-colors duration-200 font-primary"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#pricing"
            className="text-sm text-muted hover:text-text-main font-medium transition-colors duration-200"
          >
            Log in
          </a>
          <a
            href="#pricing"
            className="btn-primary text-sm"
            id="navbar-cta"
          >
            <span>Get Started Free</span>
          </a>
        </div>

        {/* Mobile hamburger — semantic button with aria-expanded */}
        <button
          id="mobile-menu-toggle"
          className="md:hidden flex flex-col gap-1.5 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span
            className={`block h-0.5 w-6 bg-current transition-transform duration-300 ${
              isOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-current transition-opacity duration-300 ${
              isOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-current transition-transform duration-300 ${
              isOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden transition-all duration-300 border-t border-border ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{ backgroundColor: "rgba(8, 11, 20, 0.97)" }}
        aria-hidden={!isOpen}
      >
        <nav aria-label="Mobile navigation" className="px-4 py-4 flex flex-col gap-4">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={closeMenu}
              className="text-muted hover:text-text-main font-medium text-base transition-colors"
            >
              {label}
            </a>
          ))}
          <a
            href="#pricing"
            onClick={closeMenu}
            className="btn-primary text-sm text-center mt-2"
          >
            <span>Get Started Free</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
