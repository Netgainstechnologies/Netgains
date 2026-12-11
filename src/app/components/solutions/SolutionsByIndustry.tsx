import { 
  Stethoscope, 
  GraduationCap, 
  Building2, 
  ShoppingCart, 
  Factory,
  Landmark,
  Briefcase,
  TrendingUp,
  ArrowRight
} from "lucide-react";

interface SolutionsByIndustryProps {
  onNavigate?: (page: string) => void;
}

export function SolutionsByIndustry({ onNavigate }: SolutionsByIndustryProps) {
  const industries = [
    {
      icon: Stethoscope,
      title: "Healthcare",
      description: "HIPAA-compliant email and data protection for hospitals, clinics, and medical practices.",
      features: ["Patient Data Security", "HIPAA Compliance", "Secure Communication"],
      iconBg: "#E42527",
      badgeColor: "bg-[#FEE5E5] text-[#E42527]",
      solutions: ["Microsoft 365", "DLP", "SpamFence"],
    },
    {
      icon: GraduationCap,
      title: "Education",
      description: "Scalable email and collaboration tools for schools, colleges, and universities.",
      features: ["Student Email", "Collaboration Tools", "Cost-Effective"],
      iconBg: "#0060b4",
      badgeColor: "bg-[#EAF4FB] text-[#0060b4]",
      solutions: ["Google Workspace", "SmartHybrid", "FlexCloud"],
    },
    {
      icon: Landmark,
      title: "Banking & Finance",
      description: "Ultra-secure communication and compliance for financial institutions.",
      features: ["Data Encryption", "Regulatory Compliance", "Audit Trails"],
      iconBg: "#089949",
      badgeColor: "bg-[#E7F7ED] text-[#089949]",
      solutions: ["DLP", "Trove.OfficeConnect", "SpamFence"],
    },
    {
      icon: ShoppingCart,
      title: "E-Commerce & Retail",
      description: "Reliable transactional email and marketing solutions for online businesses.",
      features: ["Transactional Email", "Marketing Campaigns", "Order Notifications"],
      iconBg: "#F9B21D",
      badgeColor: "bg-[#FFF8E5] text-[#F9B21D]",
      solutions: ["M3C Quantum", "SmartHybrid", "DNSSync"],
    },
    {
      icon: Factory,
      title: "Manufacturing",
      description: "Enterprise email and infrastructure for manufacturing and supply chain operations.",
      features: ["Supply Chain Comms", "Global Teams", "Scalable Infrastructure"],
      iconBg: "#226DB4",
      badgeColor: "bg-[#E8F1F9] text-[#226DB4]",
      solutions: ["Microsoft 365", "FlexCloud", "DNSSync"],
    },
    {
      icon: Building2,
      title: "Real Estate",
      description: "Professional email and document management for real estate firms.",
      features: ["Client Communication", "Document Sharing", "Mobile Access"],
      iconBg: "#0060b4",
      badgeColor: "bg-[#EAF4FB] text-[#0060b4]",
      solutions: ["Google Workspace", "Trove.OfficeConnect", "OfficeConnect"],
    },
    {
      icon: Briefcase,
      title: "Legal Services",
      description: "Secure, compliant communication for law firms and legal departments.",
      features: ["Client Confidentiality", "Email Archiving", "eDiscovery"],
      iconBg: "#089949",
      badgeColor: "bg-[#E7F7ED] text-[#089949]",
      solutions: ["Trove.OfficeConnect", "DLP", "Microsoft 365"],
    },
    {
      icon: TrendingUp,
      title: "Startups & SMBs",
      description: "Cost-effective, scalable solutions that grow with your business.",
      features: ["Flexible Pricing", "Easy Setup", "24/7 Support"],
      iconBg: "#F9B21D",
      badgeColor: "bg-[#FFF8E5] text-[#F9B21D]",
      solutions: ["SmartHybrid", "OfficeConnect", "M3C Quantum"],
    },
  ];

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-[#FAFAFA]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-full mb-4 text-sm sm:text-base shadow-sm">
              <Building2 className="w-4 h-4 text-[#0060b4]" />
              <span className="font-medium">Industry Solutions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6 text-gray-900">
              Built for Your <span className="text-[#0060b4]">Industry</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Every industry has unique challenges. We deliver specialized solutions that meet your specific requirements.
            </p>
          </div>

          {/* Industries Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <div
                  key={industry.title}
                  className="group cursor-pointer"
                  onClick={() => onNavigate?.('contact')}
                >
                  <div className="bg-white rounded-xl p-6 border border-gray-200 hover:border-[#0060b4] hover:shadow-xl transition-all duration-300 h-full">
                    {/* Icon */}
                    <div
                      className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-lg mb-4 shadow-sm"
                      style={{ backgroundColor: industry.iconBg }}
                    >
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                    </div>

                    {/* Title */}
                    <h3 className="text-lg sm:text-xl mb-2 sm:mb-3 text-gray-900 font-semibold group-hover:text-[#0060b4] transition-colors">
                      {industry.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm sm:text-base text-gray-600 mb-4 leading-relaxed">
                      {industry.description}
                    </p>

                    {/* Features */}
                    <ul className="space-y-2 mb-4">
                      {industry.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-xs sm:text-sm text-gray-700">
                          <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: industry.iconBg }} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Solutions Tags */}
                    <div className="flex flex-wrap gap-2">
                      {industry.solutions.map((solution) => (
                        <span
                          key={solution}
                          className={`text-xs px-2.5 py-1 rounded-full font-medium transition-all ${industry.badgeColor}`}
                        >
                          {solution}
                        </span>
                      ))}
                    </div>

                    {/* Hover Arrow */}
                    <div className="mt-4 pt-4 border-t border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-sm text-[#0060b4] font-medium inline-flex items-center gap-1">
                        Learn more <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
