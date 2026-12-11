import { 
  Users, 
  Globe, 
  Shield, 
  TrendingUp,
  Cloud,
  Lock,
  Zap,
  Archive,
  CheckCircle2,
  ArrowRight
} from "lucide-react";

interface SolutionsByUseCaseProps {
  onNavigate?: (page: string) => void;
}

export function SolutionsByUseCase({ onNavigate }: SolutionsByUseCaseProps) {
  const useCases = [
    {
      icon: Users,
      title: "Remote & Hybrid Work",
      description: "Enable seamless collaboration for distributed teams with cloud-based email, file sharing, and communication tools.",
      benefits: [
        "Access from anywhere, anytime",
        "Real-time collaboration",
        "Mobile-optimized experience",
        "Secure remote access"
      ],
      solutions: ["Microsoft 365", "Google Workspace", "SmartHybrid"],
      accentColor: "#0060b4",
    },
    {
      icon: Globe,
      title: "Cloud Migration",
      description: "Seamlessly migrate from legacy systems to modern cloud infrastructure with zero downtime and expert support.",
      benefits: [
        "Zero downtime migration",
        "Data integrity guaranteed",
        "Expert migration team",
        "Post-migration support"
      ],
      solutions: ["Microsoft 365", "Google Workspace", "FlexCloud"],
      accentColor: "#226DB4",
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      description: "Meet regulatory requirements with advanced DLP, email security, and compliance-ready archiving solutions.",
      benefits: [
        "GDPR, HIPAA, SOC 2 compliant",
        "Real-time threat detection",
        "Automated compliance reporting",
        "Email encryption & DLP"
      ],
      solutions: ["DLP", "SpamFence", "Trove.OfficeConnect"],
      accentColor: "#E42527",
    },
    {
      icon: TrendingUp,
      title: "Business Growth",
      description: "Scale your infrastructure as you grow with flexible pricing and auto-scaling solutions.",
      benefits: [
        "Pay-as-you-grow pricing",
        "Auto-scaling infrastructure",
        "No long-term contracts",
        "Unlimited scalability"
      ],
      solutions: ["FlexCloud", "SmartHybrid", "DNSSync"],
      accentColor: "#089949",
    },
    {
      icon: Cloud,
      title: "Multi-Cloud Strategy",
      description: "Optimize costs and avoid vendor lock-in with hybrid solutions across Microsoft, Google, and OfficeConnect.",
      benefits: [
        "Avoid vendor lock-in",
        "Best-of-breed approach",
        "Unified management",
        "Cost optimization"
      ],
      solutions: ["SmartHybrid", "DNSSync", "FlexCloud"],
      accentColor: "#0060b4",
    },
    {
      icon: Lock,
      title: "Data Sovereignty",
      description: "Keep your data in India with local hosting, ensuring compliance with data residency regulations.",
      benefits: [
        "Data hosted in India",
        "Local compliance",
        "Faster access & latency",
        "Data residency guarantee"
      ],
      solutions: ["All Solutions", "FlexCloud", "OfficeConnect"],
      accentColor: "#089949",
    },
    {
      icon: Zap,
      title: "High-Volume Email",
      description: "Send millions of transactional and marketing emails with enterprise-grade deliverability.",
      benefits: [
        "99.9% deliverability rate",
        "Unlimited sending capacity",
        "Real-time analytics",
        "API integration"
      ],
      solutions: ["M3C Quantum", "M3C.Promo", "DNSSync"],
      accentColor: "#F9B21D",
    },
    {
      icon: Archive,
      title: "Email Archiving & eDiscovery",
      description: "Comply with legal requirements and enable fast eDiscovery with intelligent email archiving.",
      benefits: [
        "Automated archiving",
        "Fast search & retrieval",
        "Legal hold support",
        "Cost-effective storage"
      ],
      solutions: ["Trove.OfficeConnect", "Trove", "Microsoft 365"],
      accentColor: "#226DB4",
    },
  ];

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 bg-[#FAFAFA] border border-gray-200 text-gray-700 px-4 py-2 rounded-full mb-4 text-sm sm:text-base shadow-sm">
              <Zap className="w-4 h-4 text-[#F9B21D]" />
              <span className="font-medium">Solutions by Use Case</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6 text-gray-900">
              Solve Any <span className="text-[#0060b4]">Business Challenge</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Whether you're migrating to the cloud, ensuring compliance, or scaling your business - we have the right solution.
            </p>
          </div>

          {/* Use Cases Grid */}
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            {useCases.map((useCase, index) => {
              const Icon = useCase.icon;
              return (
                <div
                  key={useCase.title}
                  className="group"
                >
                  <div className="bg-white rounded-xl p-6 sm:p-8 border-2 border-gray-200 hover:border-[#0060b4] hover:shadow-xl transition-all duration-300 h-full">
                    {/* Header */}
                    <div className="flex items-start gap-4 mb-6">
                      <div
                        className="rounded-lg p-3 flex-shrink-0"
                        style={{ backgroundColor: `${useCase.accentColor}15` }}
                      >
                        <Icon className="w-6 h-6 sm:w-7 sm:h-7" style={{ color: useCase.accentColor }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg sm:text-xl mb-2 text-gray-900 font-semibold">
                          {useCase.title}
                        </h3>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                          {useCase.description}
                        </p>
                      </div>
                    </div>

                    {/* Benefits */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-gray-900 mb-3">Key Benefits:</h4>
                      <ul className="grid sm:grid-cols-2 gap-2">
                        {useCase.benefits.map((benefit) => (
                          <li key={benefit} className="flex items-start gap-2 text-xs sm:text-sm text-gray-700">
                            <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: useCase.accentColor }} />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Solutions */}
                    <div className="pt-4 border-t border-gray-200">
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-2">
                          {useCase.solutions.slice(0, 2).map((solution) => (
                            <span
                              key={solution}
                              className="text-xs px-3 py-1 bg-[#FAFAFA] text-gray-700 rounded-full font-medium border border-gray-200"
                            >
                              {solution}
                            </span>
                          ))}
                          {useCase.solutions.length > 2 && (
                            <span className="text-xs px-3 py-1 bg-[#FAFAFA] text-gray-700 rounded-full font-medium border border-gray-200">
                              +{useCase.solutions.length - 2} more
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() => onNavigate?.('contact')}
                          className="text-sm font-medium flex-shrink-0 ml-2 inline-flex items-center gap-1 hover:gap-2 transition-all"
                          style={{ color: useCase.accentColor }}
                        >
                          Learn more <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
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
