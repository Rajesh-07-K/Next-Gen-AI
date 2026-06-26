"use client";

import HeroIllustration from "@/components/icons/HeroIllustration";
import ThreeJsBackground from "./ThreeJsBackground";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 bg-mesh overflow-hidden"
      aria-labelledby="hero-headline"
    >
      {/* 3D Background */}
      <ThreeJsBackground />

      {/* Decorative background orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(108,58,250,0.15) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(0,212,255,0.1) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[80vh]">
          
          {/* Left — massive copy (7 cols) */}
          <div className="flex flex-col gap-8 lg:col-span-7 pt-12 lg:pt-0">
            {/* Trust badge */}
            <div className="inline-flex items-center gap-3 self-start animate-nav">
              <span
                className="px-4 py-1.5 rounded-full text-sm font-bold border font-primary tracking-wide uppercase"
                style={{
                  background: "rgba(108,58,250,0.1)",
                  borderColor: "rgba(108,58,250,0.3)",
                  color: "var(--color-primary-light)",
                }}
              >
                ✦ NeuralFlow AI 2.0
              </span>
              <span className="text-sm font-medium text-muted">
                Public Beta Live
              </span>
            </div>

            {/* Massive Headline */}
            <h1
              id="hero-headline"
              className="text-[clamp(3.5rem,8vw,6.5rem)] font-black leading-[0.95] tracking-tighter font-primary animate-hero"
            >
              Beyond Automation.{" "}
              <br className="hidden md:block" />
              <span className="gradient-text-hero animate-gradient inline-block mt-2">
                Pure Intelligence.
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-xl sm:text-2xl text-muted max-w-2xl leading-relaxed animate-feature-1 font-medium">
              We don&apos;t just connect your tools. We build self-healing, autonomous neural pipelines that eliminate <strong className="text-text-main">90%</strong> of manual operations.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-5 animate-feature-2 mt-4">
              <a
                href="#pricing"
                id="hero-cta-primary"
                className="btn-primary text-lg text-center px-8 py-4"
              >
                <span>Deploy Neural Core</span>
              </a>
              <a
                href="#features"
                id="hero-cta-secondary"
                className="btn-outline text-lg text-center px-8 py-4 flex items-center justify-center gap-2"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-label="Play demo video" role="img">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M10 8.5l5 3.5-5 3.5V8.5z" fill="currentColor"/>
                </svg>
                View Architecture
              </a>
            </div>

            {/* Social proof micro-strip */}
            <div className="flex items-center gap-4 mt-6 animate-feature-3">
              <div className="flex -space-x-3" aria-label="Customer avatars">
                {["#8A63FB","#00D4FF","#FF6B6B","#22c55e","#6C3AFA"].map((color, i) => (
                  <span
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-bg flex items-center justify-center text-xs font-bold"
                    style={{ background: color }}
                  />
                ))}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-text-main">Trusted by 5,000+ engineers</span>
                <span className="text-xs text-muted">from top tier tech companies</span>
              </div>
            </div>
          </div>

          {/* Right — Abstract Art & Illustration (5 cols) */}
          <div className="relative lg:col-span-5 flex justify-center lg:justify-end animate-feature-4">
            <div className="relative w-full max-w-lg aspect-[4/5] rounded-[2rem] overflow-hidden border border-border/50 card-glass shadow-2xl group">
              {/* Abstract Generated Image Background */}
              <Image 
                src="/abstract-art.png" 
                alt="Abstract futuristic UI" 
                fill 
                className="object-cover opacity-60 mix-blend-screen transition-transform duration-700 group-hover:scale-105"
                priority
              />
              
              {/* Glass Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent opacity-80" />
              
              {/* Floating UI Elements / SVGs */}
              <div className="absolute inset-0 flex items-center justify-center p-8 animate-float">
                <HeroIllustration />
              </div>
              
              {/* Decorative data nodes */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-surface/80 backdrop-blur-md border border-border flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold text-muted uppercase tracking-widest">System Status</span>
                  <span className="text-sm font-bold text-success flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                    Neural Core Online
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black font-primary text-text-main">99.99%</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
