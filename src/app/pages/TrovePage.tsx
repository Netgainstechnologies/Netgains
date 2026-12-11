import { Header } from '../components/shared/Header';
import { Footer } from '../components/shared/Footer';
import { Breadcrumb } from '../components/shared/Breadcrumb';
import { MobileScrollWrapper } from '../components/shared/MobileScrollWrapper';
import { SEOHead } from '../components/shared/SEOHead';
import { TroveHero } from '../components/trove/TroveHero';
import { TroveStats } from '../components/trove/TroveStats';
import { TroveProblem } from '../components/trove/TroveProblem';
import { TroveFeatures } from '../components/trove/TroveFeatures';
import { TroveIntegrations } from '../components/trove/TroveIntegrations';
import { TroveComparison } from '../components/trove/TroveComparison';
import { TroveTestimonials } from '../components/trove/TroveTestimonials';
import { TroveCTA } from '../components/trove/TroveCTA';

interface TrovePageProps {
  onNavigate?: (page: string) => void;
  previousPage?: string;
}

export function TrovePage({ onNavigate, previousPage }: TrovePageProps) {
  const canonicalUrl = "https://www.netgainstechnologies.com/service/trove/";

  // SEO structured data for Trove email archiving service
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${canonicalUrl}#softwareapplication`,
    "name": "Trove Email Archiving",
    "url": canonicalUrl,
    "applicationCategory": "BusinessApplication",
    "provider": {
      "@id": "https://www.netgainstechnologies.com/#organization"
    },
    "description": "Enterprise email archiving powered by NetGains FlexCloud. Secure, searchable, and compliant email retention for legal discovery, regulatory compliance, and business continuity.",
    "featureList": [
      "Automatic Email Capture and Retention",
      "Instant Email Search in Milliseconds",
      "Encrypted Tamper-Proof Storage",
      "Legal Discovery Support",
      "Regulatory Compliance Tools",
      "Business Continuity Protection",
      "Unlimited Email Archiving",
      "Advanced Search and Filtering",
      "Retention Policy Management",
      "eDiscovery Export Capabilities"
    ],
    "applicationSubCategory": "Email Archiving and Compliance"
  };

  return (
    <>
      <SEOHead 
        title="Trove Email Archiving - Secure Compliance & Legal Discovery | NetGains"
        description="Enterprise email archiving powered by FlexCloud. Automatic email capture, instant search, encrypted tamper-proof storage for legal discovery and regulatory compliance. Free 30-day trial with unlimited archiving, no credit card required."
        keywords="email archiving, email archive solution, email retention, legal discovery, eDiscovery, regulatory compliance, business continuity, email compliance, cloud email archiving, enterprise email archive, secure email storage, tamper-proof archiving, email search, compliance archiving, GDPR email archiving, litigation support"
        canonicalUrl={canonicalUrl}
        ogType="website"
        ogImage="https://www.netgainstechnologies.com/og-trove.png"
        robots="index, follow"
        jsonLd={structuredData}
      />
      
      <MobileScrollWrapper
        header={
          <Header 
            activeService="Trove"
            onNavigate={onNavigate}
          />
        }
      >
        <div className="min-h-screen bg-white">
          {/* Breadcrumb Navigation */}
          <Breadcrumb 
            items={
              previousPage === 'quickfinder'
                ? [
                    { label: "Quick Finder", href: "quickfinder", onClick: () => onNavigate?.('quickfinder') },
                    { label: "Trove" }
                  ]
                : [
                    { label: "Services" },
                    { label: "Trove" }
                  ]
            }
            onNavigate={onNavigate}
          />
          
          {/* Main Content with semantic HTML */}
          <main role="main" aria-label="Trove Email Archiving Solutions">
            {/* Trove / Hero */}
            <section aria-label="Trove Email Archiving Introduction">
              <TroveHero onNavigate={onNavigate} />
            </section>
            
            {/* Trove / Stats */}
            <section aria-label="Email Archiving Statistics and Performance">
              <TroveStats />
            </section>
            
            {/* Trove / Problem */}
            <section aria-label="Email Archiving Challenges">
              <TroveProblem />
            </section>
            
            {/* Trove / Features */}
            <section aria-label="Trove Features and Capabilities">
              <TroveFeatures />
            </section>
            
            {/* Trove / Integrations */}
            <section aria-label="Email Platform Integrations">
              <TroveIntegrations />
            </section>
            
            {/* Trove / Comparison */}
            <section aria-label="Email Archiving Solution Comparison">
              <TroveComparison />
            </section>
            
            {/* Trove / Testimonials */}
            <section aria-label="Customer Success Stories">
              <TroveTestimonials />
            </section>
            
            {/* Trove / CTA */}
            <section aria-label="Start Free Trial">
              <TroveCTA onNavigate={onNavigate} />
            </section>
          </main>
          
          {/* Global Shared Footer */}
          <Footer onNavigate={onNavigate} />
        </div>
      </MobileScrollWrapper>
    </>
  );
}
