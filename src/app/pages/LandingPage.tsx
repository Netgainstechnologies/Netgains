import { Header } from '../components/shared/Header';
import { Footer } from '../components/shared/Footer';
import { Breadcrumb } from '../components/shared/Breadcrumb';
import { SEOHead } from '../components/shared/SEOHead';
import { MobileScrollWrapper } from '../components/shared/MobileScrollWrapper';
import { LandingHero } from '../components/landing/LandingHero';
import { LandingStats } from '../components/landing/LandingStats';
import { LandingValueProposition } from '../components/landing/LandingValueProposition';
import { LandingServices } from '../components/landing/LandingServices';
import { LandingFeaturedProducts } from '../components/landing/LandingFeaturedProducts';
import { LandingInnovations } from '../components/landing/LandingInnovations';
import { LandingWhyChoose } from '../components/landing/LandingWhyChoose';
import { LandingTrustCompliance } from '../components/landing/LandingTrustCompliance';
import { LandingTestimonials } from '../components/landing/LandingTestimonials';
import { LandingInsights } from '../components/landing/LandingInsights';
import { LandingCTA } from '../components/landing/LandingCTA';
import { FloatingQuickFinder } from '../components/landing/FloatingQuickFinder';

interface LandingPageProps {
  onNavigate?: (page: string) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <>
      <SEOHead
        title="NetGains - Enterprise SaaS Offerings for Modern Business"
        description="Empowering businesses with cutting-edge cloud solutions. From email services to security, infrastructure, and compliance - all hosted in India with 24/7 support."
        canonicalUrl="https://www.netgainstechnologies.com/"
        robots="index, follow"
      />
      
      <MobileScrollWrapper
        header={<Header onNavigate={onNavigate} activeService="" />}
      >
        <div className="bg-white">
          <main>
            {/* Hero Section */}
            <LandingHero onNavigate={onNavigate} />
            
            {/* Stats Section */}
            <LandingStats />
            
            {/* Value Proposition Section */}
            <LandingValueProposition onNavigate={onNavigate} />
            
            {/* Services Section */}
            <LandingServices onNavigate={onNavigate} />
            
            {/* Featured Products Section */}
            <LandingFeaturedProducts onNavigate={onNavigate} />
            
            {/* Innovations Section */}
            <LandingInnovations onNavigate={onNavigate} />
            
            {/* Why Choose Us Section */}
            <LandingWhyChoose />
            
            {/* Trust & Compliance Section */}
            <LandingTrustCompliance />
            
            {/* Testimonials Section */}
            <LandingTestimonials />
            
            {/* Insights Section */}
            <LandingInsights onNavigate={onNavigate} />
            
            {/* CTA Section */}
            <LandingCTA onNavigate={onNavigate} />
            
            {/* Floating Quick Finder */}
            <FloatingQuickFinder onNavigate={onNavigate} />
          </main>
          
          <Footer onNavigate={onNavigate} />
        </div>
      </MobileScrollWrapper>
    </>
  );
}