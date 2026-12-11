import { Header } from "../components/shared/Header";
import { Footer } from "../components/shared/Footer";
import { Breadcrumb } from "../components/shared/Breadcrumb";
import { AboutService } from "../components/shared/AboutService";
import { FAQ } from "../components/shared/FAQ";
import { MobileScrollWrapper } from "../components/shared/MobileScrollWrapper";
import { GoogleWorkspaceHeroInteractive } from "../components/googleworkspace/GoogleWorkspaceHeroInteractive";
import { GoogleWorkspaceStatsInteractive } from "../components/googleworkspace/GoogleWorkspaceStatsInteractive";
import { GoogleWorkspaceWhyNetGains } from "../components/googleworkspace/GoogleWorkspaceWhyNetgains";
import { GoogleWorkspaceFeaturesInteractive } from "../components/googleworkspace/GoogleWorkspaceFeaturesInteractive";
import { GoogleWorkspaceMigration } from "../components/googleworkspace/GoogleWorkspaceMigration";
import { GoogleWorkspacePricingInteractive } from "../components/googleworkspace/GoogleWorkspacePricingInteractive";
import { GoogleWorkspaceComparison } from "../components/googleworkspace/GoogleWorkspaceComparison";
import { GoogleWorkspaceTestimonialsInteractive } from "../components/googleworkspace/GoogleWorkspaceTestimonialsInteractive";
import { GoogleWorkspaceCTA } from "../components/googleworkspace/GoogleWorkspaceCTA";
import { Helmet } from "react-helmet-async";
import { useEffect } from "react";

interface GoogleWorkspacePageProps {
  onNavigate?: (page: string) => void;
  previousPage?: string;
}

const canonicalUrl = "https://www.netgainstechnologies.com/service/google-workspace/";

const googleWorkspaceFaqs = [
  {
    question: "What makes NetGains Google Workspace different from buying directly from Google?",
    answer: "NetGains provides Google Workspace with Indian data residency, ensuring compliance with data localization laws and GDPR. We offer 24/7 local language support in English, Hindi, and regional languages, dedicated account management, and personalized onboarding. Our competitive pricing includes INR billing, local payment methods, and flexible contract terms. We also provide value-added services like advanced email security, backup solutions, migration assistance, and ongoing optimization that aren't available when purchasing directly from Google."
  },
  {
    question: "How long does Google Workspace migration take and is there downtime?",
    answer: "Most Google Workspace migrations complete within 1-2 weeks with zero downtime. We handle migrations from Microsoft 365, legacy Exchange servers, IMAP/POP3 systems, and other email platforms. Our process includes pre-migration planning, DNS configuration, mailbox migration, data verification, and user training. During migration, your existing email continues working normally. We typically perform the actual data transfer during off-peak hours to minimize any impact on productivity."
  },
  {
    question: "Which Google Workspace plan is right for our organization?",
    answer: "Business Starter provides essential apps like Gmail, Drive (30GB), Meet, and Calendar for small teams. Business Standard adds more storage (2TB), enhanced security, and professional video conferencing. Business Plus includes advanced security features, Vault for eDiscovery, and enhanced support. Enterprise plans offer unlimited storage, advanced compliance, security analytics, and custom solutions. Our team provides detailed assessment and recommendations based on your specific business needs, industry, and growth plans."
  },
  {
    question: "Is our data secure with Google Workspace and what compliance standards are supported?",
    answer: "Google Workspace provides enterprise-grade security including encryption at rest and in transit, two-factor authentication, advanced threat protection, and DLP. The platform complies with ISO 27001, SOC 2/3, GDPR, HIPAA, and PCI DSS standards. NetGains enhances security with additional email filtering, backup and archival solutions, security monitoring, and incident response support. Data is stored in Google's data centers with options for Indian data residency to meet local compliance requirements."
  },
  {
    question: "What support does NetGains provide with Google Workspace?",
    answer: "NetGains offers comprehensive support including 24/7 technical assistance via phone, email, and chat, dedicated account managers, regular health check reviews, proactive monitoring, user training programs, and quarterly business reviews. We provide faster response times than Google's direct support, with local language assistance and understanding of Indian business requirements. Our support team helps with configuration, troubleshooting, optimization, and ensuring your organization maximizes Google Workspace benefits."
  },
  {
    question: "Can Google Workspace integrate with our existing business applications?",
    answer: "Yes, Google Workspace integrates seamlessly with thousands of business applications through Google Workspace Marketplace and custom APIs. Native integrations include Salesforce, SAP, Microsoft applications, Slack, Zoom, Dropbox, and major CRM/ERP systems. Google Apps Script and API access enable custom integrations and workflow automation. Our team helps design and implement integrations connecting Google Workspace with your existing tools, databases, and business processes to create a unified digital workplace."
  }
];

export function GoogleWorkspacePage({ onNavigate, previousPage }: GoogleWorkspacePageProps) {

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  // Structured Data: FAQ Schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${canonicalUrl}#faq`,
    "mainEntity": googleWorkspaceFaqs.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  // Structured Data: Product Schema for Google Workspace Plans
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${canonicalUrl}#product`,
    "name": "Google Workspace",
    "description": "Get Gmail, Drive, Docs, Sheets, Meet, and more — all integrated seamlessly. Managed by NetGains with dedicated Indian support and data residency options.",
    "url": canonicalUrl,
    "image": "https://www.netgainstechnologies.com/og-image.png",
    "brand": {
      "@type": "Brand",
      "name": "Google Workspace"
    },
    "provider": {
      "@id": "https://www.netgainstechnologies.com/#organization"
    },
    "offers": [
      {
        "@type": "Offer",
        "name": "Google Workspace Business Starter",
        "seller": {
          "@id": "https://www.netgainstechnologies.com/#organization"
        }
      },
      {
        "@type": "Offer",
        "name": "Google Workspace Business Standard",
        "seller": {
          "@id": "https://www.netgainstechnologies.com/#organization"
        }
      },
      {
        "@type": "Offer",
        "name": "Google Workspace Business Plus",
        "seller": {
          "@id": "https://www.netgainstechnologies.com/#organization"
        }
      },
      {
        "@type": "Offer",
        "name": "Google Workspace Enterprise",
        "seller": {
          "@id": "https://www.netgainstechnologies.com/#organization"
        }
      }
    ]
  };

  return (
    <>
      {/* SEO Metadata */}
      <Helmet>
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Google Workspace India | Plans, Pricing & Local Support | NetGains" />
        <meta property="og:description" content="Authorized Google Cloud Partner in India. Secure Google Workspace with Indian data residency, 24/7 local support, INR billing, and zero-downtime migration." />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Google Workspace India | Plans, Pricing & Local Support | NetGains" />
        <meta name="twitter:description" content="Authorized Google Cloud Partner in India. Secure Google Workspace with Indian data residency, 24/7 local support, INR billing, and zero-downtime migration." />
        
        {/* Structured Data - FAQ Schema */}
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
        
        {/* Structured Data - Product Schema */}
        <script type="application/ld+json">
          {JSON.stringify(productSchema)}
        </script>
      </Helmet>

      <MobileScrollWrapper
        header={
          <Header 
            activeService="Google Workspace"
            onNavigate={onNavigate}
          />
        }
      >
        <div className="min-h-screen bg-white google-workspace-page">
          {/* Breadcrumb Navigation */}
          <Breadcrumb 
            items={
              previousPage === 'solutions'
                ? [
                    { label: "Solutions", href: "solutions", onClick: () => onNavigate?.('solutions') },
                    { label: "Google Workspace" }
                  ]
                : previousPage === 'quickfinder'
                ? [
                    { label: "Quick Finder", href: "quickfinder", onClick: () => onNavigate?.('quickfinder') },
                    { label: "Google Workspace" }
                  ]
                : [
                    { label: "Services" },
                    { label: "Google Workspace" }
                  ]
            }
            onNavigate={onNavigate}
          />

          {/* Hero Section - H1 */}
          <GoogleWorkspaceHeroInteractive onNavigate={onNavigate} />

          {/* About This Service Section - H2 */}
          <AboutService
            title="What is Google Workspace with NetGains?"
            description="Google Workspace with NetGains delivers the complete suite of Google's productivity and collaboration tools—including Gmail, Google Drive, Google Meet, Google Docs, Sheets, Slides, Calendar, and Chat—with Indian data residency, local language support, and comprehensive managed services. Unlike purchasing directly from Google, NetGains provides enhanced support with 24/7 assistance in English, Hindi, and regional languages, dedicated account management, and faster issue resolution. Our offering includes enterprise-grade email hosting with custom domain, unlimited cloud storage options, HD video conferencing, real-time document collaboration, and advanced security features. We handle complete migration from Microsoft 365, Exchange servers, or other email platforms with zero downtime, provide extensive user training, and offer ongoing optimization to ensure your team achieves maximum productivity. Whether you're a startup needing essential collaboration tools or an enterprise requiring advanced security, compliance, and admin controls, NetGains delivers Google Workspace with the reliability, support, and local expertise that growing businesses demand."
            keyPoints={[
              "Indian data residency options ensure compliance with data localization requirements, GDPR, and regulatory standards for Indian businesses",
              "Complete Google Workspace suite includes Gmail, Drive, Meet, Docs, Sheets, Slides, Calendar, Chat, and 100+ integrated apps",
              "Zero-downtime migration from Microsoft 365, Exchange servers, or any email platform with comprehensive training and change management",
              "24/7 local language support in English, Hindi, and regional languages with dedicated account managers and priority issue resolution",
              "Enterprise security features include 2FA, advanced threat protection, DLP, Vault for eDiscovery, mobile device management, and security monitoring",
              "Flexible pricing with INR billing, local payment methods, transparent costs, and no hidden fees—all updates and new features included"
            ]}
            accentColor="#4285f4"
          />

          {/* Stats Section */}
          <GoogleWorkspaceStatsInteractive />

          {/* Why NetGains Section - H2 */}
          <GoogleWorkspaceWhyNetGains />

          {/* Features Section - H2 with H3 cards */}
          <GoogleWorkspaceFeaturesInteractive />

          {/* Migration Section - H2 */}
          <GoogleWorkspaceMigration onNavigate={onNavigate} />

          {/* Pricing Section - H2 */}
          <section id="gws-pricing">
            <GoogleWorkspacePricingInteractive onNavigate={onNavigate} />
          </section>

          {/* Comparison Section - H2 */}
          <GoogleWorkspaceComparison />

          {/* Testimonials Section - H2 */}
          <GoogleWorkspaceTestimonialsInteractive />

          {/* FAQ Section - H2 with H3 questions */}
          <div hidden aria-hidden="true">
            {googleWorkspaceFaqs.map((item) => (
              <p key={item.question}>{item.answer}</p>
            ))}
          </div>
          <FAQ
            title="Frequently Asked Questions"
            subtitle="Get answers to common questions about Google Workspace with NetGains"
            items={googleWorkspaceFaqs}
            accentColor="#4285f4"
            serviceId="googleworkspace"
            onNavigate={onNavigate}
          />

          {/* CTA Section */}
          <GoogleWorkspaceCTA onNavigate={onNavigate} />

          {/* Global Footer */}
          <Footer onNavigate={onNavigate} />
        </div>
      </MobileScrollWrapper>
    </>
  );
}
