import { Header } from "../components/shared/Header";
import { Footer } from "../components/shared/Footer";
import { Breadcrumb } from "../components/shared/Breadcrumb";
import { MobileScrollWrapper } from "../components/shared/MobileScrollWrapper";
import { SEOHead } from "../components/shared/SEOHead";
import { SmartHybridHero } from "../components/smarthybrid/SmartHybridHero";
import { SmartHybridStats } from "../components/smarthybrid/SmartHybridStats";
import { SmartHybridFeatures } from "../components/smarthybrid/SmartHybridFeatures";
import { SmartHybridHowItWorks } from "../components/smarthybrid/SmartHybridHowItWorks";
import { SmartHybridPlatformToggle } from "../components/smarthybrid/SmartHybridPlatformToggle";
import { SmartHybridPricing } from "../components/smarthybrid/SmartHybridPricing";
import { SmartHybridComparison } from "../components/smarthybrid/SmartHybridComparison";
import { SmartHybridTestimonials } from "../components/smarthybrid/SmartHybridTestimonials";
import { SmartHybridFAQ, smartHybridFaqs } from "../components/smarthybrid/SmartHybridFAQ";
import { SmartHybridCTA } from "../components/smarthybrid/SmartHybridCTA";

interface SmartHybridPageProps {
  onNavigate?: (page: string) => void;
  previousPage?: string;
}

const canonicalUrl = "https://www.netgainstechnologies.com/service/smarthybrid/";

export function SmartHybridPage({ onNavigate, previousPage }: SmartHybridPageProps) {
  // SEO structured data for SmartHybrid service
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${canonicalUrl}#service`,
        "name": "SmartHybrid",
        "url": canonicalUrl,
        "serviceType": "Hybrid email platform integration",
        "provider": {
          "@id": "https://www.netgainstechnologies.com/#organization"
        },
        "description": "Give power users premium mailboxes. Keep everyone else efficient with OfficeConnect — one domain, one admin panel, smarter licensing."
      },
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        "mainEntity": smartHybridFaqs.map((item) => ({
          "@type": "Question",
          "name": item.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": item.answer
          }
        }))
      }
    ]
  };

  return (
    <>
      <SEOHead 
        title="SmartHybrid - Cost-Effective Hybrid Email for Microsoft 365 & Google Workspace | NetGains"
        description="SmartHybrid integrates seamlessly with Microsoft 365 and Google Workspace, reducing email licensing costs by up to 60%. Give power users premium mailboxes while keeping other employees on efficient OfficeConnect. One domain, one admin panel, smarter licensing. Book a free demo today."
        keywords="smart hybrid email, hybrid email solution, microsoft 365 hybrid, google workspace hybrid, email cost optimization, reduce microsoft 365 costs, reduce google workspace costs, hybrid mailbox solution, enterprise email integration, cost-effective email, mixed email environment, email license optimization, office 365 alternative, workspace alternative, unified email management"
        canonicalUrl="https://www.netgainstechnologies.com/service/smarthybrid"
        ogType="website"
        ogImage="https://www.netgainstechnologies.com/og-smarthybrid.png"
        robots="index, follow"
        jsonLd={structuredData}
      />
      
      <MobileScrollWrapper
        header={
          <Header 
            activeService="SmartHybrid"
            onNavigate={onNavigate}
          />
        }
      >
        <div className="min-h-screen bg-white">
          {/* Breadcrumb Navigation */}
          <Breadcrumb 
            items={
              previousPage === 'solutions'
                ? [
                    { label: "Solutions", href: "solutions", onClick: () => onNavigate?.('solutions') },
                    { label: "SmartHybrid" }
                  ]
                : previousPage === 'quickfinder'
                ? [
                    { label: "Quick Finder", href: "quickfinder", onClick: () => onNavigate?.('quickfinder') },
                    { label: "SmartHybrid" }
                  ]
                : [
                    { label: "Services" },
                    { label: "SmartHybrid" }
                  ]
            }
            onNavigate={onNavigate}
          />

          {/* Main Content with semantic HTML */}
          <main role="main" aria-label="SmartHybrid Hybrid Email Platform">
            {/* Page Sections */}
            <SmartHybridHero onNavigate={onNavigate} />
            
            <section aria-label="SmartHybrid Statistics and Benefits">
              <SmartHybridStats />
            </section>
            
            <section aria-label="SmartHybrid Key Features">
              <SmartHybridFeatures />
            </section>
            
            <section aria-label="How SmartHybrid Works">
              <SmartHybridHowItWorks />
            </section>
            
            <section aria-label="Platform Integration Options">
              <SmartHybridPlatformToggle onNavigate={onNavigate} />
            </section>
            
            <section aria-label="SmartHybrid Pricing and Savings" id="pricing">
              <SmartHybridPricing />
            </section>
            
            <section aria-label="Platform Comparison">
              <SmartHybridComparison />
            </section>
            
            <section aria-label="Customer Testimonials and Success Stories">
              <SmartHybridTestimonials />
            </section>
            
            <section aria-label="Frequently Asked Questions">
              <div hidden aria-hidden="true">
                {smartHybridFaqs.map((item) => (
                  <p key={item.question}>{item.answer}</p>
                ))}
              </div>
              <SmartHybridFAQ onNavigate={onNavigate} />
            </section>
            
            <section aria-label="Get Started with SmartHybrid">
              <SmartHybridCTA />
            </section>
          </main>

          {/* Global Footer */}
          <Footer onNavigate={onNavigate} />
        </div>
      </MobileScrollWrapper>
    </>
  );
}
