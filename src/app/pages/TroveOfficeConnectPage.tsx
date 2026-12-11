import { Header } from '../components/shared/Header';
import { Footer } from '../components/shared/Footer';
import { Breadcrumb } from '../components/shared/Breadcrumb';
import { SEOHead } from '../components/shared/SEOHead';
import { MobileScrollWrapper } from '../components/shared/MobileScrollWrapper';
import { HeroTroveOfficeConnect } from '../components/trove-officeconnect/HeroTroveOfficeConnect';
import { ProblemSection } from '../components/trove-officeconnect/ProblemSection';
import { SolutionOverview } from '../components/trove-officeconnect/SolutionOverview';
import { FeatureBentoGrid } from '../components/trove-officeconnect/FeatureBentoGrid';
import { AIIntelligenceSection } from '../components/trove-officeconnect/AIIntelligenceSection';
import { DeploymentOptions } from '../components/trove-officeconnect/DeploymentOptions';
import { UseCases } from '../components/trove-officeconnect/UseCases';
import { ROICalculator } from '../components/trove-officeconnect/ROICalculator';
import { PricingSection } from '../components/trove-officeconnect/PricingSection';
import { CustomerSuccessStories } from '../components/trove-officeconnect/CustomerSuccessStories';
import { SecurityCompliance } from '../components/trove-officeconnect/SecurityCompliance';
import { FAQSection } from '../components/trove-officeconnect/FAQSection';
import { GetStartedCTA } from '../components/trove-officeconnect/GetStartedCTA';
import { TechnicalSpecsFooter } from '../components/trove-officeconnect/TechnicalSpecsFooter';

interface TroveOfficeConnectPageProps {
  onNavigate?: (page: string) => void;
  previousPage?: string;
}

export function TroveOfficeConnectPage({ onNavigate, previousPage }: TroveOfficeConnectPageProps) {
  return (
    <>
      <SEOHead
        title="Trove.M365 Archive - Enterprise Microsoft 365 Archiving with AI Intelligence"
        description="Transform email management with AI-powered archiving. Reduce Microsoft 365 costs, automate compliance, and unlock intelligent search with Trove.M365 Archive platform."
      />
      
      <MobileScrollWrapper
        header={<Header activeService="Trove.M365 Archive" onNavigate={onNavigate} />}
      >
        <div className="min-h-screen bg-white">
          {/* Breadcrumb Navigation */}
          <Breadcrumb 
            items={
              previousPage === 'solutions'
                ? [
                    { label: "Solutions", href: "solutions", onClick: () => onNavigate?.('solutions') },
                    { label: "Trove.M365 Archive" }
                  ]
                : previousPage === 'quickfinder'
                ? [
                    { label: "Quick Finder", href: "quickfinder", onClick: () => onNavigate?.('quickfinder') },
                    { label: "Trove.M365 Archive" }
                  ]
                : [
                    { label: "Services" },
                    { label: "Trove.M365 Archive" }
                  ]
            }
            onNavigate={onNavigate}
          />
          
          <main>
            {/* 1. Hero Section */}
            <HeroTroveOfficeConnect onNavigate={onNavigate} />
            
            {/* 2. Problem Section */}
            <ProblemSection />
            
            {/* 3. Solution Overview */}
            <SolutionOverview />
            
            {/* 4. Feature Bento Grid (93 Features) */}
            <FeatureBentoGrid />
            
            {/* 5. AI Intelligence Deep-Dive */}
            <AIIntelligenceSection />
            
            {/* 6. Deployment Options */}
            <DeploymentOptions />
            
            {/* 7. Use Cases */}
            <UseCases />
            
            {/* 8. ROI Calculator */}
            <ROICalculator />
            
            {/* 9. Pricing Section */}
            <PricingSection onNavigate={onNavigate} />
            
            {/* 10. Customer Success Stories */}
            <CustomerSuccessStories />
            
            {/* 11. Security & Compliance */}
            <SecurityCompliance />
            
            {/* 12. Technical Specs Footer */}
            <TechnicalSpecsFooter />
            
            {/* 13. FAQ Section */}
            <FAQSection onNavigate={onNavigate} />
            
            {/* 14. Get Started CTA */}
            <GetStartedCTA onNavigate={onNavigate} />
          </main>
          
          <Footer onNavigate={onNavigate} />
        </div>
      </MobileScrollWrapper>
    </>
  );
}