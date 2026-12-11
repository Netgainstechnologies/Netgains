import { useState } from "react";
import { Cloud, LayoutDashboard, Network, Database, Bell, Shield, GitBranch, Upload, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function FeaturesInteractive() {
  const [expandedFeature, setExpandedFeature] = useState<number | null>(null);
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  const coreFeatures = [
    {
      icon: Cloud,
      title: "Multi-Provider DNS Sync",
      description: "Synchronize DNS records across AWS Route53, Cloudflare, Google Cloud DNS, Azure DNS, and more. Single source of truth with automatic propagation.",
      benefits: ["Real-time synchronization", "Conflict detection & resolution", "Bi-directional sync support", "Provider-agnostic management"],
      details: "Our advanced sync engine handles complex DNS topologies with ease. Set up once and let DNSSync maintain consistency across all your providers automatically.",
      color: "#0060b4"
    },
    {
      icon: LayoutDashboard,
      title: "Unified Management Dashboard",
      description: "Manage all your DNS providers from one intuitive interface. No more juggling multiple provider consoles and inconsistent UIs.",
      benefits: ["Single pane of glass", "Role-based access control", "Audit logs & change history", "Bulk operations support"],
      details: "Our dashboard gives you complete visibility into your DNS infrastructure. Filter, search, and manage records across all providers with powerful bulk operations.",
      color: "#0060b4"
    },
    {
      icon: Network,
      title: "DNS Topology Visualization",
      description: "Visualize your DNS architecture with interactive topology maps. Understand dependencies and optimize your DNS infrastructure.",
      benefits: ["Visual zone mapping", "Record dependency graphs", "Provider health status", "Traffic flow analytics"],
      details: "See your entire DNS architecture at a glance. Interactive graphs show relationships between records, helping you identify optimization opportunities.",
      color: "#0060b4"
    },
    {
      icon: Database,
      title: "Advanced Record Management",
      description: "Support for all record types including A, AAAA, CNAME, MX, TXT, SRV, CAA, and more. Smart validation and suggestions.",
      benefits: ["Intelligent validation", "Bulk import/export", "Record versioning", "TTL optimization suggestions"],
      details: "Never lose a DNS change again. Full version history with one-click rollback ensures you can recover from mistakes instantly.",
      color: "#0060b4"
    },
    {
      icon: Bell,
      title: "Health Monitoring & Alerting",
      description: "Continuous monitoring of DNS health across all providers. Get instant alerts on sync failures, misconfigurations, or provider issues.",
      benefits: ["Real-time health checks", "Multi-channel alerts (email, Slack, PagerDuty)", "Custom alert thresholds", "Incident timeline tracking"],
      details: "24/7 monitoring ensures issues are detected before they impact your users. Integrate with your existing alerting infrastructure seamlessly.",
      color: "#0060b4"
    },
    {
      icon: Shield,
      title: "Enterprise Security & Compliance",
      description: "Built-in security controls with SOC 2, ISO 27001 compliance. Encrypted data at rest and in transit with comprehensive audit trails.",
      benefits: ["End-to-end encryption", "2FA & SSO support", "Compliance-ready reporting", "IP whitelisting & API security"],
      details: "Meet the strictest security requirements with granular access controls, complete audit logs, and compliance certifications trusted by Fortune 500 companies.",
      color: "#0060b4"
    },
    {
      icon: GitBranch,
      title: "Change Management & Approvals",
      description: "Implement approval workflows for DNS changes. Stage, review, and roll back changes with confidence using GitOps principles.",
      benefits: ["Approval workflows", "Staged deployments", "One-click rollback", "Change impact analysis"],
      details: "DNS changes follow the same rigorous process as code deployments. Preview changes, require approvals, and deploy with confidence.",
      color: "#0060b4"
    },
    {
      icon: Upload,
      title: "Import & Migration Tools",
      description: "Seamlessly migrate from existing DNS setups. Import zones from BIND files, provider APIs, or manual entry with validation.",
      benefits: ["Zero-downtime migrations", "BIND zone file import", "Provider-to-provider transfer", "Validation & dry-run mode"],
      details: "Migrate to DNSSync without risk. Our tools validate configurations before sync, ensuring zero-downtime transitions from any provider.",
      color: "#0060b4"
    }
  ];

  return (
    <section id="features" className="py-20 bg-[#F8FAFC] relative overflow-hidden">
      {/* Subtle background element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E8F4FC]/50 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div 
              className="inline-flex items-center gap-2 bg-cyan-100 text-cyan-700 px-4 py-2 rounded-full mb-6 transition-all duration-200 hover:bg-cyan-200"
            >
              <Cloud className="w-4 h-4" />
              <span>Core Capabilities</span>
            </div>
            <h2 className="text-4xl mb-4 text-gray-900">
              Enterprise DNS Management Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Click any feature to explore more details
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {coreFeatures.map((feature, index) => {
              const Icon = feature.icon;
              const isExpanded = expandedFeature === index;
              const isHovered = hoveredFeature === index;
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  onHoverStart={() => setHoveredFeature(index)}
                  onHoverEnd={() => setHoveredFeature(null)}
                >
                  <div 
                    className={`relative bg-white rounded-2xl p-6 shadow-lg border-2 overflow-hidden cursor-pointer transition-all duration-200 ${
                      expandedFeature === index 
                        ? 'border-cyan-400 shadow-xl' 
                        : 'border-gray-200 hover:border-cyan-300 hover:shadow-xl'
                    }`}
                    onClick={() => setExpandedFeature(expandedFeature === index ? null : index)}
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div 
                        className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg transition-all duration-200"
                        style={{ backgroundColor: feature.color }}
                      >
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="text-xl text-gray-900 group-hover:text-[#0060b4] transition-colors duration-200">
                            {feature.title}
                          </h3>
                          <div 
                            className="transition-transform duration-200"
                            style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
                          >
                            <ChevronDown className="w-5 h-5 text-gray-400" />
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-4">{feature.description}</p>
                    
                    {/* Benefits - Always visible */}
                    <ul className="space-y-2 mb-4">
                      {feature.benefits.map((benefit, idx) => (
                        <motion.li 
                          key={idx} 
                          className="flex items-start gap-2 text-sm text-gray-700"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.05 + idx * 0.05 }}
                        >
                          <svg className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span>{benefit}</span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* Expanded Details */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4 border-t-2 border-cyan-100">
                            <p className="text-sm text-gray-700 bg-cyan-50 p-4 rounded-lg border-l-4 border-cyan-500">
                              <span className="font-medium text-cyan-900">Why it matters: </span>
                              {feature.details}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Hover indicator - Flat color */}
                    <div
                      className="absolute bottom-0 left-0 right-0 h-1 transition-all duration-200"
                      style={{ 
                        backgroundColor: isHovered ? '#0060b4' : 'transparent',
                        width: isHovered ? '100%' : '0%'
                      }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}