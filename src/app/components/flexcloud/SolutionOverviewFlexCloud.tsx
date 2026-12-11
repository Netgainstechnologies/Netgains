import { motion } from "motion/react";
import { Server, Shield, Headphones, Zap, CheckCircle } from "lucide-react";

export function SolutionOverviewFlexCloud() {
  const solutionPillars = [
    {
      icon: Server,
      title: "Fully Managed Infrastructure",
      description: "We handle everything—provisioning, monitoring, patching, optimization, and scaling. You get enterprise-grade infrastructure without the operational burden."
    },
    {
      icon: Shield,
      title: "Enterprise Security & Compliance",
      description: "SOC 2 Type II certified platform with comprehensive compliance frameworks. WAF, firewalls, encryption, and continuous security monitoring included."
    },
    {
      icon: Zap,
      title: "High Availability by Design",
      description: "Multi-zone architecture with automatic failover, load balancing, and tested DR procedures. 99.99% uptime SLA backed by our guarantee."
    },
    {
      icon: Headphones,
      title: "24/7 Expert Support",
      description: "Access to cloud infrastructure experts around the clock. <5 minute response time for critical issues. Proactive monitoring and alerting."
    }
  ];

  const keyCapabilities = [
    "Intelligent load balancing with SSL/TLS termination",
    "Automated HA/DR with <1 hour RTO",
    "Enterprise backup powered by Veeam",
    "Web Application Firewall (WAF) protection",
    "Next-gen network firewall with IDS/IPS",
    "Hybrid cloud and multicloud integration",
    "Cost optimization and resource rightsizing",
    "Automated security patching and updates",
    "Real-time monitoring and alerting",
    "Compliance reporting and audit support",
    "White-glove migration assistance",
    "Predictable, transparent pricing"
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
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm mb-6">
            <CheckCircle className="w-4 h-4" />
            <span>The FlexCloud Solution</span>
          </div>
          <h2 className="text-3xl sm:text-4xl mb-6 text-gray-900">
            Enterprise Infrastructure, Simplified
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            FlexCloud delivers all the power and performance of enterprise infrastructure without 
            the complexity, overhead, or unpredictable costs. It's cloud infrastructure done right.
          </p>
        </motion.div>

        {/* Solution Pillars */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {solutionPillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white border-2 border-indigo-200 rounded-xl p-8 hover:border-indigo-300 hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 bg-indigo-600 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl mb-3 text-gray-900">{pillar.title}</h3>
                <p className="text-gray-600 leading-relaxed">{pillar.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Key Capabilities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gray-50 border border-gray-200 rounded-2xl p-8 sm:p-10"
        >
          <h3 className="text-2xl sm:text-3xl mb-8 text-gray-900 text-center">
            Comprehensive Platform Capabilities
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {keyCapabilities.map((capability, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-start gap-3"
              >
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{capability}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}