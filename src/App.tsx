import { BenefitsSection } from './components/BenefitsSection';
import { ComparisonSection } from './components/ComparisonSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { MaterialShowcase } from './components/MaterialShowcase';
import { Navbar } from './components/Navbar';
import { OfferSummarySection } from './components/OfferSummarySection';
import { PricingSection } from './components/PricingSection';
import { TestimonialsSection } from './components/TestimonialsSection';

export default function App() {
  const scrollToVersions = () => {
    const el = document.getElementById('versoes');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F6FAFF] text-[#172554]">
      <Navbar onNavigateOffers={scrollToVersions} />
      <main>
        <HeroSection onExploreClick={scrollToVersions} />
        <MaterialShowcase />
        <BenefitsSection />
        <TestimonialsSection />
        <PricingSection />
        <ComparisonSection />
        <HowItWorksSection />
        <OfferSummarySection />
        <FaqSection />
        <FinalCtaAndFooter />
      </main>
    </div>
  );
}
