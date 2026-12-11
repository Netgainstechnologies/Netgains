import { useState } from "react";
import { Check, Zap, Building2, Rocket, Users, X } from "lucide-react";
import { Button } from "../ui/button";
import { motion, AnimatePresence } from "motion/react";

interface PricingProps {
  onNavigate?: (page: string) => void;
}

export function PricingInteractive({ onNavigate }: PricingProps) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");
  const [hoveredPlan, setHoveredPlan] = useState<number | null>(null);
  const [showComparison, setShowComparison] = useState(false);

  const plans = [
    {
      name: "Starter",
      icon: Zap,
      description: "Perfect for small teams and growing startups",
      features: [
        { text: "Up to 10 domains", included: true },
        { text: "2 DNS provider connections", included: true },
        { text: "Real-time synchronization", included: true },
        { text: "Basic health monitoring", included: true },
        { text: "Email support", included: true },
        { text: "99.9% uptime SLA", included: true },
        { text: "Basic API access", included: true },
        { text: "Web dashboard", included: true },
        { text: "DNSSEC support", included: false },
        { text: "Git integration", included: false },
        { text: "Priority support", included: false },
        { text: "Approval workflows", included: false },
      ],
      cta: "Get Quote",
      highlight: false,
      color: "#0060b4"
    },
    {
      name: "Professional",
      icon: Building2,
      description: "For professional teams requiring advanced features",
      features: [
        { text: "Up to 50 domains", included: true },
        { text: "4 DNS provider connections", included: true },
        { text: "Advanced health monitoring", included: true },
        { text: "Multi-channel alerts", included: true },
        { text: "DNSSEC support", included: true },
        { text: "Git integration", included: true },
        { text: "Priority support (24/7)", included: true },
        { text: "99.95% uptime SLA", included: true },
        { text: "Full API access", included: true },
        { text: "Traffic policies & geo-routing", included: true },
        { text: "Approval workflows", included: true },
        { text: "Advanced reporting", included: true },
      ],
      cta: "Get Quote",
      highlight: true,
      color: "#0060b4"
    },
    {
      name: "Enterprise",
      icon: Rocket,
      description: "For large organizations with complex requirements",
      features: [
        { text: "Unlimited domains", included: true },
        { text: "Unlimited provider connections", included: true },
        { text: "Enterprise-grade monitoring", included: true },
        { text: "Custom integrations", included: true },
        { text: "DNSSEC with custom policies", included: true },
        { text: "Dedicated account manager", included: true },
        { text: "White-glove onboarding", included: true },
        { text: "99.99% uptime SLA", included: true },
        { text: "Custom SLA available", included: true },
        { text: "Advanced security controls", included: true },
        { text: "SSO/SAML integration", included: true },
        { text: "Custom contract terms", included: true },
      ],
      cta: "Contact Sales",
      highlight: false,
      color: "#0060b4"
    },
    {
      name: "MSP / Agency",
      icon: Users,
      description: "Purpose-built for managed service providers",
      features: [
        { text: "Manage 100+ client accounts", included: true },
        { text: "Multi-tenant isolation", included: true },
        { text: "White-label portal", included: true },
        { text: "Centralized billing", included: true },
        { text: "Per-client reporting", included: true },
        { text: "Reseller discounts", included: true },
        { text: "All Professional features", included: true },
        { text: "Priority MSP support", included: true },
        { text: "Partner certification program", included: true },
        { text: "Marketing co-op funds", included: true },
        { text: "99.95% uptime SLA", included: true },
        { text: "Dedicated success manager", included: false },
      ],
      cta: "Contact Sales",
      highlight: false,
      color: "#0060b4"
    }
  ];

  const getPrice = (plan: typeof plans[0]) => {
    if (plan.monthlyPrice === null) return "Custom";
    const price = billingCycle === "monthly" ? plan.monthlyPrice : plan.annualPrice;
    return `₹${price?.toLocaleString('en-IN')}`;
  };

  const getSavings = (plan: typeof plans[0]) => {
    if (plan.monthlyPrice === null || plan.annualPrice === null) return null;
    const monthlyCost = plan.monthlyPrice * 12;
    const savings = monthlyCost - plan.annualPrice;
    const percentage = Math.round((savings / monthlyCost) * 100);
    return { amount: savings, percentage };
  };

  return (
    <section id="pricing" className="py-20 bg-[#F8FAFC] relative overflow-hidden">
      {/* Subtle Background decoration */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-[#E8F4FC]/50 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6 transition-colors duration-200 hover:bg-blue-200"
            >
              <Zap className="w-4 h-4" />
              <span>Simple, Transparent Pricing</span>
            </motion.div>
            <h2 className="text-4xl mb-4 text-gray-900">
              Choose Your Plan
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              All plans include 14-day free trial. No credit card required.
            </p>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className={`text-sm ${billingCycle === 'monthly' ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
                Monthly
              </span>
              <button
                className="relative w-16 h-8 bg-cyan-600 rounded-full active:scale-95 transition-transform duration-100"
                onClick={() => setBillingCycle(billingCycle === "monthly" ? "annual" : "monthly")}
              >
                <div
                  className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-150"
                  style={{
                    transform: billingCycle === "annual" ? "translateX(32px)" : "translateX(0)"
                  }}
                />
              </button>
              <span className={`text-sm ${billingCycle === 'annual' ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
                Annual
              </span>
              {billingCycle === "annual" && (
                <span className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full transition-opacity duration-100">
                  Save up to 17%
                </span>
              )}
            </div>

            {/* Comparison Toggle */}
            <button
              className="text-sm text-cyan-600 hover:text-cyan-700 underline transition-colors duration-100 min-h-[44px]"
              onClick={() => setShowComparison(!showComparison)}
            >
              {showComparison ? "Hide" : "Show"} detailed comparison
            </button>
          </motion.div>

          {/* Pricing Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {plans.map((plan, index) => {
              const Icon = plan.icon;
              const savings = getSavings(plan);
              const isHovered = hoveredPlan === index;
              
              return (
                <div 
                  key={index}
                  className={`
                    relative bg-white rounded-2xl shadow-xl border-2 overflow-hidden hover:shadow-2xl transition-all duration-150
                    ${plan.highlight ? 'border-blue-500 lg:scale-105' : 'border-gray-200'}
                  `}
                  onMouseEnter={() => setHoveredPlan(index)}
                  onMouseLeave={() => setHoveredPlan(null)}
                >
                  {plan.highlight && (
                    <div className="absolute top-0 left-0 right-0 bg-[#0060b4] text-white text-center py-2 text-sm font-medium">
                      Most Popular
                    </div>
                  )}
                  
                  <div className={`p-8 ${plan.highlight ? 'pt-12' : ''}`}>
                    {/* Plan Icon & Name */}
                    <div className="mb-6">
                      <div 
                        className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 shadow-lg"
                        style={{ backgroundColor: plan.color }}
                      >
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="text-2xl text-gray-900 mb-2">{plan.name}</h3>
                      <p className="text-sm text-gray-600">{plan.description}</p>
                    </div>

                    {/* CTA Button */}
                    <Button 
                      className={`w-full mb-6 transition-all duration-200 ${plan.highlight ? 'bg-[#0060b4] hover:bg-[#004d94] text-white shadow-lg hover:shadow-xl' : 'bg-gray-100 hover:bg-gray-200 text-gray-900'}`}
                      onClick={() => onNavigate?.("contact?service=dnssync")}
                    >
                      {plan.cta}
                    </Button>

                    {/* Features */}
                    <AnimatePresence mode="wait">
                      {!showComparison ? (
                        <motion.ul 
                          key="basic-features"
                          className="space-y-3"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          {plan.features.filter(f => f.included).slice(0, 8).map((feature, idx) => (
                            <motion.li 
                              key={idx} 
                              className="flex items-start gap-3"
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.05 }}
                            >
                              <Check className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                              <span className="text-sm text-gray-700">{feature.text}</span>
                            </motion.li>
                          ))}
                        </motion.ul>
                      ) : (
                        <motion.ul 
                          key="all-features"
                          className="space-y-2"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          {plan.features.map((feature, idx) => (
                            <motion.li 
                              key={idx} 
                              className="flex items-start gap-3"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: idx * 0.02 }}
                            >
                              {feature.included ? (
                                <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                              ) : (
                                <X className="w-4 h-4 text-gray-300 flex-shrink-0 mt-0.5" />
                              )}
                              <span className={`text-xs ${feature.included ? 'text-gray-700' : 'text-gray-400'}`}>
                                {feature.text}
                              </span>
                            </motion.li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Enterprise CTA - Flat Design */}
          <div 
            className="bg-[#1F2937] rounded-2xl p-8 md:p-12 text-white text-center transition-shadow duration-200 hover:shadow-2xl"
          >
            <h3 className="text-3xl mb-4">Need a Custom Solution?</h3>
            <p className="text-xl text-gray-300 mb-6 max-w-3xl mx-auto">
              We work with enterprises and MSPs to design custom DNS infrastructure solutions. 
              Volume discounts, custom SLAs, and dedicated support available.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button 
                size="lg"
                className="bg-white text-gray-900 hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl"
                onClick={() => onNavigate?.("contact?service=dnssync")}
              >
                Contact Sales Team
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-white bg-transparent text-white hover:bg-white/10 shadow-lg"
                onClick={() => onNavigate?.("contact?service=dnssync")}
              >
                Schedule Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}