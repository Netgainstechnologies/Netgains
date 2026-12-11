import { motion } from "motion/react";
import { Building2, ShoppingCart, HeartPulse, GraduationCap, Banknote, Smartphone } from "lucide-react";

export function UseCasesFlexCloud() {
  const useCases = [
    {
      icon: Building2,
      industry: "Enterprise SaaS",
      title: "Scalable Application Hosting",
      description: "Deploy and scale your SaaS applications with confidence. FlexCloud provides the infrastructure and managed services needed to support rapid growth without operational overhead.",
      benefits: ["Auto-scaling infrastructure", "Global load balancing", "Multi-region deployment"],
      challenge: "SaaS companies need infrastructure that scales instantly during growth spurts while maintaining performance and uptime.",
      solution: "FlexCloud's auto-scaling and load balancing handle traffic spikes automatically while our 99.99% uptime SLA ensures your application stays online."
    },
    {
      icon: ShoppingCart,
      industry: "E-Commerce",
      title: "High-Performance Retail Infrastructure",
      description: "Handle peak traffic during sales events and ensure zero downtime during checkout. Our platform delivers the speed and reliability online retailers demand.",
      benefits: ["99.99% uptime guarantee", "CDN integration", "DDoS protection"],
      challenge: "E-commerce sites face massive traffic spikes during sales events and cannot afford cart abandonment due to slow performance or downtime.",
      solution: "FlexCloud's intelligent load balancing distributes traffic across multiple servers while our DDoS protection keeps your store online during attacks."
    },
    {
      icon: HeartPulse,
      industry: "Healthcare",
      title: "HIPAA-Compliant Infrastructure",
      description: "Secure patient data with our HIPAA-compliant cloud infrastructure. Full encryption, audit trails, and dedicated support for healthcare applications.",
      benefits: ["HIPAA certified", "End-to-end encryption", "Audit-ready logging"],
      challenge: "Healthcare organizations must protect patient data while meeting strict HIPAA compliance requirements and maintaining application performance.",
      solution: "FlexCloud's SOC 2 and HIPAA-ready infrastructure includes encryption, access controls, and automated compliance reporting out of the box."
    },
    {
      icon: Banknote,
      industry: "Financial Services",
      title: "PCI-DSS Compliant Platform",
      description: "Meet stringent financial industry requirements with our PCI-DSS certified infrastructure and comprehensive security controls.",
      benefits: ["PCI-DSS Level 1", "SOC 2 Type II", "Real-time fraud detection"],
      challenge: "Financial institutions require infrastructure that meets PCI-DSS standards while processing transactions with sub-second latency.",
      solution: "FlexCloud provides PCI-DSS Level 1 compliant infrastructure with integrated WAF, network firewalls, and continuous security monitoring."
    },
    {
      icon: GraduationCap,
      industry: "Education",
      title: "Learning Management Systems",
      description: "Support thousands of concurrent users with reliable infrastructure designed for education platforms and e-learning applications.",
      benefits: ["High concurrency", "Flexible scaling", "Cost-effective"],
      challenge: "Educational institutions need infrastructure that handles enrollment surges and semester peaks without breaking the budget.",
      solution: "FlexCloud's flexible scaling allows you to scale up during peak periods and scale down during breaks, optimizing costs year-round."
    },
    {
      icon: Smartphone,
      industry: "Mobile Apps",
      title: "Backend Infrastructure for Apps",
      description: "Power mobile applications with robust backend infrastructure, APIs, and database services with global reach and low latency.",
      benefits: ["Global CDN", "API management", "Real-time data sync"],
      challenge: "Mobile apps require low-latency API responses globally while handling unpredictable user growth and feature launches.",
      solution: "FlexCloud's multi-region deployment and intelligent load balancing ensure sub-100ms API response times for users worldwide."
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
            Industry Use Cases
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From startups to Fortune 500 companies, FlexCloud powers mission-critical applications 
            across diverse industries with specialized compliance and performance requirements.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-indigo-300 hover:shadow-xl transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div className="text-xs font-semibold text-indigo-600 uppercase tracking-wide">
                    {useCase.industry}
                  </div>
                </div>

                <h3 className="text-xl mb-3 text-gray-900">{useCase.title}</h3>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">{useCase.description}</p>

                <div className="space-y-2 pt-4 border-t border-gray-200">
                  {useCase.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 bg-green-600 rounded-full flex-shrink-0"></div>
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}