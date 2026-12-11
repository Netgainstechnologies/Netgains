import { Header } from "../components/shared/Header";
import { Footer } from "../components/shared/Footer";
import { Breadcrumb } from "../components/shared/Breadcrumb";
import { AboutService } from "../components/shared/AboutService";
import { FAQ } from "../components/shared/FAQ";
import { MobileScrollWrapper } from "../components/shared/MobileScrollWrapper";
import { HeroWaFence } from "../components/wafence/HeroWaFence";
import { CoreCapabilities } from "../components/wafence/CoreCapabilities";
import { AdditionalFeatures } from "../components/wafence/AdditionalFeatures";
import { ResourceHub } from "../components/wafence/ResourceHub";
import { CTA } from "../components/wafence/CTA";
import { SEOHead } from "../components/shared/SEOHead";

interface WaFencePageProps {
  onNavigate?: (page: string) => void;
}

// NetGains WAFence - Web Application Firewall & API Security
export function WaFencePage({ onNavigate }: WaFencePageProps) {
  const faqItems = [
    {
      question: "How does WAFence integrate with my existing infrastructure?",
      answer: "WAFence seamlessly integrates with your existing infrastructure through simple DNS configuration or reverse proxy setup. No changes to your application code are required. Our team provides full deployment support to ensure zero downtime during implementation."
    },
    {
      question: "What performance impact can I expect?",
      answer: "WAFence is designed for minimal latency impact, typically adding less than 5 ms to request processing time."
    },
    {
      question: "Is WAFence compliant with industry standards?",
      answer: "WAFence provides detailed reports and documentation to support customer audit processes."
    },
    {
      question: "How quickly can WAFence be deployed?",
      answer: "Most deployments are completed within 24-48 hours. For complex enterprise environments, our team works with you to create a phased rollout plan that ensures security without disrupting operations."
    },
    {
      question: "What level of support is included?",
      answer: "All WAFence subscriptions include 24/7 enterprise support with dedicated security engineers, regular threat intelligence updates, and proactive monitoring of your security posture."
    },
    {
      question: "How does WAFence differ from traditional web application firewalls?",
      answer: "WAFence combines traditional signature-based WAF protection with AI-powered behavioral analysis and machine learning to detect sophisticated attacks that evade conventional firewalls. Unlike legacy WAFs that rely solely on known attack patterns, WAFence continuously learns your application's normal behavior and identifies anomalies indicative of zero-day exploits, advanced persistent threats, and novel attack vectors. Our platform provides Layer 7 DDoS protection, bot management, and API security in a single unified solution."
    },
    {
      question: "Can WAFence protect both web applications and APIs simultaneously?",
      answer: "Yes, WAFence provides comprehensive protection for modern web applications, RESTful APIs, GraphQL endpoints, and microservices architectures. Our platform inspects HTTP/HTTPS traffic, validates API request structures, enforces rate limiting per endpoint, detects API abuse patterns, and prevents data exfiltration through APIs. WAFence supports OpenAPI/Swagger specification imports for automatic API discovery and policy generation based on your documented endpoints."
    },
    {
      question: "How does WAFence handle OWASP Top 10 vulnerabilities?",
      answer: "WAFence provides out-of-the-box protection against all OWASP Top 10 vulnerabilities including SQL injection, cross-site scripting (XSS), insecure deserialization, XML external entities (XXE), broken authentication, and security misconfigurations. Our platform uses multiple detection techniques: signature matching for known exploits, behavioral analysis for variant attacks, and machine learning to identify novel exploitation attempts. Virtual patching capabilities protect vulnerable applications until code fixes can be deployed."
    },
    {
      question: "What is the performance impact of deploying WAFence?",
      answer: "WAFence is designed for minimal latency impact, typically adding less than 5 ms to request processing time."
    },
    {
      question: "How quickly can WAFence be deployed and integrated?",
      answer: "WAFence deployment typically completes within 24-48 hours with zero code changes to your applications. Our platform integrates via simple DNS changes or reverse proxy configuration, automatically discovering your application structure and APIs. We provide guided onboarding, pre-configured security policies based on your technology stack, and learning mode to baseline normal traffic before enforcement. For complex enterprise environments, our team offers white-glove deployment services."
    },
    {
      question: "What compliance standards does WAFence support?",
      answer: "WAFence provides comprehensive logging, audit trails, threat intelligence reporting, and reports showing blocked attacks, security events, and protection coverage."
    }
  ];

  // Generate FAQ Schema for SEO
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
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
        title="WAFence WAF | AI-Powered Web Application & API Security"
        description="Secure your web apps and APIs from OWASP Top 10 threats, DDoS, and bots with WAFence—the AI-driven Enterprise WAF."
        keywords="web application firewall, WAF, API security, OWASP Top 10, DDoS protection, bot management, AI-powered WAF, application security, cyber security, web security, zero-day protection, virtual patching"
        canonicalUrl="https://www.netgainstechnologies.com/service/wafence"
        robots="index, follow"
        jsonLd={faqSchema}
      />
      
      <MobileScrollWrapper
        header={
          <Header 
            activeService="WAFence"
            onNavigate={onNavigate}
          />
        }
      >
        <div className="min-h-screen bg-white">
          {/* Breadcrumb Navigation */}
          <Breadcrumb 
            items={[
              { label: "Services", href: "#services", onClick: () => onNavigate?.("") },
              { label: "WAFence" }
            ]}
            onNavigate={onNavigate}
          />

          {/* Hero Section - H1 */}
          <HeroWaFence onNavigate={onNavigate} />

          {/* About This Service Section - H2 */}
          <AboutService
            title="What is WAFence Web Application Firewall?"
            description="WAFence is an advanced web application firewall (WAF) and API security platform that protects your web applications, APIs, and microservices from sophisticated cyber attacks including SQL injection, cross-site scripting (XSS), DDoS attacks, bot abuse, and zero-day vulnerabilities. Unlike traditional firewalls that only filter network traffic, WAFence operates at the application layer (Layer 7) to inspect HTTP/HTTPS requests, validate payloads, enforce business logic, and detect anomalous behavior patterns. Our platform combines signature-based detection for known threats with machine learning algorithms that identify novel attack vectors and zero-day exploits in real-time. WAFence is designed for modern cloud-native applications, providing seamless protection across hybrid and multi-cloud environments with automatic API discovery and virtual patching capabilities."
            keyPoints={[
              "AI-powered threat detection combines signature-based rules with behavioral analysis and machine learning to catch sophisticated attacks and zero-day exploits",
              "Comprehensive OWASP Top 10 protection against SQL injection, XSS, insecure deserialization, XXE, broken authentication, and security misconfigurations",
              "Layer 7 DDoS and bot defense filters malicious traffic, prevents credential stuffing, stops scraping bots, and allows legitimate users seamless access",
              "API security features validate request structures, enforce rate limiting per endpoint, detect API abuse patterns, and prevent data exfiltration",
              "Virtual patching protects vulnerable applications immediately without code changes, buying time for proper security updates and testing"
            ]}
            accentColor="#1d71b7"
          />

          {/* Core Capabilities Section - H2 with H3 cards */}
          <CoreCapabilities />

          {/* Additional Features Section - H2 */}
          <AdditionalFeatures />

          {/* Resource Hub - H2 (contains FAQs, Documents, Case Studies) */}
          <ResourceHub />

          {/* FAQ Section - H2 with H3 questions */}
          <FAQ
            title="Frequently Asked Questions"
            subtitle="Get answers to common questions about WAFence Web Application Firewall"
            items={faqItems}
            accentColor="#1d71b7"
            serviceId="wafence"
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
