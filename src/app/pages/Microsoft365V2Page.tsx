import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Header } from "../components/shared/Header";
import { Footer } from "../components/shared/Footer";
import { Breadcrumb } from "../components/shared/Breadcrumb";
import { MobileScrollWrapper } from "../components/shared/MobileScrollWrapper";
import { Microsoft365V2Hero } from "../components/microsoft365v2/Microsoft365V2Hero";
import { Microsoft365V2TrustBar } from "../components/microsoft365v2/Microsoft365V2TrustBar";
import { Microsoft365V2WhyChoose } from "../components/microsoft365v2/Microsoft365V2WhyChoose";
import { Microsoft365V2Plans } from "../components/microsoft365v2/Microsoft365V2Plans";
import { Microsoft365V2Migration } from "../components/microsoft365v2/Microsoft365V2Migration";
import { Microsoft365V2Comparison } from "../components/microsoft365v2/Microsoft365V2Comparison";
import { Microsoft365V2FAQ, microsoft365Faqs } from "../components/microsoft365v2/Microsoft365V2FAQ";
import { Microsoft365V2CTA } from "../components/microsoft365v2/Microsoft365V2CTA";

interface Microsoft365V2PageProps {
  onNavigate?: (page: string) => void;
  previousPage?: string;
}

const canonicalUrl = "https://www.netgainstechnologies.com/service/microsoft365/";
const organizationId = "https://www.netgainstechnologies.com/#organization";
const microsoft365ImageUrl = "https://www.netgainstechnologies.com/microsoft365-logo.png";

export function Microsoft365V2Page({ onNavigate, previousPage }: Microsoft365V2PageProps) {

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
    "mainEntity": microsoft365Faqs.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  // Structured Data: Product Schema for Microsoft 365 Plans
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${canonicalUrl}#product`,
    "name": "Microsoft 365 for Indian Businesses",
    "description": "Get Outlook, Word, Excel, PowerPoint, Teams, and 1TB OneDrive with 24×7 Indian support, free migration, and SpamFence security integration.",
    "url": canonicalUrl,
    "image": microsoft365ImageUrl,
    "brand": {
      "@type": "Brand",
      "name": "Microsoft 365"
    },
    "provider": {
      "@id": organizationId
    },
    "offers": [
      {
        "@type": "Offer",
        "name": "Microsoft 365 Business Basic",
        "seller": {
          "@id": organizationId
        }
      },
      {
        "@type": "Offer",
        "name": "Microsoft 365 Business Standard",
        "seller": {
          "@id": organizationId
        }
      },
      {
        "@type": "Offer",
        "name": "Microsoft 365 Business Premium",
        "seller": {
          "@id": organizationId
        }
      }
    ]
  };

  return (
    <>
      <Helmet>
        {/* Open Graph / Social Media */}
        <meta property="og:title" content="Microsoft 365 Services for Business | NetGains" />
        <meta 
          property="og:description" 
          content="Enterprise Microsoft 365 services with business email, Teams collaboration, advanced security, and seamless migration support from NetGains." 
        />
        <meta property="og:image" content={microsoft365ImageUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.netgainstechnologies.com/service/microsoft365" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Microsoft 365 Services for Business | NetGains" />
        <meta 
          name="twitter:description" 
          content="Enterprise Microsoft 365 services with business email, Teams collaboration, advanced security, and seamless migration support from NetGains." 
        />
        <meta name="twitter:image" content={microsoft365ImageUrl} />
        
        {/* Structured Data: FAQ Schema */}
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>

        {/* Structured Data: Product Schema */}
        <script type="application/ld+json">
          {JSON.stringify(productSchema)}
        </script>
      </Helmet>

      <MobileScrollWrapper
        header={
          <Header
            activeService="Microsoft 365"
            onNavigate={onNavigate}
          />
        }
      >
        <div className="min-h-screen bg-white">
          {/* Breadcrumb */}
          <Breadcrumb
            items={
              previousPage === 'solutions'
                ? [
                    { label: "Solutions", href: "solutions", onClick: () => onNavigate?.('solutions') },
                    { label: "Microsoft 365" }
                  ]
                : previousPage === 'quickfinder'
                ? [
                    { label: "Quick Finder", href: "quickfinder", onClick: () => onNavigate?.('quickfinder') },
                    { label: "Microsoft 365" }
                  ]
                : [
                    { label: "Services" },
                    { label: "Microsoft 365" }
                  ]
            }
            onNavigate={onNavigate}
          />

          {/* Sections */}
          <Microsoft365V2Hero onNavigate={onNavigate} />
          <Microsoft365V2TrustBar />
          <Microsoft365V2WhyChoose />

          {/* 👇 SCROLL TARGET */}
          <section id="m365-plans">
            <Microsoft365V2Plans onNavigate={onNavigate} />
          </section>

          <Microsoft365V2Migration onNavigate={onNavigate} />
          <Microsoft365V2Comparison />
          <div hidden aria-hidden="true">
            {microsoft365Faqs.map((item) => (
              <p key={item.question}>{item.answer}</p>
            ))}
          </div>
          <Microsoft365V2FAQ onNavigate={onNavigate} />
          <Microsoft365V2CTA onNavigate={onNavigate} />

          <Footer onNavigate={onNavigate} />
        </div>
      </MobileScrollWrapper>
    </>
  );
}
