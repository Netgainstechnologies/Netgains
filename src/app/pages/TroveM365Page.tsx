import { Header } from '../components/shared/Header';
import { Footer } from '../components/shared/Footer';
import { Breadcrumb } from '../components/shared/Breadcrumb';
import { SEOHead } from '../components/shared/SEOHead';
import { MobileScrollWrapper } from '../components/shared/MobileScrollWrapper';
import { HeroTrove365 } from '../components/trove-365/HeroTrove365';
import { OutageAccessAnswer } from '../components/trove-365/OutageAccessAnswer';
import { ProblemSection } from '../components/trove-365/ProblemSection';
import { SolutionOverview } from '../components/trove-365/SolutionOverview';
import { FeatureBentoGrid } from '../components/trove-365/FeatureBentoGrid';
import { AIIntelligenceSection } from '../components/trove-365/AIIntelligenceSection';
import { DeploymentOptions } from '../components/trove-365/DeploymentOptions';
//import { UseCases } from '../components/trove-officeconnect/UseCases';
//import { ROICalculator } from '../components/trove-officeconnect/ROICalculator';
import { PricingSection } from '../components/trove-365/PricingSection';
//import { CustomerSuccessStories } from '../components/trove-officeconnect/CustomerSuccessStories';
import { SecurityCompliance } from '../components/trove-365/SecurityCompliance';
import { FAQSection, troveM365Faqs } from '../components/trove-365/FAQSection';
import { GetStartedCTA } from '../components/trove-365/GetStartedCTA';
import { TechnicalSpecsFooter } from '../components/trove-365/TechnicalSpecsFooter';

interface TroveM365PageProps {
  onNavigate?: (page: string) => void;
  previousPage?: string;
}

export function TroveM365Page({ onNavigate, previousPage }: TroveM365PageProps) {
  const canonicalUrl = 'https://www.netgainstechnologies.com/service/trove-m365/';
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${canonicalUrl}#softwareapplication`,
        name: 'Trove.M365',
        url: canonicalUrl,
        description:
          'Intelligent secondary archiving for Microsoft 365 that keeps historical data accessible while helping control storage growth and strengthen governance.',
        applicationCategory: 'Email Archiving Software',
        provider: {
          '@id': 'https://www.netgainstechnologies.com/#organization',
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        mainEntity: troveM365Faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <SEOHead
        title="Trove.M365 - Enterprise Microsoft 365 Archiving with AI Intelligence"
        description="Transform email management with AI-powered archiving. Reduce Microsoft 365 costs, automate compliance, and unlock intelligent search with Trove.M365 platform."
        canonicalUrl="https://www.netgainstechnologies.com/service/trove-m365"
        robots="index, follow"
        jsonLd={structuredData}
      />
      
      <MobileScrollWrapper
        header={<Header activeService="Trove.M365" onNavigate={onNavigate} />}
      >
        <div className="min-h-screen bg-white">
          {/* Breadcrumb Navigation */}
          <Breadcrumb 
            items={
              previousPage === 'solutions'
                ? [
                    { label: "Solutions", href: "solutions", onClick: () => onNavigate?.('solutions') },
                    { label: "Trove.M365" }
                  ]
                : previousPage === 'quickfinder'
                ? [
                    { label: "Quick Finder", href: "quickfinder", onClick: () => onNavigate?.('quickfinder') },
                    { label: "Trove.M365" }
                  ]
                : [
                    { label: "Services" },
                    { label: "Trove.M365" }
                  ]
            }
            onNavigate={onNavigate}
          />
          
          <main>
            {/* 1. Hero Section */}
            <HeroTrove365 onNavigate={onNavigate} />

            {/* Direct answer for Exchange Online disruption access */}
            <OutageAccessAnswer onNavigate={onNavigate} />
            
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
            {/* <UseCases /> */}
            
            {/* 8. ROI Calculator */}
            {/* <ROICalculator /> */}
            
            {/* 9. Pricing Section */}
            <PricingSection onNavigate={onNavigate} />
            
            {/* 10. Customer Success Stories */}
            {/* <CustomerSuccessStories /> */}
            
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
