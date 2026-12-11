import { Header } from "../components/shared/Header";
import { Footer } from "../components/shared/Footer";
import { Breadcrumb } from "../components/shared/Breadcrumb";
import { AboutService } from "../components/shared/AboutService";
import { FAQ } from "../components/shared/FAQ";
import { MobileScrollWrapper } from "../components/shared/MobileScrollWrapper";
import { Hero } from "../components/spamfence/Hero";
import { Stats } from "../components/spamfence/Stats";
import { Problem } from "../components/spamfence/Problem";
import { Features } from "../components/spamfence/Features";
import { EmailSecurityDiagram } from "../components/spamfence/EmailSecurityDiagram";
import { Integrations } from "../components/spamfence/Integrations";
import { Pricing } from "../components/spamfence/Pricing";
import { Comparison } from "../components/spamfence/Comparison";
import { Testimonials } from "../components/spamfence/Testimonials";
import { CTA } from "../components/spamfence/CTA";
import { SEOHead } from "../components/shared/SEOHead";

interface SpamFencePageProps {
  onNavigate?: (page: string) => void;
  previousPage?: string;
}

export function SpamFencePage({ onNavigate, previousPage }: SpamFencePageProps) {
  const faqItems = [
    {
      question: "How does SpamFence differ from traditional email filters?",
      answer: "SpamFence goes beyond signature-based detection by using AI-powered behavioral analysis. While traditional filters rely on known threat patterns, SpamFence identifies compromised SaaS accounts, detects phishing attempts in real-time, and adapts to new attack vectors automatically. Our system analyzes sender behavior, email content, and contextual signals to catch sophisticated threats that bypass conventional filters."
    },
    {
      question: "Can SpamFence integrate with our existing email infrastructure?",
      answer: "Yes, SpamFence seamlessly integrates with Microsoft 365, Google Workspace, Zimbra, and any SMTP/POP3 compliant mail server. Implementation requires no MX record changes or user reconfiguration, ensuring zero disruption to your operations. Our team provides full deployment support and typically completes setup within 24-48 hours."
    },
    {
      question: "What compliance standards does SpamFence support?",
      answer: "SpamFence is fully compliant with SOC 2, GDPR, HIPAA, and ISO 27001 standards. We provide detailed compliance reports, audit trails, and data residency options to meet regulatory requirements. Our platform includes automated compliance monitoring and documentation generation for streamlined audit processes."
    },
    {
      question: "How quickly can SpamFence detect and block threats?",
      answer: "SpamFence operates in real-time, analyzing and filtering threats as emails arrive. Our AI engine processes messages in milliseconds, blocking malicious content before it reaches user inboxes. The system continuously learns from new threats, updating protection automatically without manual intervention or signature updates."
    },
    {
      question: "What level of support is included with SpamFence?",
      answer: "All SpamFence subscriptions include 24/7 enterprise support with dedicated security engineers, regular threat intelligence updates, and proactive monitoring of your email security posture. We provide onboarding assistance, ongoing optimization, and immediate incident response support."
    },
    {
      question: "How does SpamFence handle false positives?",
      answer: "SpamFence uses advanced machine learning to minimize false positives while maintaining maximum security. Our system learns your organization's communication patterns and provides easy-to-use quarantine management with one-click release options. Administrators receive detailed reports and can fine-tune filtering policies to match specific business needs."
    }
  ];

  // Generate FAQ Schema for SEO
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.netgainstechnologies.com/service/spamfence/#faq",
    "mainEntity": faqItems.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  return (
    <>
      <SEOHead 
        title="SpamFence AI Email Security | Phishing & BEC Protection | NetGains"
        description="Protect your organization from advanced phishing, BEC, and ransomware with SpamFence AI-driven behavioral email security for M365 and Google Workspace."
        keywords="AI email security, phishing protection, BEC protection, ransomware protection, email filtering, Microsoft 365 security, Google Workspace security, spam filter, behavioral analysis, email threat detection"
        canonicalUrl="https://www.netgainstechnologies.com/service/spamfence"
        robots="index, follow"
        jsonLd={faqSchema}
      />
      
      <MobileScrollWrapper
        header={
          <Header 
            activeService="SpamFence"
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
                    { label: "SpamFence" }
                  ]
                : previousPage === 'quickfinder'
                ? [
                    { label: "Quick Finder", href: "quickfinder", onClick: () => onNavigate?.('quickfinder') },
                    { label: "SpamFence" }
                  ]
                : [
                    { label: "Services" },
                    { label: "SpamFence" }
                  ]
            }
            onNavigate={onNavigate}
          />

          {/* Hero Section - H1 */}
          <Hero onNavigate={onNavigate} />

          {/* About This Service Section - H2 */}
          <AboutService
            title="What is SpamFence Email Security?"
            description="SpamFence is an advanced email security platform that protects organizations from phishing, malware, ransomware, and business email compromise (BEC) attacks. Unlike traditional email filters that rely solely on known threat signatures, SpamFence employs artificial intelligence and behavioral analysis to detect and block sophisticated threats in real-time. Our platform monitors sender behavior, analyzes email content and attachments, and identifies compromised SaaS accounts before they can harm your organization. With support for Microsoft 365, Google Workspace, and other email platforms, SpamFence provides enterprise-grade protection without disrupting your existing infrastructure."
            keyPoints={[
              "AI-powered threat detection analyzes email behavior patterns, not just signatures, catching zero-day attacks and advanced persistent threats",
              "Real-time phishing protection with behavioral analytics identifies credential harvesting attempts, brand impersonation, and social engineering tactics",
              "Compromised account detection monitors for unusual sending patterns, preventing internal accounts from spreading malware or spam",
              "Seamless integration with Microsoft 365, Google Workspace, Zimbra, and any SMTP-compliant mail server—no MX changes required",
              "SOC 2, GDPR, and HIPAA compliant with comprehensive audit trails, data residency options, and automated compliance reporting",
              "Zero-touch deployment takes minutes, not days, with full 24/7 support and proactive threat monitoring included"
            ]}
            accentColor="#11a958"
          />

          {/* Stats */}
          <Stats />

          {/* Problem Section - H2 */}
          <Problem />

          {/* Features Section - H2 with H3 cards */}
          <Features />
          
          {/* Email Security Diagram */}
          <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-white to-[#bad3c1]/5">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <EmailSecurityDiagram />
            </div>
          </section>
          
          {/* Integrations Section - H2 */}
          <Integrations />

          {/* Pricing Section - H2 */}
          <Pricing onNavigate={onNavigate} />

          {/* Comparison Section - H2 */}
          <Comparison />

          {/* Testimonials Section - H2 */}
          <Testimonials />

          {/* FAQ Section - H2 with H3 questions */}
          <div hidden aria-hidden="true">
            {faqItems.map((item) => (
              <p key={item.question}>{item.answer}</p>
            ))}
          </div>
          <FAQ
            title="Frequently Asked Questions"
            subtitle="Get answers to common questions about SpamFence Email Security"
            items={faqItems}
            accentColor="#11a958"
            serviceId="spamfence"
            onNavigate={onNavigate}
          />

          {/* CTA Section */}
          <CTA onNavigate={onNavigate} />

          {/* Global Footer */}
          <Footer onNavigate={onNavigate} />
        </div>
      </MobileScrollWrapper>
    </>
  );
}
