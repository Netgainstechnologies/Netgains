import { Shield, GitBranch, Globe, Code, Users } from "lucide-react";

export function AdvancedCapabilities() {
  const capabilities = [
    {
      icon: Shield,
      title: "DNSSEC Support",
      description: "Full DNSSEC implementation for authenticated DNS responses. Automatically manage KSK/ZSK rotation and DNSSEC validation across all providers.",
      features: ["Automated key rotation", "Cross-provider DNSSEC sync", "Validation monitoring", "DNSSEC policy templates"]
    },
    {
      icon: GitBranch,
      title: "Git Integration",
      description: "Infrastructure-as-code for DNS with Git integration. Manage DNS records in version control, review changes via pull requests, and deploy via CI/CD pipelines.",
      features: ["GitOps workflow", "PR-based reviews", "CI/CD integration", "Terraform compatibility"]
    },
    {
      icon: Globe,
      title: "Traffic Policies & Geo-Routing",
      description: "Advanced traffic management with geo-routing, weighted routing, failover policies, and latency-based routing across all connected providers.",
      features: ["Geo-location routing", "Weighted load balancing", "Health-based failover", "Latency optimization"]
    },
    {
      icon: Code,
      title: "API & Automation",
      description: "Comprehensive REST API for programmatic DNS management. Automate DNS operations, integrate with existing tools, and build custom workflows.",
      features: ["RESTful API", "Webhook support", "CLI tools", "SDKs (Python, Go, Node.js)"]
    },
    {
      icon: Users,
      title: "Multi-Tenant MSP Support",
      description: "Purpose-built for MSPs and agencies managing DNS for multiple clients. Isolated tenants, white-labeling, and centralized billing.",
      features: ["Client isolation", "White-label options", "Centralized billing", "Per-client reporting"]
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-[#E8F4FC] text-[#0060b4] px-4 py-2 rounded-full mb-6">
              <Code className="w-4 h-4" />
              <span>Advanced Features</span>
            </div>
            <h2 className="text-4xl mb-4 text-gray-900">
              Enterprise-Grade Capabilities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Go beyond basic DNS management with advanced features designed for 
              complex enterprise and MSP requirements
            </p>
          </div>

          {/* Capabilities Grid */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {capabilities.map((capability, index) => {
              const Icon = capability.icon;
              
              return (
                <div 
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-xl border-2 border-gray-100 hover:border-[#0060b4]/30 hover:shadow-2xl transition-all duration-300"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-16 h-16 bg-[#0060b4] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl text-gray-900 mb-2">{capability.title}</h3>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-6 text-lg">{capability.description}</p>
                  
                  <div className="grid grid-cols-2 gap-3">
                    {capability.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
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