import Navbar             from "@/components/Navbar";
import HeroSection        from "@/components/HeroSection";
import SocialProof        from "@/components/SocialProof";
import FeaturesSection    from "@/components/FeaturesSection";
import PricingSection     from "@/components/PricingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection         from "@/components/FAQSection";
import CTASection         from "@/components/CTASection";
import Footer             from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      {/* Primary site navigation */}
      <header role="banner">
        <Navbar />
      </header>

      {/* Page content */}
      <main id="main-content" tabIndex={-1}>
        {/* Hero */}
        <HeroSection />

        {/* Social proof — logos + stats */}
        <SocialProof />

        {/* Platform features — Bento / Accordion */}
        <FeaturesSection />

        {/* Pricing matrix */}
        <PricingSection />

        {/* Customer testimonials */}
        <TestimonialsSection />

        {/* FAQ */}
        <FAQSection />

        {/* Final CTA with email capture */}
        <CTASection />
      </main>

      {/* Site footer */}
      <Footer />
    </>
  );
}
