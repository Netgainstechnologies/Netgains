import { motion } from "motion/react";
import { Cloud, Server, Globe, CheckCircle } from "lucide-react";

export function DeploymentOptionsFlexCloud() {
  const options = [
    {
      icon: Cloud,
      title: "Fully Managed Cloud",
      description: "Complete SaaS experience with zero infrastructure management",
      features: [
        "Hosted in our SOC 2 certified data centers",
        "Automatic scaling and load balancing",
        "Zero maintenance overhead",
        "Pay-as-you-grow pricing",
        "Fastest time to deployment"
      ],
      bestFor: "Organizations wanting zero infrastructure responsibility"
    },
    {
      icon: Server,
      title: "Private Cloud",
      description: "Dedicated infrastructure for maximum control and isolation",
      features: [
        "Single-tenant environment",
        "Custom hardware configurations",
        "Isolated network segments",
        "Enhanced security & compliance",
        "Predictable performance"
      ],
      bestFor: "Enterprises with strict data sovereignty requirements"
    },
    {
      icon: Globe,
      title: "Hybrid Deployment",
      description: "Best of both worlds—integrate cloud with on-premises infrastructure",
      features: [
        "Seamless on-prem integration",
        "Cloud bursting capabilities",
        "Unified management console",
        "Gradual migration path",
        "Disaster recovery failover"
      ],
      bestFor: "Organizations modernizing existing infrastructure"
    }
  ];

  return (
    <section className="section-spacing-md bg-gray-50">
      <div className="container-standard">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl mb-6 text-gray-900">
            Flexible Deployment Options
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Deploy FlexCloud your way. Choose the deployment model that best fits your 
            security, compliance, and operational requirements.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {options.map((option, index) => {
            const Icon = option.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -8 }}
                className="bg-white border-2 border-[#0b89e3]/30 rounded-2xl p-8 hover:border-[#0b89e3] hover:shadow-2xl transition-all"
              >
                <div className="w-14 h-14 bg-[#0b89e3] rounded-xl flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                
                <h3 className="text-2xl mb-3 text-gray-900">{option.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{option.description}</p>

                <ul className="space-y-3 mb-6">
                  {option.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-6 border-t border-gray-200">
                  <div className="text-xs text-gray-500 uppercase tracking-wide mb-2">Best For</div>
                  <div className="text-sm text-gray-700">{option.bestFor}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}