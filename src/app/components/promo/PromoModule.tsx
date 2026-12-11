// PromoModule - Main container for all promo sections
import PromoHero from "./PromoHero";
import PromoStats from "./PromoStats";
import PromoProblem from "./PromoProblem";
import PromoFeatures from "./PromoFeatures";
import PromoComparison from "./PromoComparison";
import PromoIntegrations from "./PromoIntegrations";
import PromoDataSovereignty from "./PromoDataSovereignty";
import PromoTestimonials from "./PromoTestimonials";
import PromoCTA from "./PromoCTA";

interface PromoModuleProps {
  onNavigate?: (page: string) => void;
}

export function PromoModule({ onNavigate }: PromoModuleProps) {
  return (
    <div className="min-h-screen bg-white">
      <section aria-label="M3C Promo Hero and Introduction">
        <PromoHero />
      </section>
      
      <section aria-label="Platform Statistics and Performance">
        <PromoStats />
      </section>
      
      <section aria-label="Email Marketing Challenges">
        <PromoProblem />
      </section>
      
      <section aria-label="M3C Promo Features and Capabilities">
        <PromoFeatures />
      </section>
      
      <section aria-label="Platform Comparison">
        <PromoComparison />
      </section>
      
      <section aria-label="Integration Options and SDKs">
        <PromoIntegrations />
      </section>
      
      <section aria-label="Data Sovereignty and Compliance">
        <PromoDataSovereignty />
      </section>
      
      <section aria-label="Customer Success Stories">
        <PromoTestimonials />
      </section>
      
      <section aria-label="Get Started with M3C Promo">
        <PromoCTA onNavigate={onNavigate} />
      </section>
    </div>
  );
}