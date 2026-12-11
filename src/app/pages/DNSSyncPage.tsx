import { Header } from '../components/shared/Header';
import { Footer } from '../components/shared/Footer';
import { Breadcrumb } from '../components/shared/Breadcrumb';
import { AboutService } from '../components/shared/AboutService';
import { FAQ } from '../components/shared/FAQ';
import { MobileScrollWrapper } from '../components/shared/MobileScrollWrapper';
import { HeroDNSSyncInteractive } from '../components/dnssync/HeroDNSSyncInteractive';
import { StatsInteractive } from '../components/dnssync/StatsInteractive';
import { ProblemInteractive } from '../components/dnssync/ProblemInteractive';
import { FeaturesInteractive } from '../components/dnssync/FeaturesInteractive';
import { AdvancedCapabilities } from '../components/dnssync/AdvancedCapabilities';
import { UseCases } from '../components/dnssync/UseCases';
import { PricingInteractive } from '../components/dnssync/PricingInteractive';
import { TestimonialsInteractive } from '../components/dnssync/TestimonialsInteractive';
import { CTA } from '../components/dnssync/CTA';
import { SEOHead } from '../components/shared/SEOHead';

interface DNSSyncPageProps {
  onNavigate?: (page: string) => void;
  previousPage?: string;
}

const dnsSyncFaqs = [
  {
    question: "How does DNSSync prevent DNS downtime and service interruptions?",
    answer: "DNSSync eliminates DNS as a single point of failure by synchronizing your DNS records across multiple providers (AWS Route53, Cloudflare, Google DNS, Azure DNS) in real-time. When one provider experiences an outage, traffic automatically routes through healthy providers without manual intervention. Our system continuously monitors all providers, performs health checks, and maintains consistent record sets across your entire DNS infrastructure, ensuring 99.99% uptime even during major provider incidents."
  },
  {
    question: "Can DNSSync work with my existing DNS provider setup?",
    answer: "Yes, DNSSync integrates seamlessly with your current DNS infrastructure regardless of provider. We support AWS Route53, Cloudflare, Google Cloud DNS, Azure DNS, Akamai, Oracle Cloud, and any RFC-compliant DNS service. You can keep your existing primary provider while adding redundancy through additional providers managed by DNSSync. Our migration tools import existing zone configurations and the platform handles ongoing synchronization automatically."
  },
  {
    question: "How does multi-provider DNS synchronization actually work?",
    answer: "DNSSync acts as the central control plane for your DNS infrastructure. When you make a DNS change through our dashboard, API, or GitOps workflow, DNSSync validates the configuration and propagates it to all configured providers simultaneously. Our system monitors propagation status, detects conflicts or errors, and provides real-time feedback on synchronization health. All changes maintain consistency through atomic operations and rollback capabilities."
  },
  {
    question: "What is GitOps DNS management and how does it improve our workflow?",
    answer: "GitOps DNS management treats your DNS configuration as code stored in Git repositories. Changes go through your standard development workflow with pull requests, code review, CI/CD pipelines, and version control. DNSSync integrates with GitHub, GitLab, and Bitbucket to automatically sync approved changes to your DNS infrastructure. This provides full audit trails, rollback capabilities, team collaboration, and prevents unauthorized or accidental DNS modifications."
  },
  {
    question: "How does DNSSync handle DNS record conflicts between providers?",
    answer: "DNSSync employs intelligent conflict resolution with configurable policies. You can designate a primary source of truth, implement last-write-wins logic, or set up manual approval workflows for conflicting changes. Our platform detects drift between providers, alerts administrators to inconsistencies, and provides detailed comparison views showing exactly what differs. Automated reconciliation can be enabled or you can maintain manual control over conflict resolution."
  },
  {
    question: "What monitoring and alerting capabilities does DNSSync provide?",
    answer: "DNSSync offers comprehensive monitoring including real-time health checks across all DNS providers, propagation status tracking, query response time metrics, and anomaly detection for unusual DNS traffic patterns. Our platform integrates with Slack, PagerDuty, email, and webhooks for instant alerts. You receive notifications for provider outages, synchronization failures, configuration drift, and performance degradation before they impact users."
  }
];

export function DNSSyncPage({ onNavigate, previousPage }: DNSSyncPageProps) {
  const canonicalUrl = 'https://www.netgainstechnologies.com/service/dnssync/';
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${canonicalUrl}#faq`,
    mainEntity: dnsSyncFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <SEOHead
        title="DNSSync - Enterprise DNS Orchestration & Multi-Provider Management"
        description="Eliminate DNS downtime with DNSSync. Multi-provider DNS synchronization across AWS Route53, Cloudflare, Google DNS, and Azure. Enterprise-grade reliability with 99.99% uptime SLA."
        jsonLd={faqSchema}
      />
      
      <MobileScrollWrapper
        header={<Header activeService="DNSSync" onNavigate={onNavigate} />}
      >
        <div className="min-h-screen bg-white dnssync-page">
          {/* Breadcrumb Navigation */}
          <Breadcrumb 
            items={
              previousPage === 'solutions'
                ? [
                    { label: "Solutions", href: "solutions", onClick: () => onNavigate?.('solutions') },
                    { label: "DNSSync" }
                  ]
                : previousPage === 'quickfinder'
                ? [
                    { label: "Quick Finder", href: "quickfinder", onClick: () => onNavigate?.('quickfinder') },
                    { label: "DNSSync" }
                  ]
                : [
                    { label: "Services" },
                    { label: "DNSSync" }
                  ]
            }
            onNavigate={onNavigate}
          />
          
          <main>
            {/* Hero Section - H1 */}
            <HeroDNSSyncInteractive onNavigate={onNavigate} />

            {/* About This Service Section - H2 */}
            <AboutService
              title="What is DNSSync Multi-Provider DNS Orchestration?"
              description="DNSSync is an enterprise DNS orchestration platform that eliminates DNS downtime by synchronizing your domain configurations across multiple DNS providers in real-time. Unlike traditional single-provider DNS management, DNSSync provides true redundancy and failover capabilities by maintaining consistent DNS records across AWS Route53, Cloudflare, Google Cloud DNS, Azure DNS, and other providers simultaneously. When one provider experiences an outage or performance issues, your services remain accessible through healthy providers without manual intervention. Our platform is designed for DevOps teams managing critical infrastructure where DNS availability directly impacts revenue and user experience. DNSSync supports GitOps workflows, provides comprehensive monitoring and alerting, and offers enterprise-grade security with audit trails and role-based access control."
              keyPoints={[
                "Multi-provider DNS synchronization keeps records consistent across Route53, Cloudflare, Google DNS, Azure DNS, and other providers automatically",
                "Automatic failover and health monitoring ensure 99.99% DNS uptime even during major provider outages or network disruptions",
                "GitOps integration treats DNS as code with version control, pull request workflows, CI/CD pipelines, and full audit trails for compliance",
                "Centralized management dashboard provides single-pane-of-glass control over all DNS providers, zones, and records with real-time synchronization status",
                "Enterprise security features include role-based access control (RBAC), audit logging, change approval workflows, and integration with SSO providers",
                "Real-time monitoring and alerting tracks provider health, propagation status, query performance, and configuration drift with customizable notifications"
              ]}
              accentColor="#0060b4"
            />
            
            {/* Stats */}
            <StatsInteractive />
            
            {/* Problem Statement - H2 */}
            <ProblemInteractive />
            
            {/* Core Features - H2 with H3 cards */}
            <FeaturesInteractive />
            
            {/* Advanced Capabilities - H2 */}
            <AdvancedCapabilities />
            
            {/* Use Cases - H2 */}
            <UseCases />
            
            {/* Pricing - H2 */}
            <PricingInteractive onNavigate={onNavigate} />
            
            {/* Testimonials - H2 */}
            <TestimonialsInteractive />

            {/* FAQ Section - H2 with H3 questions */}
            <div hidden aria-hidden="true">
              {dnsSyncFaqs.map((faq) => (
                <p key={faq.question}>{faq.answer}</p>
              ))}
            </div>
            <FAQ
              title="Frequently Asked Questions"
              subtitle="Get answers to common questions about DNSSync Multi-Provider DNS Orchestration"
              items={dnsSyncFaqs}
              accentColor="#0060b4"
              serviceId="dnssync"
              onNavigate={onNavigate}
            />
            
            {/* Final CTA */}
            <CTA onNavigate={onNavigate} />
          </main>
          
          <Footer onNavigate={onNavigate} />
        </div>
      </MobileScrollWrapper>
    </>
  );
}
