import { motion } from "motion/react";
import { AlertCircle, DollarSign, Clock, Shield, Settings, TrendingUp } from "lucide-react";

export function ProblemSectionFlexCloud() {
  const challenges = [
    {
      icon: DollarSign,
      title: "Unpredictable Cloud Costs",
      description: "Public cloud bills spiraling out of control with surprise charges, complex pricing models, and lack of cost visibility making budgeting nearly impossible."
    },
    {
      icon: Clock,
      title: "Infrastructure Management Overhead",
      description: "DevOps teams spending 60%+ of their time on infrastructure maintenance, patching, monitoring, and firefighting instead of building features."
    },
    {
      icon: Shield,
      title: "Security & Compliance Gaps",
      description: "Struggling to meet SOC 2, HIPAA, or PCI-DSS requirements with DIY infrastructure. Audit failures due to configuration drift and missing controls."
    },
    {
      icon: AlertCircle,
      title: "Downtime Risk",
      description: "Single points of failure, lack of proper HA/DR strategy, and no tested recovery procedures putting business continuity at risk."
    },
    {
      icon: Settings,
      title: "Complexity Overload",
      description: "Managing multiple cloud providers, integrating disparate tools, and maintaining expertise across dozens of technologies creating operational chaos."
    },
    {
      icon: TrendingUp,
      title: "Limited Scalability",
      description: "Can't scale quickly enough to meet demand spikes or business growth. Infrastructure becomes the bottleneck to innovation."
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
          <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm mb-6">
            <AlertCircle className="w-4 h-4" />
            <span>The Infrastructure Challenge</span>
          </div>
          <h2 className="text-3xl sm:text-4xl mb-6 text-gray-900">
            Common Infrastructure Challenges
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Organizations struggle with the complexity, cost, and risk of managing modern infrastructure—
            whether it's public cloud, on-premises, or hybrid environments.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {challenges.map((challenge, index) => {
            const Icon = challenge.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white border-2 border-red-200 rounded-xl p-6 hover:border-red-300 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-lg mb-3 text-gray-900">{challenge.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{challenge.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Call-out Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-red-600 text-white rounded-2xl p-8 text-center"
        >
          <h3 className="text-2xl sm:text-3xl mb-4">
            The Cost of Infrastructure Complexity
          </h3>
          <p className="text-lg text-red-50 max-w-3xl mx-auto">
            Organizations waste an average of <strong>35% of their infrastructure budget</strong> on 
            over-provisioned resources, inefficient configurations, and operational overhead. Meanwhile, 
            unplanned downtime costs businesses <strong>$5,600 per minute</strong> on average.
          </p>
        </motion.div>
      </div>
    </section>
  );
}