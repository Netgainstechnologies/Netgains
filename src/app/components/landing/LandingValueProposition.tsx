import { motion } from "motion/react";
import { Target, Rocket, BarChart3, Users, Building2, Shield, Zap, TrendingUp } from "lucide-react";

interface LandingValuePropositionProps {
  onNavigate?: (page: string) => void;
}

export function LandingValueProposition({ onNavigate }: LandingValuePropositionProps) {
  const valueProps = [
    {
      icon: Target,
      title: "Business-First Approach",
      description: "Solutions designed around your business goals, not just technology specs. We align our cloud strategies with your revenue targets and operational efficiency.",
      color: "#E42527",
      bgColor: "#FFF5F5",
    },
    {
      icon: Shield,
      title: "Enterprise Security & Compliance",
      description: "ISO 27001 and SOC 2 certified infrastructure with complete India data residency. Meet regulatory requirements while protecting your critical business data.",
      color: "#089949",
      bgColor: "#E6F7EE",
    },
    {
      icon: Rocket,
      title: "Seamless Migration & Onboarding",
      description: "Zero-downtime migrations with dedicated project managers. Our proven methodology ensures your team is productive from day one.",
      color: "#226DB4",
      bgColor: "#E8F1FA",
    },
    {
      icon: TrendingUp,
      title: "Predictable Costs, Measurable ROI",
      description: "Transparent pricing with no hidden fees. Track your cloud investment with detailed analytics showing cost savings and productivity gains.",
      color: "#F9B21D",
      bgColor: "#FFF8E6",
    },
  ];

  const outcomes = [
    {
      metric: "40%",
      label: "Average Cost Reduction",
      description: "Lower IT infrastructure costs",
      icon: BarChart3,
    },
    {
      metric: "3x",
      label: "Faster Deployment",
      description: "Time to market improvement",
      icon: Zap,
    },
    {
      metric: "99.99%",
      label: "Service Availability",
      description: "Guaranteed uptime SLA",
      icon: Shield,
    },
    {
      metric: "500+",
      label: "Enterprise Clients",
      description: "Trusted partnerships",
      icon: Building2,
    },
  ];

  return (
    <section id="value-proposition-section" className="py-8 sm:py-10 lg:py-12 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.2 }}
            className="text-center mb-8 sm:mb-10 lg:mb-12"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.15 }}
              className="inline-flex items-center gap-2 bg-white text-[#226DB4] border border-[#E5E5E5] px-4 py-2 rounded-full mb-4 sm:mb-6 text-sm font-medium shadow-sm"
            >
              <Zap className="w-4 h-4" />
              <span>Why NetGains</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05, duration: 0.2 }}
              className="text-[#1A1A1A] mb-3 sm:mb-4"
            >
              Enterprise Cloud Solutions That Deliver Results
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.2 }}
              className="text-base sm:text-lg text-[#5A5A5A] max-w-3xl mx-auto leading-relaxed"
            >
              Transform your IT infrastructure into a competitive advantage. NetGains combines cutting-edge technology with business expertise to drive measurable outcomes for Indian enterprises.
            </motion.p>
          </motion.div>

          {/* Value Propositions Grid */}
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5 lg:gap-6 mb-10 sm:mb-12">
            {valueProps.map((prop, index) => {
              const Icon = prop.icon;
              return (
                <motion.div
                  key={prop.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.2 }}
                  whileHover={{ y: -4, transition: { duration: 0.15 } }}
                  className="group relative"
                >
                  <div className="relative border border-[#E5E5E5] rounded-xl p-5 sm:p-6 md:p-7 hover:shadow-lg hover:border-[#E42527]/30 transition-all duration-200 overflow-hidden h-full" style={{ backgroundColor: prop.bgColor }}>
                    
                    {/* Icon */}
                    <div className="relative mb-4">
                      <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-lg group-hover:scale-105 transition-transform duration-200" style={{ backgroundColor: prop.color }}>
                        <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="relative text-lg sm:text-xl md:text-2xl font-bold text-[#1A1A1A] mb-2 sm:mb-3">
                      {prop.title}
                    </h3>
                    <p className="relative text-sm sm:text-base text-[#5A5A5A] leading-relaxed">
                      {prop.description}
                    </p>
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