import { Header } from "../components/shared/Header";
import { Footer } from "../components/shared/Footer";
import { Breadcrumb } from "../components/shared/Breadcrumb";
import { MobileScrollWrapper } from "../components/shared/MobileScrollWrapper";
import { SEOHead } from "../components/shared/SEOHead";
import { EmailArchitectureHero } from "../components/emailarchitecture/EmailArchitectureHero";
import { EmailArchitectureWhy } from "../components/emailarchitecture/EmailArchitectureWhy";
import { EmailArchitectureProblems } from "../components/emailarchitecture/EmailArchitectureProblems";
import { EmailArchitectureFlexCloud } from "../components/emailarchitecture/EmailArchitectureFlexCloud";
import { EmailArchitectureTrafficFlow } from "../components/emailarchitecture/EmailArchitectureTrafficFlow";
import { EmailArchitectureBusinessEmail } from "../components/emailarchitecture/EmailArchitectureBusinessEmail";
import { EmailArchitectureProtocolLayer } from "../components/emailarchitecture/EmailArchitectureProtocolLayer";
import { EmailArchitecturePromotional } from "../components/emailarchitecture/EmailArchitecturePromotional";
import { EmailArchitectureTransactional } from "../components/emailarchitecture/EmailArchitectureTransactional";
import { EmailArchitectureIPPools } from "../components/emailarchitecture/EmailArchitectureIPPools";
import { EmailArchitectureMonitoring } from "../components/emailarchitecture/EmailArchitectureMonitoring";
import { EmailArchitectureExplanation } from "../components/emailarchitecture/EmailArchitectureExplanation";
import { EmailArchitectureCTA } from "../components/emailarchitecture/EmailArchitectureCTA";

interface EmailArchitecturePageProps {
  onNavigate?: (page: string) => void;
}

export function EmailArchitecturePage({ onNavigate }: EmailArchitecturePageProps) {
  // SEO structured data for email architecture page
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": "Email Delivery Infrastructure - Traffic-Segmented Architecture",
    "description": "Enterprise email delivery infrastructure built with traffic-segmented architecture following industry standards used by Microsoft 365, Amazon SES, SendGrid, and Mailgun. Separate infrastructure for business email, transactional, and promotional traffic ensures optimal deliverability and IP reputation protection.",
    "author": {
      "@type": "Organization",
      "name": "NetGains Technologies",
      "url": "https://www.netgainstechnologies.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "NetGains Technologies",
      "url": "https://www.netgainstechnologies.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.netgainstechnologies.com/logo.png"
      }
    },
    "about": [
      {
        "@type": "Thing",
        "name": "Email Infrastructure Architecture"
      },
      {
        "@type": "Thing",
        "name": "Traffic Segmentation"
      },
      {
        "@type": "Thing",
        "name": "IP Reputation Management"
      },
      {
        "@type": "Thing",
        "name": "Email Deliverability"
      }
    ],
    "keywords": "email infrastructure, traffic segmented architecture, email delivery architecture, IP pools, SMTP infrastructure, email reputation management, business email architecture, transactional email infrastructure, promotional email infrastructure",
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Business Email Infrastructure",
          "description": "Multi-protocol support with IMAP, MAPI, EWS for real-time email synchronization"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Transactional Email Infrastructure",
          "description": "High-speed OTP delivery in 5-10 seconds with SLA-driven routing and protected IP pools"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Promotional Email Infrastructure",
          "description": "High-volume email delivery supporting 10 crore+ emails with throttling management and isolated IP reputation"
        }
      ]
    }
  };

  return (
    <>
      <SEOHead 
        title="Email Delivery Infrastructure & Traffic-Segmented Architecture | NetGains"
        description="Enterprise email infrastructure built with traffic-segmented architecture following Microsoft 365, Amazon SES, SendGrid standards. Separate infrastructure for business, transactional, and promotional email ensures 99.99% uptime, optimal deliverability, and IP reputation protection."
        keywords="email infrastructure architecture, traffic segmented email, email delivery infrastructure, SMTP infrastructure, IP pool management, email reputation management, business email infrastructure, transactional email architecture, promotional email infrastructure, email deliverability architecture, enterprise email infrastructure, scalable email infrastructure"
        canonicalUrl="https://www.netgainstechnologies.com/resource/email-architecture"
        ogType="article"
        ogImage="https://www.netgainstechnologies.com/og-architecture.png"
        robots="index, follow"
        jsonLd={structuredData}
      />
      
      <MobileScrollWrapper
        header={<Header activeService="Email Architecture" onNavigate={onNavigate} />}
      >
        <div className="min-h-screen">
          {/* Breadcrumb Navigation */}
          <Breadcrumb 
            items={[
              { label: "Resources" },
              { label: "Architecture" }
            ]}
            onNavigate={onNavigate}
          />
          
          <main role="main" aria-label="Email Delivery Infrastructure Architecture">
            <section aria-label="Email Architecture Introduction">
              <EmailArchitectureHero onNavigate={onNavigate} />
            </section>
            
            <section aria-label="Why Traffic Segmentation Matters">
              <EmailArchitectureWhy />
            </section>
            
            <section aria-label="Email Infrastructure Challenges">
              <EmailArchitectureProblems />
            </section>
            
            <section aria-label="FlexCloud Platform Overview">
              <EmailArchitectureFlexCloud />
            </section>
            
            <section aria-label="Traffic Flow Architecture" id="traffic-flow-architecture">
              <EmailArchitectureTrafficFlow />
            </section>
            
            <section aria-label="Business Email Infrastructure">
              <EmailArchitectureBusinessEmail />
            </section>
            
            <section aria-label="Protocol Layer Architecture">
              <EmailArchitectureProtocolLayer />
            </section>
            
            <section aria-label="Promotional Email Infrastructure">
              <EmailArchitecturePromotional />
            </section>
            
            <section aria-label="Transactional Email Infrastructure">
              <EmailArchitectureTransactional />
            </section>
            
            <section aria-label="IP Pool Management">
              <EmailArchitectureIPPools />
            </section>
            
            <section aria-label="Infrastructure Monitoring">
              <EmailArchitectureMonitoring />
            </section>
            
            <section aria-label="Architecture Explanation">
              <EmailArchitectureExplanation />
            </section>
            
            <section aria-label="Get Started with Our Infrastructure">
              <EmailArchitectureCTA onNavigate={onNavigate} />
            </section>
          </main>
          
          <Footer onNavigate={onNavigate} />
        </div>
      </MobileScrollWrapper>
    </>
  );
}