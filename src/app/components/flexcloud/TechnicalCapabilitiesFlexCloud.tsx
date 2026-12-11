import { motion } from "motion/react";
import { Server, Network, Database, Shield, Activity, Code } from "lucide-react";

export function TechnicalCapabilitiesFlexCloud() {
  const capabilities = [
    {
      icon: Server,
      category: "Compute & Storage",
      items: [
        "Customizable vCPU configurations (2-64 cores)",
        "8GB to 512GB RAM per instance",
        "NVMe SSD storage with RAID protection",
        "Hot-add CPU/RAM without downtime",
        "GPU instances available for ML workloads"
      ]
    },
    {
      icon: Network,
      category: "Networking",
      items: [
        "Private VLAN isolation per customer",
        "Public IP allocation & management",
        "VPN connectivity (IPSec, OpenVPN)",
        "Direct Connect / dedicated circuits",
        "IPv4 and IPv6 support"
      ]
    },
    {
      icon: Database,
      category: "Data Management",
      items: [
        "Block storage with instant snapshots",
        "Object storage S3-compatible API",
        "Database-as-a-Service (MySQL, PostgreSQL)",
        "Automated backup retention policies",
        "Point-in-time recovery (PITR)"
      ]
    },
    {
      icon: Shield,
      category: "Security & Access",
      items: [
        "Role-based access control (RBAC)",
        "Multi-factor authentication (MFA)",
        "Encryption at rest (AES-256)",
        "Encryption in transit (TLS 1.3)",
        "Security group firewall rules"
      ]
    },
    {
      icon: Activity,
      category: "Monitoring & Logging",
      items: [
        "Real-time performance metrics",
        "Custom alerting & thresholds",
        "Centralized log aggregation",
        "Application performance monitoring (APM)",
        "Infrastructure health dashboards"
      ]
    },
    {
      icon: Code,
      category: "Integration & API",
      items: [
        "RESTful API for automation",
        "Terraform & Ansible support",
        "Kubernetes orchestration",
        "CI/CD pipeline integration",
        "Webhook notifications"
      ]
    }
  ];

  return (
    <section className="section-spacing-md bg-white">
      <div className="container-standard">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl mb-6 text-gray-900">
            Technical Capabilities
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Enterprise-grade infrastructure with comprehensive technical capabilities designed 
            for demanding workloads and complex architectures.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {capabilities.map((capability, index) => {
            const Icon = capability.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-indigo-300 hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <Icon className="w-5 h-5 text-indigo-600" />
                  </div>
                  <h3 className="text-lg text-gray-900">{capability.category}</h3>
                </div>
                
                <ul className="space-y-2">
                  {capability.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full flex-shrink-0 mt-1.5"></div>
                      <span>{item}</span>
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