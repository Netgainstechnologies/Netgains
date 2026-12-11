import { Header } from '../components/shared/Header';
import { Footer } from '../components/shared/Footer';
import { Breadcrumb } from '../components/shared/Breadcrumb';
import { SEOHead } from '../components/shared/SEOHead';
import { MobileScrollWrapper } from '../components/shared/MobileScrollWrapper';
import { LandingQuickFinder } from '../components/landing/LandingQuickFinder';

interface QuickFinderPageProps {
  onNavigate?: (page: string) => void;
}

export function QuickFinderPage({ onNavigate }: QuickFinderPageProps) {
  return (
    <>
      <SEOHead
        title="Quick Finder - Find Your Perfect Solution | NetGains"
        description="Not sure which NetGains solution is right for you? Use our Quick Finder to discover the perfect product for your business needs."
        canonicalUrl="https://www.netgainstechnologies.com/quickfinder"
        robots="index, follow"
      />
      
      <MobileScrollWrapper
        header={<Header onNavigate={onNavigate} activeService="" />}
      >
        <div className="min-h-screen bg-white">
          {/* Breadcrumb Navigation */}
          <Breadcrumb 
            items={[
              { label: "Home", onClick: () => onNavigate?.('landing') },
              { label: "Quick Finder" }
            ]}
            onNavigate={onNavigate}
          />
          
          <main>
            <h1 className="sr-only">NetGains Solution Quick Finder</h1>
            <LandingQuickFinder onNavigate={onNavigate} />
          </main>
          
          <Footer onNavigate={onNavigate} />
        </div>
      </MobileScrollWrapper>
    </>
  );
}
