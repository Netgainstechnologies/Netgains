import { CareersHeader } from "../components/careers/CareersHeader";
import { MobileScrollWrapper } from '../components/shared/MobileScrollWrapper';
import { SEOHead } from '../components/shared/SEOHead';
import { Breadcrumb } from '../components/shared/Breadcrumb';
import { CareersHero } from "../components/careers/CareersHero";
import { Contributors } from "../components/careers/Contributors";
import { MessageToJoinees } from "../components/careers/MessageToJoinees";
import { Expectations } from "../components/careers/Expectations";
import { Benefits } from "../components/careers/Benefits";
import { OpenPositions } from "../components/careers/OpenPositions";
import { ApplyForRole } from "../components/careers/ApplyForRole";
import { CareersCTA } from "../components/careers/CareersCTA";
import { CareersFooter } from "../components/careers/CareersFooter";
import { Toaster } from "../components/ui/sonner";

interface CareerPageProps {
  onNavigate?: (page: string) => void;
}

export function CareerPage({ onNavigate }: CareerPageProps) {
  // SEO structured data for careers page
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Careers at NetGains Technologies - Join Our Team",
    "description": "Join NetGains Technologies and work on cutting-edge email infrastructure, deliverability, and enterprise SaaS solutions. We value dedication, continuous learning, and professional growth. Discover career opportunities with a company that invests in its people.",
    "url": "https://www.netgainstechnologies.com/careers/",
    "mainEntity": {
      "@type": "Organization",
      "name": "NetGains Technologies Pvt. Ltd.",
      "url": "https://www.netgainstechnologies.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.netgainstechnologies.com/logo.png"
      },
      "sameAs": [
        "https://www.linkedin.com/company/netgains-technologies"
      ],
      "description": "NetGains Technologies is a leading provider of email infrastructure, deliverability, and enterprise SaaS solutions. We're built by dedicated individuals who embrace learning, ownership, and continuous improvement.",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "India",
        "addressCountry": "IN"
      }
    },
    "about": [
      {
        "@type": "Thing",
        "name": "Career Development"
      },
      {
        "@type": "Thing",
        "name": "Professional Growth"
      },
      {
        "@type": "Thing",
        "name": "Email Technology Careers"
      },
      {
        "@type": "Thing",
        "name": "Enterprise Software Development"
      }
    ],
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.netgainstechnologies.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Careers",
          "item": "https://www.netgainstechnologies.com/careers/"
        }
      ]
    }
  };

  return (
    <>
      <SEOHead 
        title="Careers at NetGains Technologies - Join Our Team of Email Infrastructure Experts"
        description="Join NetGains Technologies and build your career in email infrastructure, deliverability, and enterprise SaaS solutions. We value dedication, continuous learning, and professional growth. Work on cutting-edge email technology with a team that prioritizes ownership, discipline, and excellence."
        keywords="careers at NetGains, email infrastructure jobs, email deliverability careers, SaaS development jobs, enterprise software careers, email technology jobs, SMTP infrastructure careers, cloud infrastructure jobs, software engineering careers India, tech careers India"
        canonicalUrl="https://www.netgainstechnologies.com/careers/"
        ogType="website"
        ogImage="https://www.netgainstechnologies.com/og-careers.png"
        robots="index, follow"
        jsonLd={structuredData}
      />
      
      <Toaster />
      
      <MobileScrollWrapper
        header={<CareersHeader onNavigate={onNavigate} />}
      >
        <div className="min-h-screen bg-white">
          {/* Breadcrumb Navigation */}
          <Breadcrumb 
            items={[
              { label: "Home", onClick: () => onNavigate?.('landing') },
              { label: "Careers" }
            ]}
            onNavigate={onNavigate}
          />
          
          <main role="main" aria-label="Careers at NetGains Technologies">
            <section aria-label="Careers Overview">
              <CareersHero />
            </section>
            
            <section aria-label="Team Contributors">
              <Contributors />
            </section>
            
            <section aria-label="Message to New Joiners">
              <MessageToJoinees />
            </section>
            
            <section aria-label="What We Expect">
              <Expectations />
            </section>
            
            <section aria-label="Employee Benefits">
              <Benefits />
            </section>
            
            <section aria-label="Open Positions">
              <OpenPositions />
            </section>
            
            <section aria-label="Apply for a Position">
              <ApplyForRole />
              <CareersCTA />
            </section>
          </main>
          
          <CareersFooter onNavigate={onNavigate} />
        </div>
      </MobileScrollWrapper>
    </>
  );
}