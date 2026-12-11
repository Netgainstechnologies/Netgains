import { Linkedin, Twitter, Youtube, Instagram, Facebook } from "lucide-react";
import netgainsLogo from "@/assets/a3f4e27285049d68939f3fb5b401c7e8f710b34f.png";
import { getServiceRoute, getResourceRoute } from "../../utils/serviceRoutes";

interface FooterProps {
  showProducts?: boolean;
  showSolutions?: boolean;
  showSupport?: boolean;
  themeVariant?: "light" | "dark";
  onNavigate?: (page: string) => void;
}

export function Footer({
  showProducts = true,
  showSolutions = true,
  showSupport = true,
  themeVariant = "light",
  onNavigate,
}: FooterProps) {
  const isDark = themeVariant === "dark";
  
  const bgClass = isDark ? "bg-gray-900" : "bg-gray-50";
  const textClass = isDark ? "text-gray-300" : "text-gray-600";
  const headingClass = isDark ? "text-white" : "text-gray-900";
  const borderClass = isDark ? "border-gray-800" : "border-gray-200";
  const hoverBgClass = isDark ? "hover:bg-gray-800" : "hover:bg-gray-200";

  const productCategories = [
    {
      name: "Email & Collaboration",
      products: [
        { label: "OfficeConnect", href: "/service/officeconnect/", onClick: () => onNavigate?.(getServiceRoute("officeconnect")) },
        { label: "SmartHybrid", href: "/service/smarthybrid/", onClick: () => onNavigate?.(getServiceRoute("smarthybrid")) },
        { label: "Microsoft 365", href: "/service/microsoft365/", onClick: () => onNavigate?.(getServiceRoute("microsoft365")) },
        { label: "Google Workspace", href: "/service/google-workspace/", onClick: () => onNavigate?.(getServiceRoute("googleworkspace")) },
      ]
    },
    {
      name: "Messaging Platform",
      products: [
        { label: "M3C Quantum", href: "/service/m3c-quantum/", onClick: () => onNavigate?.(getServiceRoute("m3c")) },
        { label: "Promo", href: "/service/m3c-promo/", onClick: () => onNavigate?.(getServiceRoute("promo")) },
      ]
    },
    {
      name: "Security & Compliance",
      products: [
        { label: "SpamFence", href: "/service/spamfence/", onClick: () => onNavigate?.(getServiceRoute("spamfence")) },
        { label: "WAFence", href: "/service/wafence/", onClick: () => onNavigate?.(getServiceRoute("wafence")) },
        { label: "Data Loss Prevention", href: "/service/data-loss-prevention/", onClick: () => onNavigate?.(getServiceRoute("dlp")) },
        { label: "eSigner.NET", href: "/service/esigner-net/", onClick: () => onNavigate?.(getServiceRoute("esigner")) },
      ]
    },
    {
      name: "Data Management",
      products: [
        { label: "Trove", href: "/service/trove/", onClick: () => onNavigate?.(getServiceRoute("trove")) },
        { label: "Trove.M365", href: "/service/trove-m365/", onClick: () => onNavigate?.(getServiceRoute("trovem365")) },
      ]
    },
    {
      name: "Infrastructure",
      products: [
        { label: "DNSSync", href: "/service/dnssync/", onClick: () => onNavigate?.(getServiceRoute("dnssync")) },
        { label: "FlexCloud Platform", href: "/service/flexcloud-platform/", onClick: () => onNavigate?.(getServiceRoute("flexcloud")) },
      ]
    }
  ];

  const solutionLinks = [
    { label: "Enterprise", href: "/solutions/", onClick: () => onNavigate?.("solutions") },
    { label: "Small Business", href: "/solutions/", onClick: () => onNavigate?.("solutions") },
    { label: "Migration Services", href: "/solutions/", onClick: () => onNavigate?.("solutions") },
    { label: "Compliance", href: "/solutions/", onClick: () => onNavigate?.("solutions") },
  ];

  const supportLinks = [
    { label: "Documentation", href: "/resource/documentation/", onClick: () => onNavigate?.(getResourceRoute("documentation")) },
    { label: "Email Architecture Guide", href: "/resource/email-architecture-docs/", onClick: () => onNavigate?.(getResourceRoute("emailarchitecturedocs")) },
    { label: "API Reference", href: "/resource/documentation/", onClick: () => onNavigate?.(getResourceRoute("documentation")) },
    { label: "Support Center", href: "/resource/support-center/", onClick: () => onNavigate?.(getResourceRoute("supportcenter")) },
    { label: "Contact Us", href: "/contact/", onClick: () => onNavigate?.("contact") },
    { label: "Quick Finder", href: "/resource/quick-finder/", onClick: () => onNavigate?.(getResourceRoute("quickfinder")) },
    { label: "Blog", href: "/blog/", onClick: () => onNavigate?.(getResourceRoute("blog")) },
    { label: "Careers", href: "/careers/", onClick: () => onNavigate?.("careers") },
    { label: "About Us", href: "/about/", onClick: () => onNavigate?.("about") },
    { label: "Pricing & Demo", href: "/pricingdemo/", onClick: () => onNavigate?.("pricingdemo") },
    { label: "Reseller & Partner Program", href: "/resellerpartner/", onClick: () => onNavigate?.("resellerpartner") },
  ];

  const legalLinks = [
    { label: "Privacy Policy", href: "/privacypolicy/", onClick: () => onNavigate?.("privacypolicy") },
    { label: "Terms of Service", href: "/termsofservice/", onClick: () => onNavigate?.("termsofservice") },
    { label: "Cookie Policy", href: "/cookiepolicy/", onClick: () => onNavigate?.("cookiepolicy") },
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/company/netgains-technologies-pvt-ltd-",
      icon: Linkedin,
      ariaLabel: "Follow us on LinkedIn"
    },
    {
      name: "Twitter",
      url: "https://twitter.com/NetGainsCEO",
      icon: Twitter,
      ariaLabel: "Follow us on Twitter"
    },
    {
      name: "YouTube",
      url: "https://www.youtube.com/@netgainstechnologies",
      icon: Youtube,
      ariaLabel: "Subscribe to our YouTube channel"
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/netgains_technologies/",
      icon: Instagram,
      ariaLabel: "Follow us on Instagram"
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/NetGainsTechnologiesPvtLtd",
      icon: Facebook,
      ariaLabel: "Follow us on Facebook"
    }
  ];

  return (
    <footer className={`${bgClass} border-t ${borderClass}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8 mb-8">
          {/* Company Description */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <img 
                src={netgainsLogo} 
                alt="NetGains - Making iT Simple" 
                width={804}
                height={354}
                className="h-24 w-auto object-contain sm:h-28"
                loading="lazy"
              />
            </div>
            <p className={`${textClass} max-w-md mb-6 leading-relaxed`}>
              Empowering businesses with cloud-based solutions. From Google Workspace to Microsoft 365, 
              we provide enterprise-grade tools with Indian data residency and compliance.
            </p>
            
            {/* Social Media Links - Enhanced with Icons */}
            <div className="mb-4">
              <h3 className={`${headingClass} mb-3`}>Connect With Us</h3>
              <div className="flex flex-wrap gap-2">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <a 
                      key={social.name}
                      href={social.url}
                      target="_blank" 
                      rel="noopener noreferrer"
                      aria-label={social.ariaLabel}
                      className={`flex items-center justify-center w-11 h-11 rounded-lg ${hoverBgClass} border ${borderClass} transition-colors ${textClass} hover:text-[#E42527]`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Products */}
          {showProducts && (
            <div>
              <h3 className={`${headingClass} mb-4`}>Products</h3>
              <ul className="space-y-3">
                {productCategories.map((category) => (
                  <li key={category.name}>
                    <details className="group">
                      <summary className={`${headingClass} text-sm cursor-pointer list-none flex items-center justify-between mb-2 min-h-[44px] py-1`}>
                        <span>{category.name}</span>
                        <svg className="w-4 h-4 transition-transform group-open:rotate-180 flex-shrink-0 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </summary>
                      <ul className="space-y-2 ml-2">
                        {category.products.map((link) => (
                          <li key={link.label}>
                            <a 
                              href={link.href} 
                              className={`${textClass} hover:text-[#E42527] transition-colors text-sm cursor-pointer inline-block min-h-[44px] py-2`} 
                              onClick={(e) => {
                                if (link.onClick) {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  
                                  // MOBILE ONLY: Aggressive scroll reset before navigation
                                  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) 
                                    || window.innerWidth < 768;
                                  
                                  if (isMobile) {
                                    window.scrollTo(0, 0);
                                    document.documentElement.scrollTop = 0;
                                    document.body.scrollTop = 0;
                                    document.documentElement.style.scrollBehavior = 'auto';
                                    document.body.style.scrollBehavior = 'auto';
                                  }
                                  
                                  link.onClick();
                                }
                              }}
                            >
                              {link.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </details>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Solutions */}
          {showSolutions && (
            <div>
              <h3 className={`${headingClass} mb-4`}>Solutions</h3>
              <ul className="space-y-3">
                {solutionLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(event) => {
                        if (link.onClick) {
                          event.preventDefault();
                          link.onClick();
                        }
                      }}
                      className={`${textClass} hover:text-[#E42527] transition-colors text-sm inline-block min-h-[44px] py-2`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Support */}
          {showSupport && (
            <div>
              <h3 className={`${headingClass} mb-4`}>Support</h3>
              <ul className="space-y-3">
                {supportLinks.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href} 
                      className={`${textClass} hover:text-[#E42527] transition-colors text-sm cursor-pointer inline-block min-h-[44px] py-2`}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        
                        // MOBILE ONLY: Aggressive scroll reset before navigation
                        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) 
                          || window.innerWidth < 768;
                        
                        if (isMobile) {
                          window.scrollTo(0, 0);
                          document.documentElement.scrollTop = 0;
                          document.body.scrollTop = 0;
                          document.documentElement.style.scrollBehavior = 'auto';
                          document.body.style.scrollBehavior = 'auto';
                        }
                        
                        // Special handling for Blog link to ensure it always goes to blog list
                        if (link.label === "Blog") {
                          onNavigate?.(getResourceRoute("blog"));
                        } else if (link.onClick) {
                          link.onClick();
                        }
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Bottom Bar */}
        <div className={`pt-6 border-t ${borderClass} flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4`}>
          <p className={`${textClass} text-sm`}>
            Copyright © {new Date().getFullYear()} NetGains Technologies Pvt. Ltd. All Rights Reserved.
          </p>
          <div className="flex flex-wrap gap-4 sm:gap-6">
            {legalLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`${textClass} hover:text-[#E42527] transition-colors text-sm cursor-pointer inline-block min-h-[44px] py-2`}
                onClick={(e) => {
                  if (link.onClick) {
                    e.preventDefault();
                    link.onClick();
                  }
                }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
