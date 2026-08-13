import { HeroSection } from './components/HeroSection';
import { TrustSection } from './components/TrustSection';
import { ProblemSection } from './components/ProblemSection';
import { FeaturesSection } from './components/FeaturesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { ImmersiveVaultSection } from './components/ImmersiveVaultSection';
import { SecuritySection } from './components/SecuritySection';
import { ProductDemoSection } from './components/ProductDemoSection';
import { DevicesSection } from './components/DevicesSection';
import { PasswordHealthSection } from './components/PasswordHealthSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="w-full min-h-screen bg-white text-[#192837] selection:bg-[#7342E2] selection:text-white">
      {/* 01 LOCKED HERO SECTION */}
      <HeroSection />

      {/* 02 INTERACTIVE TRUST SECTION */}
      <TrustSection />

      {/* 03 SCROLL-LINKED PROBLEM SECTION */}
      <ProblemSection />

      {/* 04 CORE FEATURES SECTION */}
      <FeaturesSection />

      {/* 05 HOW IT WORKS SECTION */}
      <HowItWorksSection />

      {/* 06 IMMERSIVE LOXEN VAULT SECTION */}
      <ImmersiveVaultSection />

      {/* 07 SECURITY CORE SECTION */}
      <SecuritySection />

      {/* 08 NEW PRODUCT DEMO SECTION */}
      <ProductDemoSection />

      {/* 09 DEVICES SECTION */}
      <DevicesSection />

      {/* 10 PASSWORD HEALTH DASHBOARD SECTION */}
      <PasswordHealthSection />

      {/* 11 TESTIMONIALS SECTION */}
      <TestimonialsSection />

      {/* 12 PRICING SECTION */}
      <PricingSection />

      {/* 13 FAQ SECTION */}
      <FaqSection />

      {/* 14 FINAL CTA SECTION */}
      <FinalCtaSection />

      {/* 15 FOOTER */}
      <Footer />
    </div>
  );
}
