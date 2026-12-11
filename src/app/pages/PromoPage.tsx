import { Header } from "../components/shared/Header";
import { Footer } from "../components/shared/Footer";
import { Breadcrumb } from '../components/shared/Breadcrumb';
import { MobileScrollWrapper } from '../components/shared/MobileScrollWrapper';
import { SEOHead } from '../components/shared/SEOHead';
import { PromoModule } from "../components/promo/PromoModule";

interface PromoPageProps {
  onNavigate?: (page: string) => void;
  previousPage?: string;
}

export function PromoPage({ onNavigate, previousPage }: PromoPageProps) {
  const canonicalUrl = "https://www.netgainstechnologies.com/service/m3c-promo/";

  // SEO structured data for M3C Promo service
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${canonicalUrl}#softwareapplication`,
    "name": "M3C Promo",
    "url": canonicalUrl,
    "applicationCategory": "DeveloperApplication",
    "provider": {
      "@id": "https://www.netgainstechnologies.com/#organization"
    },
    "description": "Complete guide to integrating M3C Promo's promotional email platform into your application. From API basics to advanced automation workflows.",
    "featureList": [
      "RESTful API Integration",
      "Real-time Webhooks",
      "Secure API Authentication",
      "Multi-language SDKs",
      "Email Campaign Management",
      "Advanced Automation Workflows",
      "A/B Testing",
      "Real-time Analytics",
      "Template Management",
      "Deliverability Optimization"
    ],
    "applicationSubCategory": "Email Marketing API"
  };

  return (
    <>
      <SEOHead 
        title="M3C Promo - Promotional Email API for Developers | NetGains"
        description="Developer-friendly promotional email platform with RESTful API, webhooks, and multi-language SDKs. Build powerful email campaigns with advanced automation, A/B testing, and real-time analytics. Complete integration guide and API documentation available."
        keywords="promotional email API, email marketing API, developer email platform, email campaign API, RESTful email API, email webhooks, email SDK, marketing automation API, bulk email API, transactional email API, email integration, campaign management API, email deliverability, email analytics API"
        canonicalUrl={canonicalUrl}
        ogType="website"
        ogImage="https://www.netgainstechnologies.com/og-m3c-promo.png"
        robots="index, follow"
        jsonLd={structuredData}
      />
      
      <MobileScrollWrapper
        header={
          <Header 
            activeService="Promo"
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
                    { label: "M3C Promo" }
                  ]
                : [
                    { label: "Services" },
                    { label: "M3C Promo" }
                  ]
            }
            onNavigate={onNavigate}
          />

          {/* Main Content with semantic HTML */}
          <main role="main" aria-label="M3C Promo Email API Platform">
            {/* Promo Module Content */}
            <PromoModule onNavigate={onNavigate} />
          </main>

          {/* Global Footer */}
          <Footer onNavigate={onNavigate} />
        </div>
      </MobileScrollWrapper>
    </>
  );
}
