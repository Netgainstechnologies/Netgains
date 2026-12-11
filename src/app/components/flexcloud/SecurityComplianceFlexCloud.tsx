import { motion } from "motion/react";
import { Shield, Lock, FileCheck, Eye, AlertTriangle, CheckCircle } from "lucide-react";

export function SecurityComplianceFlexCloud() {
  const securityFeatures = [
    {
      icon: Shield,
      title: "Multi-Layer Security",
      description: "Defense-in-depth architecture with WAF, network firewalls, IDS/IPS, and DDoS protection protecting your infrastructure 24/7."
    },
    {
      icon: Lock,
      title: "Encryption Everywhere",
      description: "AES-256 encryption at rest and TLS 1.3 in transit. All data is encrypted by default with hardware security module (HSM) key management."
    },
    {
      icon: Eye,
      title: "Continuous Monitoring",
      description: "24/7 security operations center monitoring for threats with automated incident response and real-time alerting."
    }
  ];

  const complianceFrameworks = [
    {
      icon: FileCheck,
      name: "SOC 2 Type II",
      description: "Annual third-party audits verifying security, availability, and confidentiality controls",
      status: "Certified"
    },
    {
      icon: Shield,
      name: "HIPAA Ready",
      description: "Infrastructure configured to support HIPAA compliance with BAA available",
      status: "Compliant"
    },
    {
      icon: Lock,
      name: "PCI-DSS Level 1",
      description: "Highest level of payment card security certification for processing transactions",
      status: "Certified"
    },
    {
      icon: AlertTriangle,
      name: "GDPR",
      description: "Data protection controls and processors agreements for EU data residency",
      status: "Compliant"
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
            Enterprise Security & Compliance
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            FlexCloud is built on a foundation of security-first architecture with comprehensive 
            compliance frameworks to meet the strictest regulatory requirements.
          </p>
        </motion.div>

        {/* Security Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {securityFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-indigo-300 hover:shadow-lg transition-all text-center"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-indigo-100 rounded-xl mb-4">
                  <Icon className="w-7 h-7 text-indigo-600" />
                </div>
                <h3 className="text-xl mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Compliance Frameworks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-2xl p-8 sm:p-10"
        >
          <h3 className="text-2xl sm:text-3xl mb-8 text-gray-900 text-center">
            Compliance Certifications
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {complianceFrameworks.map((framework, index) => {
              const Icon = framework.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start gap-4 mb-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="text-lg text-gray-900">{framework.name}</h4>
                        <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">
                          {framework.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{framework.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}