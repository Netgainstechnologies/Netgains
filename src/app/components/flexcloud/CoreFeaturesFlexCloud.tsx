import { motion } from "motion/react";
import { Server, Zap, Shield, Clock, Globe, TrendingUp, Lock, HeadphonesIcon } from "lucide-react";

export function CoreFeaturesFlexCloud() {
  const features = [
    {
      icon: Server,
      title: "Enterprise Compute Resources",
      description: "Dedicated vCPU and memory with guaranteed performance. No noisy neighbor issues—your applications get the resources they need, when they need them.",
      benefits: [
        "Latest Intel/AMD processors",
        "NVMe SSD storage standard",
        "Flexible instance sizing",
        "Vertical & horizontal scaling"
      ]
    },
    {
      icon: Zap,
      title: "High-Performance Network",
      description: "Low-latency network infrastructure with dedicated bandwidth. Built-in DDoS protection and traffic prioritization for optimal application performance.",
      benefits: [
        "10Gbps+ network connectivity",
        "Sub-millisecond latency",
        "DDoS mitigation included",
        "CDN integration ready"
      ]
    },
    {
      icon: Shield,
      title: "Multi-Layer Security",
      description: "Defense-in-depth security architecture with WAF, network firewalls, IDS/IPS, and continuous threat monitoring. Your infrastructure is protected 24/7.",
      benefits: [
        "Web Application Firewall",
        "Next-gen network firewall",
        "Real-time threat detection",
        "Automated security updates"
      ]
    },
    {
      icon: Clock,
      title: "Automated Backup & Recovery",
      description: "Enterprise backup powered by Veeam with instant recovery capabilities. Automated schedules, retention policies, and tested DR procedures.",
      benefits: [
        "Hourly incremental backups",
        "Instant VM recovery",
        "Ransomware protection",
        "Multi-region replication"
      ]
    },
    {
      icon: Globe,
      title: "Hybrid & Multicloud",
      description: "Seamlessly integrate on-premises infrastructure with cloud resources. Manage AWS, Azure, and GCP from a single platform with unified visibility.",
      benefits: [
        "On-prem integration",
        "Cloud bursting support",
        "Unified management console",
        "Cost optimization across clouds"
      ]
    },
    {
      icon: TrendingUp,
      title: "Auto-Scaling & Load Balancing",
      description: "Intelligent load distribution with health monitoring and automatic failover. Scale compute resources up or down based on demand patterns.",
      benefits: [
        "Layer 4 & Layer 7 balancing",
        "SSL/TLS termination",
        "Health checks & auto-failover",
        "Traffic-based scaling"
      ]
    },
    {
      icon: Lock,
      title: "Compliance Ready",
      description: "Pre-configured compliance frameworks for SOC 2, HIPAA, PCI-DSS, and GDPR. Automated audit trails, reporting, and continuous compliance monitoring.",
      benefits: [
        "SOC 2 Type II certified",
        "HIPAA compliance support",
        "PCI-DSS Level 1 ready",
        "GDPR data protection"
      ]
    },
    {
      icon: HeadphonesIcon,
      title: "Proactive Monitoring & Support",
      description: "24/7 infrastructure monitoring with intelligent alerting and automated remediation. Expert support team available whenever you need them.",
      benefits: [
        "<5 min response time",
        "Proactive issue detection",
        "Automated incident response",
        "Dedicated account manager"
      ]
    }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-12 lg:mb-14"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 md:mb-6 text-gray-900 leading-tight">
            Core Features & Benefits
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Every FlexCloud deployment includes enterprise-grade features that would typically 
            require complex configurations and multiple vendors. We've integrated it all.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.15 }}
                whileHover={{ y: -5 }}
                className="bg-white border-2 border-gray-200 rounded-xl p-4 sm:p-5 md:p-6 lg:p-8 hover:border-indigo-300 hover:shadow-xl transition-all duration-150"
              >
                <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base sm:text-lg md:text-xl mb-1 sm:mb-2 text-gray-900 leading-tight">{feature.title}</h3>
                  </div>
                </div>
                
                <p className="text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed mb-3 sm:mb-4">
                  {feature.description}
                </p>

                <ul className="space-y-2">
                  {feature.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full flex-shrink-0"></div>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}