import { HeroDLP } from "../components/dlp/HeroDLP";
import { Stats } from "../components/dlp/Stats";
import { Problem } from "../components/dlp/Problem";
import { Features } from "../components/dlp/Features";
import { Integrations } from "../components/dlp/Integrations";
import { Comparison } from "../components/dlp/Comparison";
import { Testimonials } from "../components/dlp/Testimonials";
import { SpamFilteringAddOn } from "../components/dlp/SpamFilteringAddOn";
import { CTA } from "../components/dlp/CTA";
import { DevSettingsLink } from "../components/dlp/DevSettingsLink";
import { Header } from "../components/shared/Header";
import { Footer } from "../components/shared/Footer";
import { Breadcrumb } from "../components/shared/Breadcrumb";
import { AboutService } from "../components/shared/AboutService";
import { FAQ } from "../components/shared/FAQ";
import { MobileScrollWrapper } from "../components/shared/MobileScrollWrapper";
import { SEOHead } from "../components/shared/SEOHead";

interface DLPPageProps {
  onNavigate?: (page: string) => void;
  previousPage?: string;
}

export function DLPLandingPage({ onNavigate, previousPage }: DLPPageProps) {
  const faqItems = [
    {
      question: "How does Data Loss Prevention (DLP) protect sensitive information?",
      answer: "DLP protects sensitive information by monitoring all data in motion (email, file transfers), data at rest (stored files, databases), and data in use (applications, endpoints). Our platform uses content inspection, contextual analysis, and machine learning to identify sensitive data like credit card numbers, social security numbers, intellectual property, and confidential documents. When sensitive data is detected, DLP enforces policies by blocking transfers, encrypting content, alerting administrators, or quarantining files based on your configured rules."
    },
    {
      question: "Can DLP integrate with our existing Microsoft 365 and Google Workspace environments?",
      answer: "Yes, our DLP solution integrates natively with Microsoft 365 (Exchange Online, OneDrive, SharePoint, Teams) and Google Workspace (Gmail, Drive, Chat) through official APIs. Integration requires no changes to your existing infrastructure and works alongside built-in DLP features to provide enhanced protection. We also support on-premises Exchange, file servers, cloud storage (Dropbox, Box), and endpoint protection across Windows, macOS, and mobile devices."
    },
    {
      question: "What types of sensitive data can DLP detect and protect?",
      answer: "Our DLP platform detects structured data (credit cards, SSNs, passport numbers, bank accounts), semi-structured data (email addresses, phone numbers, IP addresses), and unstructured data (contracts, source code, financial reports, medical records). We provide pre-built policies for compliance frameworks including GDPR, HIPAA, PCI-DSS, SOX, and custom regex patterns for organization-specific data types. Machine learning capabilities detect sensitive content based on context and behavior patterns, not just keywords."
    },
    {
      question: "How does DLP handle false positives without disrupting business operations?",
      answer: "Our DLP solution minimizes false positives through multi-layered analysis combining pattern matching, contextual scanning, and machine learning. You can configure policies with flexible enforcement modes: monitor-only for learning, user education with justification prompts, manager approval workflows, or automatic blocking. The platform provides detailed reports showing why content was flagged, allowing administrators to fine-tune policies. User feedback loops continuously improve detection accuracy over time."
    },
    {
      question: "What compliance requirements does DLP help organizations meet?",
      answer: "Our DLP platform helps meet compliance requirements for GDPR (personal data protection), HIPAA (healthcare information), PCI-DSS (payment card data), SOX (financial records), GLBA (financial privacy), FERPA (education records), and industry-specific regulations. We provide pre-configured policy templates for each framework, automated compliance reporting, audit trails with chain of custody, data classification, and evidence collection for regulatory audits. Incident response workflows ensure proper handling of data breaches."
    },
    {
      question: "How quickly can DLP be deployed and what is the implementation process?",
      answer: "Cloud-based DLP deployment typically completes within 1-2 weeks including policy configuration and user training. Our implementation process includes: discovery phase to identify sensitive data locations, policy design based on business requirements, phased rollout starting with monitor-only mode, user education and training, and transition to enforcement mode. For hybrid environments with on-premises components, deployment may take 3-4 weeks. We provide dedicated implementation support and ongoing optimization services."
    }
  ];

  // SEO structured data for DLP service
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Data Loss Prevention (DLP)",
    "serviceType": "Data Loss Prevention & Email Security",
    "provider": {
      "@id": "https://www.netgainstechnologies.com/#organization"
    },
    "areaServed": {
      "@type": "Country",
      "name": "India"
    },
    "description": "Enterprise-grade Data Loss Prevention (DLP) solution powered by AI that protects sensitive information from unauthorized access, accidental sharing, and data breaches. Our DLP platform monitors data across email, cloud storage, endpoints, and applications with advanced machine learning, contextual analysis, and behavioral monitoring.",
    "additionalProperty": [
      {
        "@type": "PropertyValue",
        "name": "Detection Accuracy",
        "value": "99.9%"
      },
      {
        "@type": "PropertyValue",
        "name": "Scan Time",
        "value": "Less than 1ms"
      },
      {
        "@type": "PropertyValue",
        "name": "False Positive Rate",
        "value": "0.01%"
      },
      {
        "@type": "PropertyValue",
        "name": "Compliance",
        "value": "GDPR, HIPAA, PCI-DSS, SOC 2, ISO 27001"
      }
    ],
    "serviceOutput": "Protected sensitive data, compliance reporting, incident response",
    "termsOfService": "https://www.netgainstechnologies.com/terms/"
  };

  return (
    <>
      <SEOHead 
        title="AI-Powered Data Loss Prevention (DLP) - Protect Sensitive Data | NetGains"
        description="Enterprise DLP solution with 99.9% accuracy that prevents data leaks through email, cloud storage, and endpoints. AI-powered content inspection detects PII, PHI, PCI data and ensures GDPR, HIPAA, SOC 2, and ISO 27001 compliance. Request a free security assessment today."
        keywords="data loss prevention, DLP solution, email DLP, endpoint DLP, cloud DLP, prevent data leaks, data leak prevention, AI DLP, sensitive data protection, compliance automation, GDPR compliance, HIPAA compliance, PCI-DSS compliance, SOC 2, ISO 27001, email security, content inspection, data breach prevention, insider threat protection, information security"
        canonicalUrl="https://www.netgainstechnologies.com/dlp/"
        ogType="website"
        ogImage="https://www.netgainstechnologies.com/og-dlp.png"
        robots="index, follow"
        jsonLd={structuredData}
      />
      
      <MobileScrollWrapper
        header={
          <Header 
            activeService="Data Loss Prevention"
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
                    { label: "DLP" }
                  ]
                : previousPage === 'quickfinder'
                ? [
                    { label: "Quick Finder", href: "quickfinder", onClick: () => onNavigate?.('quickfinder') },
                    { label: "DLP" }
                  ]
                : [
                    { label: "Services" },
                    { label: "DLP" }
                  ]
            }
            onNavigate={onNavigate}
          />
          
          <main role="main" aria-label="Data Loss Prevention Solutions">
            {/* Hero Section - H1 */}
            <HeroDLP onNavigate={onNavigate} />

            {/* About This Service Section - H2 */}
            <section aria-label="About Data Loss Prevention">
              <AboutService
                title="What is Data Loss Prevention (DLP)?"
                description="Data Loss Prevention (DLP) is a comprehensive security solution that protects your organization's sensitive information from unauthorized access, accidental sharing, and data breaches. Our DLP platform monitors data across email, cloud storage, endpoints, and applications to detect and prevent the exposure of confidential information such as financial records, customer data, intellectual property, and personally identifiable information (PII). Unlike basic content filters, our DLP solution employs advanced machine learning, contextual analysis, and behavioral monitoring to identify sensitive data regardless of format or location. The platform enforces granular policies that can block, encrypt, quarantine, or alert on policy violations while maintaining detailed audit trails for compliance reporting. Whether you need to comply with GDPR, HIPAA, PCI-DSS, or protect trade secrets, our DLP solution provides the visibility and control necessary to safeguard your most valuable digital assets."
                keyPoints={[
                  "Multi-layered protection monitors data in motion (email, transfers), at rest (storage, databases), and in use (applications, endpoints) simultaneously",
                  "Advanced detection identifies structured data (SSN, credit cards), semi-structured data (emails, phone numbers), and unstructured content using ML",
                  "Native integration with Microsoft 365, Google Workspace, cloud storage providers, and on-premises infrastructure requires no architectural changes",
                  "Compliance automation for GDPR, HIPAA, PCI-DSS, SOX with pre-built policy templates, automated reporting, and audit trail generation",
                  "Flexible enforcement modes support monitor-only, user education, manager approval workflows, and automatic blocking based on risk levels",
                  "Real-time alerting and incident response workflows ensure immediate notification and proper handling of data loss events with detailed forensics"
                ]}
                accentColor="#0060b4"
              />
            </section>

            {/* Stats */}
            <section aria-label="DLP Statistics and Performance Metrics">
              <Stats />
            </section>

            {/* Problem Section - H2 */}
            <section aria-label="Data Security Challenges">
              <Problem />
            </section>

            {/* Features Section - H2 with H3 cards */}
            <section aria-label="DLP Features and Capabilities" id="features">
              <Features />
            </section>

            {/* Integrations Section - H2 */}
            <section aria-label="DLP Integrations">
              <Integrations />
            </section>

            {/* Comparison Section - H2 */}
            <section aria-label="DLP Solution Comparison">
              <Comparison />
            </section>

            {/* Testimonials Section - H2 */}
            <section aria-label="Customer Success Stories">
              <Testimonials />
            </section>

            {/* Additional Services */}
            <section aria-label="Complementary Security Services">
              <SpamFilteringAddOn onNavigate={onNavigate} />
            </section>

            {/* FAQ Section - H2 with H3 questions */}
            <section aria-label="Frequently Asked Questions">
              <FAQ
                title="Frequently Asked Questions"
                subtitle="Get answers to common questions about Data Loss Prevention"
                items={faqItems}
                accentColor="#0060b4"
                serviceId="dlp"
                onNavigate={onNavigate}
              />
            </section>

            {/* CTA Section */}
            <section aria-label="Get Started with DLP">
              <CTA onNavigate={onNavigate} />
            </section>
          </main>
          
          {/* Global Shared Footer */}
          <Footer onNavigate={onNavigate} />
        </div>
      </MobileScrollWrapper>
    </>
  );
}

// Export as DLPPage for App.tsx routing
export { DLPLandingPage as DLPPage };
