import { useState } from 'react';
import { BenefitsSection } from './components/BenefitsSection';
import { ComparisonSection } from './components/ComparisonSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { MaterialShowcase } from './components/MaterialShowcase';
import { Navbar } from './components/Navbar';
import { OfferModal } from './components/OfferModal';
import { OfferSummarySection } from './components/OfferSummarySection';
import { PricingSection } from './components/PricingSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ProductOffer } from './config/offers';
import { trackInitiateCheckout } from './utils/metaPixel';

export default function App() {
  const [selectedOffer, setSelectedOffer] = useState<ProductOffer | null>(null);

  const scrollToVersions = () => {
    const el = document.getElementById('versoes');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectOffer = (offer: ProductOffer) => {
    trackInitiateCheckout(offer);
    if (offer.checkoutUrl) {
      const anchor = document.createElement('a');
      anchor.href = offer.checkoutUrl;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.click();
      return;
    }
    setSelectedOffer(offer);
  };

  return (
    <div className="min-h-screen bg-[#F6FAFF] text-[#172554]">
      <Navbar onNavigateOffers={scrollToVersions} />
      <main>
        <HeroSection onExploreClick={scrollToVersions} />
        <MaterialShowcase />
        <BenefitsSection />
        <TestimonialsSection />
        <PricingSection onSelectOffer={handleSelectOffer} />
        <ComparisonSection />
        <HowItWorksSection />
        <OfferSummarySection onSelectOffer={handleSelectOffer} />
        <FaqSection />
        <FinalCtaAndFooter onSelectOffer={handleSelectOffer} />
      </main>
      <OfferModal offer={selectedOffer} onClose={() => setSelectedOffer(null)} />
    </div>
  );
}
