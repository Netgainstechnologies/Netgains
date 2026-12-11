import { HeroESigner } from "../components/esigner/HeroESigner";
import { FeaturesESigner } from "../components/esigner/FeaturesESigner";
import { BenefitsESigner } from "../components/esigner/BenefitsESigner";
import { UseCasesESigner } from "../components/esigner/UseCasesESigner";
import { TrustBarESigner } from "../components/esigner/TrustBarESigner";
import { CTAESigner } from "../components/esigner/CTAESigner";
import { Header } from "../components/shared/Header";
import { Footer } from "../components/shared/Footer";
import { Breadcrumb } from "../components/shared/Breadcrumb";
import { AboutService } from "../components/shared/AboutService";
import { FAQ } from "../components/shared/FAQ";
import { SEOHead } from "../components/shared/SEOHead";
import { MobileScrollWrapper } from "../components/shared/MobileScrollWrapper";

interface ESignerPageProps {
  onNavigate?: (page: string) => void;
  previousPage?: string;
}

const canonicalUrl = "https://www.netgainstechnologies.com/service/esigner-net/";

export function ESignerPage({ onNavigate, previousPage }: ESignerPageProps) {
  const faqItems = [
    {
      question: "What types of digital certificates does eSigner.NET support?",
      answer: "eSigner.NET supports Class II and Class III digital certificates from all major certifying authorities including government-approved CAs. Our platform is compatible with certificates from NSE, BSE, MCX, NCDEX for trading operations, as well as standard X.509 certificates for general business use. The system supports both attached and detached signature formats, DSC (Digital Signature Certificate), and Aadhaar-based eSign for Indian regulatory compliance."
    },
    {
      question: "Can eSigner.NET handle high-volume document signing operations?",
      answer: "Yes, eSigner.NET is engineered for enterprise-scale operations, capable of processing up to 60,000 contracts per hour. Our platform supports batch processing, automated workflows, scheduled signing operations, and multi-document signing in a single operation. The system includes queue management, priority handling, and automatic retry mechanisms to ensure reliable high-volume document processing without bottlenecks or failures."
    },
    {
      question: "How does eSigner.NET ensure compliance with Indian regulations?",
      answer: "eSigner.NET is fully compliant with the Indian IT Act 2000, Indian Evidence Act, and Reserve Bank of India (RBI) guidelines for electronic signatures. Our platform provides legally valid digital signatures recognized by Indian courts and regulatory bodies. We maintain comprehensive audit trails, tamper-evident document sealing, timestamp services from licensed TSAs (Time Stamping Authorities), and support for Aadhaar-based eSign as mandated by various government departments."
    },
    {
      question: "What document formats can be signed using eSigner.NET?",
      answer: "eSigner.NET supports signing of PDF documents, plain text (TXT) files, HTML files, XML documents, and complete email messages with attachments. Our platform can sign and encrypt entire email bodies and all attached files simultaneously, ensuring end-to-end security. For PDF documents, we support both visible and invisible signatures, certification signatures, and approval signatures compliant with PDF/A archival standards."
    },
    {
      question: "Does eSigner.NET require Microsoft IIS or Outlook to function?",
      answer: "No, eSigner.NET operates independently with its own built-in SMTP gateway and does not depend on Microsoft IIS SMTP Service or Outlook installation. This architectural independence ensures greater reliability, easier deployment, and compatibility with any email infrastructure. Our platform can integrate with Exchange Server, Office 365, Google Workspace, or any standard SMTP mail server without additional software requirements."
    },
    {
      question: "How does eSigner.NET handle document archival and retrieval?",
      answer: "eSigner.NET includes a comprehensive built-in archival system that automatically stores signed documents with complete metadata, audit trails, and verification information. Our archival solution provides tamper-proof storage, advanced search capabilities, retention policy enforcement, and automated purging based on regulatory requirements. Documents can be retrieved instantly through web interface, API calls, or automated workflows with full chain-of-custody tracking for compliance and legal purposes."
    }
  ];

  // JSON-LD Structured Data
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${canonicalUrl}#softwareapplication`,
        "name": "eSigner.NET",
        "url": canonicalUrl,
        "applicationCategory": "BusinessApplication",
        "provider": {
          "@id": "https://www.netgainstechnologies.com/#organization"
        },
        "description": "NetGains eSigner.NET is a powerful web-based digital contract and mailing solution designed for seamless accessibility and high-volume processing.",
        "featureList": [
          "Class II and Class III digital certificate support",
          "60,000 contracts per hour processing capacity",
          "Independent SMTP gateway",
          "Bulk document signing and encryption",
          "Indian IT Act 2000 compliance",
          "Automated archival and audit trails"
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        "mainEntity": faqItems.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      }
    ]
  };

  return (
    <>
      <SEOHead
        title="eSigner.NET | High-Volume Digital Signature & Secure Mailing Platform"
        description="Automate high-volume digital contracts with eSigner.NET. Sign 60,000 docs/hour with Class III certificates, secure encryption, and independent SMTP delivery."
        keywords="digital signature, eSigner, Class III certificate, bulk document signing, Indian IT Act compliance, SMTP gateway, document encryption, high-volume signing, NSE BSE compliance, digital contract"
        canonicalUrl="https://www.netgainstechnologies.com/service/esigner-net/"
        robots="index, follow"
        jsonLd={structuredData}
      />
      
      <MobileScrollWrapper
        header={
          <Header 
            activeService="eSigner.NET"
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
                    { label: "ESigner" }
                  ]
                : previousPage === 'quickfinder'
                ? [
                    { label: "Quick Finder", href: "quickfinder", onClick: () => onNavigate?.('quickfinder') },
                    { label: "ESigner" }
                  ]
                : [
                    { label: "Services" },
                    { label: "ESigner" }
                  ]
            }
            onNavigate={onNavigate}
          />
          
          <main>
            {/* Hero Section - H1 */}
            <HeroESigner onNavigate={onNavigate} />

            {/* Trust Bar */}
            <TrustBarESigner />

            {/* About This Service Section - H2 */}
            <AboutService
              title="What is NetGains eSigner.NET Digital Signature Platform?"
              description="NetGains eSigner.NET is an enterprise digital signature and email security platform that enables organizations to sign, encrypt, and securely deliver thousands of documents and emails with legally valid digital signatures. Unlike basic e-signature tools that only provide click-to-sign functionality, eSigner.NET supports Class II and Class III digital certificates from government-approved certifying authorities, making it compliant with Indian IT Act 2000 and recognized by courts and regulatory bodies. Our platform is specifically designed for high-volume operations in banking, financial services, capital markets, and compliance-driven enterprises that need to process tens of thousands of contracts, agreements, and regulatory filings daily. eSigner.NET provides comprehensive document lifecycle management including signing, encryption, secure email delivery with its own SMTP gateway, automated archival, and audit trail generation. The platform supports PDF, TXT, HTML, and XML document formats, offers both attached and detached signature options, and includes advanced features like bulk signing, scheduled operations, delivery tracking, and web publishing for compliance requirements."
              keyPoints={[
                "Enterprise-scale digital signature processing handles up to 60,000 contracts per hour with batch operations, queue management, and automated workflows",
                "Full compliance with Indian IT Act 2000, IT Rules, and RBI guidelines with legally valid Class II/III digital certificates from approved certifying authorities",
                "Independent SMTP gateway for secure email delivery requires no dependency on Microsoft IIS SMTP Service or Outlook installation",
                "Comprehensive signing capabilities support PDF, TXT, HTML, XML formats with attached/detached signatures, email encryption, and multi-document processing",
                "Built-in archival system provides tamper-proof storage, advanced search, retention policy enforcement, and automated document retrieval with audit trails",
                "Capital market support for NSE, BSE, MCX, NCDEX certificate integration enables compliant trading operations and regulatory filing automation"
              ]}
              accentColor="#1E88C8"
            />

            {/* Features Section - H2 with H3 cards */}
            <FeaturesESigner />

            {/* Benefits Section - H2 */}
            <BenefitsESigner />

            {/* Use Cases Section - H2 */}
            <UseCasesESigner />

            {/* FAQ Section - H2 with H3 questions */}
            <div hidden aria-hidden="true">
              {faqItems.map((item) => (
                <p key={item.question}>{item.answer}</p>
              ))}
            </div>
            <FAQ
              title="Frequently Asked Questions"
              subtitle="Get answers to common questions about eSigner.NET Digital Signature Platform"
              items={faqItems}
              accentColor="#1E88C8"
              serviceId="esigner"
              onNavigate={onNavigate}
            />

            {/* CTA Section */}
            <CTAESigner onNavigate={onNavigate} />
          </main>
          
          {/* Global Shared Footer */}
          <Footer onNavigate={onNavigate} />
        </div>
      </MobileScrollWrapper>
    </>
  );
}
