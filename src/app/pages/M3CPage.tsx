import { Header } from '../components/shared/Header';
import { Footer } from '../components/shared/Footer';
import { Breadcrumb } from '../components/shared/Breadcrumb';
import { AboutService } from '../components/shared/AboutService';
import { FAQ } from '../components/shared/FAQ';
import { SEOHead } from '../components/shared/SEOHead';
import { MobileScrollWrapper } from '../components/shared/MobileScrollWrapper';
import { HeroSection } from '../components/m3c/HeroSection';
import { M3CHero } from '../components/m3c/M3CHero';
import { StatsSection } from '../components/m3c/StatsSection';
import { M3CProblems } from '../components/m3c/M3CProblems';
import { FeaturesSection } from '../components/m3c/FeaturesSection';
import { M3CIntegrations } from '../components/m3c/M3CIntegrations';
import { ComparisonSection } from '../components/m3c/ComparisonSection';
import { TestimonialsSection } from '../components/m3c/TestimonialsSection';
import { FinalCTASection } from '../components/m3c/FinalCTASection';
import { m3cQuantumFaqs } from '../utils/m3cQuantumData';

interface M3CPageProps {
  onNavigate?: (page: string) => void;
  previousPage?: string;
}

export function M3CPage({ onNavigate, previousPage }: M3CPageProps) {
  return (
    <>
      <SEOHead
        title="M3C.quantum | Reliable Transactional Email API & Multi-Channel Messaging"
        description="Enterprise transactional email delivery with 99.99% uptime. DPDPA-compliant, India-based infrastructure for Email, SMS, and WhatsApp messaging via a single REST API."
        keywords="transactional email API, email delivery service, SMS API, WhatsApp API, multi-channel messaging, DPDPA compliance, India email service, REST API messaging, enterprise email, SMTP relay"
        canonicalUrl="https://www.netgainstechnologies.com/service/m3c-quantum/"
        robots="index, follow"
      />
      
      <MobileScrollWrapper
        header={
          <Header 
            activeService="M3C Quantum"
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
                    { label: "M3C Quantum" }
                  ]
                : previousPage === 'quickfinder'
                ? [
                    { label: "Quick Finder", href: "quickfinder", onClick: () => onNavigate?.('quickfinder') },
                    { label: "M3C Quantum" }
                  ]
                : [
                    { label: "Services" },
                    { label: "M3C Quantum" }
                  ]
            }
            onNavigate={onNavigate}
          />
          
          {/* Hero Section - H1 */}
          <HeroSection onNavigate={onNavigate} />
          
          {/* M3C Hero with Code Examples */}
          <M3CHero onNavigate={onNavigate} />

          {/* About This Service Section - H2 */}
          <AboutService
            title="What is M3C Quantum Messaging Platform?"
            description="M3C Quantum is a comprehensive multi-channel messaging platform that enables businesses to send transactional and marketing communications across email, SMS, WhatsApp, and push notifications through a single unified API. Unlike traditional email service providers that only handle SMTP delivery, M3C Quantum provides intelligent channel orchestration, real-time analytics, and enterprise-grade compliance tools. Our platform is designed for developers who need reliable, scalable messaging infrastructure with advanced features like A/B testing, template management, suppression list handling, and detailed delivery tracking. Whether you're sending order confirmations, password resets, marketing campaigns, or critical alerts, M3C Quantum ensures your messages reach customers through their preferred channels with industry-leading deliverability rates."
            keyPoints={[
              "Multi-channel messaging orchestration across email, SMS, WhatsApp, and push notifications from a single API, reducing integration complexity",
              "Enterprise-scale infrastructure processes millions of messages per hour with auto-scaling, guaranteed delivery SLAs, and 99.99% uptime",
              "Advanced deliverability optimization includes dedicated IP warming, domain reputation monitoring, ISP feedback loops, and real-time bounce handling",
              "Comprehensive developer tools with RESTful API, SMTP relay, webhooks, SDKs for all major languages, and detailed code documentation",
              "Full compliance support for GDPR, CAN-SPAM, CASL with automated unsubscribe management, consent tracking, and audit trail reporting",
              "Real-time analytics dashboard provides detailed insights on delivery rates, open rates, click tracking, engagement metrics, and ROI measurement"
            ]}
            accentColor="#F54900"
          />
          
          {/* Stats Section */}
          <StatsSection />
          
          {/* Problems Section - H2 */}
          <M3CProblems />
          
          {/* Features Section - H2 with H3 cards */}
          <FeaturesSection />
          
          {/* Integrations Section - H2 */}
          <M3CIntegrations />
          
          {/* Comparison Section - H2 */}
          <ComparisonSection />
          
          {/* Testimonials Section - H2 */}
          <TestimonialsSection />

          {/* FAQ Section - H2 with H3 questions */}
          <div hidden aria-hidden="true">
            {m3cQuantumFaqs.map((item) => (
              <p key={item.question}>{item.answer}</p>
            ))}
          </div>
          <FAQ
            title="Frequently Asked Questions"
            subtitle="Get answers to common questions about M3C Quantum Messaging Platform"
            items={m3cQuantumFaqs}
            accentColor="#F54900"
            serviceId="m3c"
            onNavigate={onNavigate}
          />
          
          {/* Final CTA Section */}
          <FinalCTASection onNavigate={onNavigate} />
          
          {/* Global Footer */}
          <Footer onNavigate={onNavigate} />
        </div>
      </MobileScrollWrapper>
    </>
  );
}
