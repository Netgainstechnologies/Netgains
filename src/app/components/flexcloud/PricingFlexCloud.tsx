import { motion } from "motion/react";
import { Check, ArrowRight, Star } from "lucide-react";

interface PricingFlexCloudProps {
  onNavigate?: (page: string) => void;
}

export function PricingFlexCloud({ onNavigate }: PricingFlexCloudProps) {
  const plans = [
    {
      name: "Starter",
      description: "Perfect for growing businesses and startups",
      features: [
        "2 vCPU, 8GB RAM",
        "100GB NVMe Storage",
        "Standard Support (12x5)",
        "99.9% Uptime SLA",
        "Basic Security Suite",
        "Daily Backups",
        "Email & Chat Support",
        "Standard Monitoring"
      ],
      cta: "Get Quote",
      highlighted: false,
    },
    {
      name: "Professional",
      description: "For established businesses with demanding workloads",
      features: [
        "8 vCPU, 32GB RAM",
        "500GB NVMe Storage",
        "Priority Support (24x7)",
        "99.99% Uptime SLA",
        "Advanced Security + WAF",
        "Hourly Backups",
        "Load Balancer Included",
        "HA/DR Services",
        "Enhanced Monitoring",
        "Dedicated Account Manager"
      ],
      cta: "Request Demo",
      highlighted: true,
    },
    {
      name: "Enterprise",
      description: "Tailored solutions for mission-critical operations",
      features: [
        "Custom Configuration",
        "Unlimited Storage Options",
        "Dedicated Support Team",
        "99.99%+ Uptime SLA",
        "Enterprise Security Suite",
        "Continuous Backup (RPO <15m)",
        "All Managed Services",
        "Custom SLA Available",
        "White-Glove Onboarding",
        "Strategic Planning Sessions",
        "Custom Integrations"
      ],
      cta: "Contact Sales",
      highlighted: false,
    },
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.15 }}
          className="text-center mb-10 sm:mb-12 lg:mb-14"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 md:mb-6 text-gray-900 leading-tight">
            Transparent, Predictable Pricing
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            No hidden fees, no surprise charges. All plans include fully managed services, 
            24/7 support, and enterprise-grade security. Scale up or down as needed.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 mb-8 sm:mb-10 lg:mb-12">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.15 }}
              whileHover={{ y: -5 }}
              className={`relative bg-white rounded-2xl p-5 sm:p-6 md:p-8 border-2 transition-all duration-150 ${
                plan.highlighted
                  ? 'border-[#0b89e3] shadow-2xl'
                  : 'border-gray-200 hover:border-[#0b89e3]/50 hover:shadow-lg'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2">
                  <div className="bg-[#0b89e3] text-white px-3 sm:px-4 py-1 rounded-full font-semibold text-xs sm:text-sm flex items-center gap-1">
                    <Star className="w-3 h-3 fill-white" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-5 sm:mb-6">
                <h3 className="font-semibold text-gray-900 text-lg sm:text-xl mb-2 leading-tight">
                  {plan.name}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-xs sm:text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <motion.button
                onClick={() => onNavigate?.('contact?service=flexcloud')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className={`w-full h-11 sm:h-12 px-4 sm:px-6 rounded-lg font-semibold transition-all duration-150 flex items-center justify-center gap-2 text-sm sm:text-base ${
                  plan.highlighted
                    ? 'bg-[#0b89e3] text-white hover:bg-[#0a78cb] shadow-lg'
                    : 'bg-white border-2 border-[#0b89e3] text-[#0b89e3] hover:bg-[#e3f4fc]'
                }`}
              >
                {plan.cta}
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.15 }}
          className="text-center bg-white border border-gray-200 rounded-xl p-5 sm:p-6"
        >
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            All plans include 24/7 support, automated monitoring, security updates, and compliance reporting.{' '}
            <button
              onClick={() => onNavigate?.('contact?service=flexcloud')}
              className="text-[#0b89e3] hover:text-[#0a78cb] font-semibold"
            >
              Contact us for volume discounts and custom configurations →
            </button>
          </p>
        </motion.div>
      </div>
    </section>
  );
}