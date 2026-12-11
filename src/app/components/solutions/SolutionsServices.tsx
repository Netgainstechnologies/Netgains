import { 
  ArrowRight,
  Zap
} from "lucide-react";
import { getServiceRoute } from "../../utils/serviceRoutes";

// Import service logos
import m3cLogo from "@/assets/9aa7ec0bcc6cc28f8856898200f65a5abcaaa61b.png";
import spamFenceLogo from "@/assets/9f81a4c1326dff66d005eac28623762e7ffe37e8.png";
import troveLogo from "@/assets/64267e627e614125bf6a90f67464d35883bc0424.png";
import officeConnectLogo from "@/assets/fca9650c264573caf8cf3ced0f5cea4058fa449e.png";
import flexCloudLogo from "@/assets/401a962d05682cfabeaca99e0824c59fbe029b61.png";
import dnsSyncLogo from "@/assets/9218bb85d595ef5a6bf928029d9960765df5ba98.png";
import microsoft365Logo from "@/assets/1e921ab8b769bb1ebfbc5cd05676543c0f774f88.png";
import googleWorkspaceLogo from "@/assets/707751446753a76b3c2470828084b4cdbc08cf1b.png";
import m3cPromoLogo from "@/assets/75ccc72c1b7dc491e11c7493d902be8e1113fe11.png";

interface SolutionsServicesProps {
  onNavigate?: (page: string) => void;
}

export function SolutionsServices({ onNavigate }: SolutionsServicesProps) {
  const services = [
    {
      icon: m3cLogo,
      name: "M3C Quantum",
      solution: "Reliable transactional email delivery",
      description: "Deliver OTPs, password resets, order updates, and critical alerts through a scalable transactional email API.",
      color: "#E42527",
      bgColor: "bg-[#FEE5E5]",
      page: getServiceRoute("m3c"),
      href: "/service/m3c-quantum/"
    },
    {
      icon: m3cPromoLogo,
      name: "M3C Promo",
      solution: "High-volume promotional email delivery",
      description: "Send promotional campaigns with deliverability controls, real-time analytics, and campaign optimization.",
      color: "#F9B21D",
      bgColor: "bg-[#FFF8E5]",
      page: getServiceRoute("promo"),
      href: "/service/m3c-promo/"
    },
    {
      icon: spamFenceLogo,
      name: "DLP (Data Loss Prevention)",
      solution: "Enterprise data protection and compliance",
      description: "Prevent sensitive data leaks with automated policy enforcement, content inspection, and compliance reporting.",
      color: "#089949",
      bgColor: "bg-[#E7F7ED]",
      page: getServiceRoute("dlp"),
      href: "/service/data-loss-prevention/"
    },
    {
      icon: troveLogo,
      name: "Trove.M365",
      solution: "Enterprise email archiving and compliance",
      description: "Automated email archiving with powerful eDiscovery, legal hold, and regulatory compliance tools.",
      color: "#0060b4",
      bgColor: "bg-[#EAF4FB]",
      page: getServiceRoute("trovem365"),
      href: "/service/trove-m365/"
    },
    {
      icon: officeConnectLogo,
      name: "SmartHybrid",
      solution: "Hybrid email infrastructure for seamless migration",
      description: "Migrate from on-premises to cloud email systems with zero downtime and complete data integrity.",
      color: "#226DB4",
      bgColor: "bg-[#E8F1F9]",
      page: getServiceRoute("smarthybrid"),
      href: "/service/smarthybrid/"
    },
    {
      icon: flexCloudLogo,
      name: "FlexCloud",
      solution: "Fully managed cloud infrastructure",
      description: "Enterprise-grade cloud hosting with 24/7 management, automated backups, and 99.99% uptime SLA.",
      color: "#0b89e3",
      bgColor: "bg-[#E3F4FC]",
      page: getServiceRoute("flexcloud"),
      href: "/service/flexcloud-platform/"
    },
    {
      icon: dnsSyncLogo,
      name: "DNSSync",
      solution: "Multi-provider DNS management and synchronization",
      description: "Synchronize DNS records across multiple providers with automated failover and centralized management.",
      color: "#00A9CE",
      bgColor: "bg-[#E5F8FC]",
      page: getServiceRoute("dnssync"),
      href: "/service/dnssync/"
    },
    {
      icon: microsoft365Logo,
      name: "Microsoft 365",
      solution: "Microsoft cloud productivity and collaboration",
      description: "Deploy and manage Microsoft 365 with advanced security, compliance, and 24/7 expert support.",
      color: "#E42527",
      bgColor: "bg-[#FEE5E5]",
      page: getServiceRoute("microsoft365"),
      href: "/service/microsoft365/"
    },
    {
      icon: googleWorkspaceLogo,
      name: "Google Workspace",
      solution: "Google cloud productivity and collaboration",
      description: "Enterprise Google Workspace deployment with enhanced security, migration services, and ongoing management.",
      color: "#F9B21D",
      bgColor: "bg-[#FFF8E5]",
      page: getServiceRoute("googleworkspace"),
      href: "/service/google-workspace/"
    }
  ];

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 bg-[#EAF4FB] border border-[#0060b4]/20 text-[#0060b4] px-4 py-2 rounded-full mb-4 text-sm sm:text-base shadow-sm">
              <Zap className="w-4 h-4" />
              <span className="font-medium">Our Services</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6 text-gray-900">
              Comprehensive <span className="text-[#0060b4]">Cloud Solutions</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Enterprise-grade services designed to solve your most critical business challenges. Each service is professionally managed with 24/7 support.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service, index) => {
              return (
                <a
                  key={service.name}
                  href={service.href}
                  className="group cursor-pointer"
                  onClick={(event) => {
                    if (onNavigate) {
                      event.preventDefault();
                      onNavigate(service.page);
                    }
                  }}
                >
                  <div className={`rounded-xl p-6 border-2 border-gray-200 hover:border-[#0060b4] hover:shadow-2xl transition-all duration-300 h-full flex flex-col ${service.bgColor}`}>
                    {/* Logo and Name */}
                    <div className="flex items-start gap-4 mb-4">
                      <div
                        className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center p-2"
                      >
                        <img 
                          src={service.icon} 
                          alt={service.name} 
                          className="w-full h-full object-contain mix-blend-multiply"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg sm:text-xl text-gray-900 font-semibold mb-1 group-hover:text-[#0060b4] transition-colors">
                          {service.name}
                        </h3>
                      </div>
                    </div>

                    {/* Solution Statement */}
                    <div className="mb-3">
                      <p className="text-sm font-semibold" style={{ color: service.color }}>
                        {service.solution}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-gray-600 mb-4 leading-relaxed flex-1">
                      {service.description}
                    </p>

                    {/* Learn More Link */}
                    <div className="pt-3 border-t border-gray-100">
                      <span className="text-sm text-[#0060b4] font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                        Learn more <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">
              Not sure which service is right for you?
            </p>
            <button
              onClick={() => onNavigate?.('contact')}
              className="inline-flex items-center gap-2 bg-[#0060b4] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#004d91] transition-all shadow-lg hover:shadow-xl"
            >
              Talk to Our Solutions Team
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
