import { Header } from '../components/shared/Header';
import { Footer } from '../components/shared/Footer';
import { Breadcrumb } from '../components/shared/Breadcrumb';
import { SEOHead } from '../components/shared/SEOHead';
import { MobileScrollWrapper } from '../components/shared/MobileScrollWrapper';
import { SolutionsHero } from '../components/solutions/SolutionsHero';
import { SolutionsServices } from '../components/solutions/SolutionsServices';
import { SolutionsByIndustry } from '../components/solutions/SolutionsByIndustry';
import { SolutionsByUseCase } from '../components/solutions/SolutionsByUseCase';
import { SolutionsComparison } from '../components/solutions/SolutionsComparison';
import { SolutionsJourney } from '../components/solutions/SolutionsJourney';
import { SolutionsCTA } from '../components/solutions/SolutionsCTA';

interface SolutionsPageProps {
  onNavigate?: (page: string) => void;
}

export function SolutionsPage({ onNavigate }: SolutionsPageProps) {
  return (
    <>
      <SEOHead
        title="Solutions - NetGains Cloud Solutions for Every Business"
        description="Discover tailored cloud solutions for your industry. From healthcare to finance, education to e-commerce - NetGains delivers enterprise-grade solutions that drive business success."
        canonicalUrl="https://www.netgainstechnologies.com/solutions"
        robots="index, follow"
      />
      
      <MobileScrollWrapper
        header={<Header onNavigate={onNavigate} />}
      >
        <div className="min-h-screen bg-white">
          {/* Breadcrumb Navigation */}
          <Breadcrumb 
            items={[
              { label: "Home", onClick: () => onNavigate?.('landing') },
              { label: "Solutions" }
            ]}
            onNavigate={onNavigate}
          />
          
          <main>
            {/* Hero Section */}
            <SolutionsHero onNavigate={onNavigate} />
            
            {/* Services Overview */}
            <SolutionsServices onNavigate={onNavigate} />
            
            {/* Solutions by Industry */}
            <SolutionsByIndustry onNavigate={onNavigate} />
            
            {/* Solutions by Use Case */}
            <SolutionsByUseCase onNavigate={onNavigate} />
            
            {/* Customer Journey */}
            <SolutionsJourney />
            
            {/* Comparison Table */}
            <SolutionsComparison />
            
            {/* CTA Section */}
            <SolutionsCTA onNavigate={onNavigate} />
          </main>
          
          <Footer onNavigate={onNavigate} />
        </div>
      </MobileScrollWrapper>
    </>
  );
}