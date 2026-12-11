import { motion } from "motion/react";
import { Building2, Shield, Server, Zap } from "lucide-react";

export function ExecutiveSummaryFlexCloud() {
  const perfectFor = [
    {
      icon: Building2,
      title: "Enterprise Organizations",
      description: "Running mission-critical applications requiring guaranteed uptime and performance"
    },
    {
      icon: Shield,
      title: "Regulated Industries",
      description: "Healthcare, finance, and sectors demanding SOC 2, HIPAA, and PCI-DSS compliance"
    },
    {
      icon: Server,
      title: "Growing Businesses",
      description: "Teams needing scalable infrastructure without the overhead of managing it"
    },
    {
      icon: Zap,
      title: "DevOps Teams",
      description: "Organizations seeking fully managed cloud with expert 24/7 support included"
    }
  ];

  return (
    <section className="section-spacing-md bg-white">
      <div className="container-standard">
        {/* Executive Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl mb-6 sm:mb-8 text-gray-900">Executive Summary</h2>
          
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl p-6 sm:p-8">
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                <strong className="text-gray-900">FlexCloud Platform</strong> is a fully managed private cloud infrastructure solution designed for enterprises that demand the highest levels of performance, security, and reliability. Unlike traditional cloud hosting or self-managed infrastructure, FlexCloud delivers a complete platform with integrated services—load balancing, high availability/disaster recovery, enterprise-grade security, and multicloud management—all fully managed by our expert team.
              </p>
              
              <p className="text-gray-700 leading-relaxed mb-4">
                The platform provides guaranteed <strong className="text-indigo-600">99.99% uptime SLA</strong>, SOC 2 Type II certification, and 24/7 expert support as standard. Your infrastructure is deployed across multiple availability zones with automatic failover, ensuring your applications remain online even during hardware failures or maintenance windows. All security updates, patches, monitoring, and optimization are handled by our team—eliminating the operational burden from your organization.
              </p>
              
              <p className="text-gray-700 leading-relaxed mb-4">
                FlexCloud includes a comprehensive suite of managed services out of the box: intelligent load balancing with SSL termination, Veeam-powered backup with instant recovery, enterprise WAF and network firewalls, and seamless hybrid/multicloud integration. These aren't add-ons—they're core platform capabilities included in your subscription, providing enterprise-grade infrastructure without enterprise-grade complexity.
              </p>

              <p className="text-gray-700 leading-relaxed">
                With flexible deployment options, predictable pricing, and white-glove migration support, FlexCloud transforms your infrastructure from a technical liability into a strategic advantage. Focus on building your products while we ensure your infrastructure performs flawlessly, stays secure, and scales with your growth.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Perfect For Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl mb-8 text-gray-900 text-center">Perfect For</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {perfectFor.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-indigo-400 hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-indigo-600" />
                  </div>
                  <h4 className="text-lg mb-2 text-gray-900">{item.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
