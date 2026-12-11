import { Header } from '../components/shared/Header';
import { Footer } from '../components/shared/Footer';
import { Breadcrumb } from '../components/shared/Breadcrumb';
import { AboutService } from '../components/shared/AboutService';
import { SEOHead } from '../components/shared/SEOHead';
import { MobileScrollWrapper } from '../components/shared/MobileScrollWrapper';
import { HeroFlexCloud } from '../components/flexcloud/HeroFlexCloud';
import { ExecutiveSummaryFlexCloud } from '../components/flexcloud/ExecutiveSummaryFlexCloud';
import { ProblemSectionFlexCloud } from '../components/flexcloud/ProblemSectionFlexCloud';
import { SolutionOverviewFlexCloud } from '../components/flexcloud/SolutionOverviewFlexCloud';
import { PlatformServices } from '../components/flexcloud/PlatformServices';
import { CoreFeaturesFlexCloud } from '../components/flexcloud/CoreFeaturesFlexCloud';
import { TechnicalCapabilitiesFlexCloud } from '../components/flexcloud/TechnicalCapabilitiesFlexCloud';
import { DeploymentOptionsFlexCloud } from '../components/flexcloud/DeploymentOptionsFlexCloud';
import { UseCasesFlexCloud } from '../components/flexcloud/UseCasesFlexCloud';
import { PricingFlexCloud } from '../components/flexcloud/PricingFlexCloud';
import { SecurityComplianceFlexCloud } from '../components/flexcloud/SecurityComplianceFlexCloud';
import { CustomerSuccessFlexCloud } from '../components/flexcloud/CustomerSuccessFlexCloud';
import { FAQFlexCloud, flexCloudFaqs } from '../components/flexcloud/FAQFlexCloud';
import { GetStartedFlexCloud } from '../components/flexcloud/GetStartedFlexCloud';

interface FlexCloudPageProps {
  onNavigate?: (page: string) => void;
  previousPage?: string;
}

export function FlexCloudPage({ onNavigate, previousPage }: FlexCloudPageProps) {
  const canonicalUrl = 'https://www.netgainstechnologies.com/service/flexcloud-platform/';
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${canonicalUrl}#faq`,
    mainEntity: flexCloudFaqs.map((faq) => ({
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
        title="FlexCloud Platform - Fully Managed Private Cloud Infrastructure"
        description="Enterprise-grade private cloud platform with 99.99% uptime SLA, advanced security, and comprehensive managed services. Load balancing, HA/DR, WAF, and multicloud management included."
        canonicalUrl="https://www.netgainstechnologies.com/service/flexcloud-platform"
        robots="index, follow"
        jsonLd={faqSchema}
      />
      
      <MobileScrollWrapper
        header={<Header activeService="FlexCloud Platform" onNavigate={onNavigate} />}
      >
        <div className="min-h-screen bg-white flexcloud-page">
          {/* Breadcrumb Navigation */}
          <Breadcrumb 
            items={
              previousPage === 'solutions'
                ? [
                    { label: "Solutions", href: "solutions", onClick: () => onNavigate?.('solutions') },
                    { label: "FlexCloud Platform" }
                  ]
                : previousPage === 'quickfinder'
                ? [
                    { label: "Quick Finder", href: "quickfinder", onClick: () => onNavigate?.('quickfinder') },
                    { label: "FlexCloud Platform" }
                  ]
                : [
                    { label: "Services" },
                    { label: "FlexCloud Platform" }
                  ]
            }
            onNavigate={onNavigate}
          />
          
          <main>
            {/* Hero Section - H1 */}
            <HeroFlexCloud onNavigate={onNavigate} />

            {/* About This Service Section - H2 */}
            <AboutService
              title="What is FlexCloud Managed Private Cloud Platform?"
              description="FlexCloud is a fully managed private cloud infrastructure platform that provides enterprise-grade computing, storage, networking, and security services with a 99.99% uptime SLA. Unlike generic cloud hosting, FlexCloud delivers dedicated infrastructure with the flexibility of public cloud and the control of private cloud. Our platform includes comprehensive managed services covering server provisioning, load balancing, high availability and disaster recovery (HA/DR), web application firewall (WAF), database management, and 24/7 monitoring. FlexCloud is designed for businesses that require consistent performance, data sovereignty, regulatory compliance, and predictable costs without the complexity of managing physical infrastructure. The platform supports hybrid and multicloud architectures, enabling seamless integration with AWS, Azure, Google Cloud, and on-premises systems. Whether you're running mission-critical applications, hosting customer-facing services, or building scalable SaaS platforms, FlexCloud provides the reliability and expertise to ensure your infrastructure is always available and optimized."
              keyPoints={[
                "Fully managed infrastructure eliminates server management overhead with automated provisioning, patching, monitoring, and 24/7 expert support",
                "99.99% uptime SLA backed by redundant systems, automatic failover, distributed architecture, and proactive monitoring across all services",
                "Enterprise security includes WAF protection, DDoS mitigation, intrusion detection, regular security audits, and compliance with SOC 2 and ISO 27001",
                "Flexible deployment options support dedicated servers, private cloud, hybrid cloud, and multicloud architectures with seamless integration",
                "Advanced load balancing and auto-scaling distribute traffic intelligently, handle traffic spikes automatically, and optimize resource utilization",
                "Comprehensive HA/DR solutions provide automated backups, point-in-time recovery, cross-region replication, and tested failover procedures"
              ]}
              accentColor="#0060b4"
            />
            
            {/* Executive Summary - H2 */}
            <ExecutiveSummaryFlexCloud />
            
            {/* Problem Section - H2 */}
            <ProblemSectionFlexCloud />
            
            {/* Solution Overview - H2 */}
            <SolutionOverviewFlexCloud />
            
            {/* Platform Services - H2 */}
            <PlatformServices />
            
            {/* Core Features & Benefits - H2 with H3 cards */}
            <CoreFeaturesFlexCloud />
            
            {/* Technical Capabilities - H2 */}
            <TechnicalCapabilitiesFlexCloud />
            
            {/* Deployment Options - H2 */}
            <DeploymentOptionsFlexCloud />
            
            {/* Use Cases - H2 */}
            <UseCasesFlexCloud />
            
            {/* Pricing Section - H2 */}
            <section id="pricing">
              <PricingFlexCloud onNavigate={onNavigate} />
            </section>
            
            {/* Security & Compliance - H2 */}
            <SecurityComplianceFlexCloud />
            
            {/* Customer Success Stories - H2 */}
            <CustomerSuccessFlexCloud />
            
            {/* FAQ Section - H2 with H3 questions */}
            <FAQFlexCloud onNavigate={onNavigate} />
            
            {/* Get Started CTA */}
            <GetStartedFlexCloud onNavigate={onNavigate} />
          </main>
          
          <Footer onNavigate={onNavigate} />
        </div>
      </MobileScrollWrapper>
    </>
  );
}
