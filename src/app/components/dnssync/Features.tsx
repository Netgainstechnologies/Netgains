import { Cloud, LayoutDashboard, Network, Database, Bell, Shield, GitBranch, Upload } from "lucide-react";

export function Features() {
  const coreFeatures = [
    {
      icon: Cloud,
      title: "Multi-Provider DNS Sync",
      description: "Synchronize DNS records across AWS Route53, Cloudflare, Google Cloud DNS, Azure DNS, and more. Single source of truth with automatic propagation.",
      benefits: ["Real-time synchronization", "Conflict detection & resolution", "Bi-directional sync support", "Provider-agnostic management"]
    },
    {
      icon: LayoutDashboard,
      title: "Unified Management Dashboard",
      description: "Manage all your DNS providers from one intuitive interface. No more juggling multiple provider consoles and inconsistent UIs.",
      benefits: ["Single pane of glass", "Role-based access control", "Audit logs & change history", "Bulk operations support"]
    },
    {
      icon: Network,
      title: "DNS Topology Visualization",
      description: "Visualize your DNS architecture with interactive topology maps. Understand dependencies and optimize your DNS infrastructure.",
      benefits: ["Visual zone mapping", "Record dependency graphs", "Provider health status", "Traffic flow analytics"]
    },
    {
      icon: Database,
      title: "Advanced Record Management",
      description: "Support for all record types including A, AAAA, CNAME, MX, TXT, SRV, CAA, and more. Smart validation and suggestions.",
      benefits: ["Intelligent validation", "Bulk import/export", "Record versioning", "TTL optimization suggestions"]
    },
    {
      icon: Bell,
      title: "Health Monitoring & Alerting",
      description: "Continuous monitoring of DNS health across all providers. Get instant alerts on sync failures, misconfigurations, or provider issues.",
      benefits: ["Real-time health checks", "Multi-channel alerts (email, Slack, PagerDuty)", "Custom alert thresholds", "Incident timeline tracking"]
    },
    {
      icon: Shield,
      title: "Enterprise Security & Compliance",
      description: "Built-in security controls with SOC 2, ISO 27001 compliance. Encrypted data at rest and in transit with comprehensive audit trails.",
      benefits: ["End-to-end encryption", "2FA & SSO support", "Compliance-ready reporting", "IP whitelisting & API security"]
    },
    {
      icon: GitBranch,
      title: "Change Management & Approvals",
      description: "Implement approval workflows for DNS changes. Stage, review, and roll back changes with confidence using GitOps principles.",
      benefits: ["Approval workflows", "Staged deployments", "One-click rollback", "Change impact analysis"]
    },
    {
      icon: Upload,
      title: "Import & Migration Tools",
      description: "Seamlessly migrate from existing DNS setups. Import zones from BIND files, provider APIs, or manual entry with validation.",
      benefits: ["Zero-downtime migrations", "BIND zone file import", "Provider-to-provider transfer", "Validation & dry-run mode"]
    }
  ];

  return (
    <section id="features" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-cyan-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-10 sm:mb-12 lg:mb-14">
            <div className="inline-flex items-center gap-2 bg-cyan-100 text-cyan-700 px-3 sm:px-4 py-2 rounded-full mb-4 sm:mb-6 text-sm">
              <Cloud className="w-4 h-4" />
              <span>Core Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 text-gray-900 leading-tight">
              Enterprise DNS Management Features
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Everything you need to orchestrate DNS at scale with confidence
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-5 sm:gap-6 md:gap-8">
            {coreFeatures.map((feature, index) => {
              const Icon = feature.icon;
              const gradientColors = [
                "from-cyan-500 to-blue-600",
                "from-blue-500 to-indigo-600",
                "from-indigo-500 to-purple-600",
                "from-purple-500 to-pink-600",
                "from-pink-500 to-red-600",
                "from-red-500 to-orange-600",
                "from-orange-500 to-yellow-600",
                "from-yellow-500 to-green-600"
              ];
              
              return (
                <div 
                  key={index}
                  className="group bg-white rounded-2xl p-5 sm:p-6 md:p-8 shadow-lg border-2 border-gray-100 hover:border-cyan-300 hover:shadow-2xl transition-all duration-150"
                >
                  <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                    <div className={`w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br ${gradientColors[index]} rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-150`}>
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg sm:text-xl text-gray-900 mb-2 group-hover:text-cyan-700 transition-colors leading-tight">
                        {feature.title}
                      </h3>
                    </div>
                  </div>
                  
                  <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 leading-relaxed">{feature.description}</p>
                  
                  <ul className="space-y-2">
                    {feature.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-gray-700">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}