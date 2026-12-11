import { Check, Zap, Building2, Rocket, Users } from "lucide-react";
import { Button } from "../ui/button";

interface PricingProps {
  onNavigate?: (page: string) => void;
}

export function Pricing({ onNavigate }: PricingProps) {
  const plans = [
    {
      name: "Starter",
      icon: Zap,
      price: "$99",
      period: "per month",
      description: "Perfect for small teams and growing startups",
      features: [
        "Up to 10 domains",
        "2 DNS provider connections",
        "Real-time synchronization",
        "Basic health monitoring",
        "Email support",
        "99.9% uptime SLA",
        "Basic API access",
        "Web dashboard"
      ],
      cta: "Start Free Trial",
      highlight: false,
      color: "from-cyan-500 to-blue-600"
    },
    {
      name: "Professional",
      icon: Building2,
      price: "$299",
      period: "per month",
      description: "For professional teams requiring advanced features",
      features: [
        "Up to 50 domains",
        "4 DNS provider connections",
        "Advanced health monitoring",
        "Multi-channel alerts (email, Slack, PagerDuty)",
        "DNSSEC support",
        "Git integration",
        "Priority support (24/7)",
        "99.95% uptime SLA",
        "Full API access",
        "Traffic policies & geo-routing",
        "Approval workflows",
        "Advanced reporting"
      ],
      cta: "Start Free Trial",
      highlight: true,
      color: "from-blue-600 to-indigo-600"
    },
    {
      name: "Enterprise",
      icon: Rocket,
      price: "Custom",
      period: "contact sales",
      description: "For large organizations with complex requirements",
      features: [
        "Unlimited domains",
        "Unlimited provider connections",
        "Enterprise-grade monitoring",
        "Custom integrations",
        "DNSSEC with custom policies",
        "Dedicated account manager",
        "White-glove onboarding",
        "99.99% uptime SLA",
        "Custom SLA available",
        "Advanced security controls",
        "SSO/SAML integration",
        "Custom contract terms",
        "Volume discounts"
      ],
      cta: "Contact Sales",
      highlight: false,
      color: "from-indigo-600 to-purple-600"
    },
    {
      name: "MSP / Agency",
      icon: Users,
      price: "$499",
      period: "per month + per-client",
      description: "Purpose-built for managed service providers",
      features: [
        "Manage 100+ client accounts",
        "Multi-tenant isolation",
        "White-label portal",
        "Centralized billing",
        "Per-client reporting",
        "Reseller discounts",
        "All Professional features",
        "Priority MSP support",
        "Partner certification program",
        "Marketing co-op funds",
        "99.95% uptime SLA"
      ],
      cta: "Become a Partner",
      highlight: false,
      color: "from-purple-600 to-pink-600"
    }
  ];

  return (
    <section id="pricing" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-10 sm:mb-12 lg:mb-14">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-4 sm:mb-6 text-sm">
              <Zap className="w-4 h-4" />
              <span>Simple, Transparent Pricing</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 text-gray-900 leading-tight">
              Choose Your Plan
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              All plans include 14-day free trial. No credit card required. Cancel anytime.
            </p>
          </div>

          {/* Pricing Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 lg:gap-8 mb-8 sm:mb-10 lg:mb-12">
            {plans.map((plan, index) => {
              const Icon = plan.icon;
              
              return (
                <div 
                  key={index}
                  className={`
                    relative bg-white rounded-2xl shadow-xl border-2 overflow-hidden
                    ${plan.highlight ? 'border-blue-500 sm:scale-105' : 'border-gray-200'}
                    hover:shadow-2xl transition-all duration-150
                  `}
                >
                  {plan.highlight && (
                    <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-center py-1.5 sm:py-2 text-xs sm:text-sm font-medium">
                      Most Popular
                    </div>
                  )}
                  
                  <div className={`p-5 sm:p-6 md:p-8 ${plan.highlight ? 'pt-10 sm:pt-12' : ''}`}>
                    {/* Plan Icon & Name */}
                    <div className="mb-5 sm:mb-6">
                      <div className={`w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br ${plan.color} rounded-xl flex items-center justify-center mb-3 sm:mb-4`}>
                        <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                      </div>
                      <h3 className="text-xl sm:text-2xl text-gray-900 mb-2 leading-tight">{plan.name}</h3>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{plan.description}</p>
                    </div>

                    {/* Price */}
                    <div className="mb-5 sm:mb-6">
                      <div className="flex items-baseline gap-2 mb-1">
                        <span className="text-3xl sm:text-4xl text-gray-900 leading-tight">{plan.price}</span>
                        {plan.price !== "Custom" && <span className="text-sm sm:text-base text-gray-600">USD</span>}
                      </div>
                      <div className="text-xs sm:text-sm text-gray-600">{plan.period}</div>
                    </div>

                    {/* CTA Button */}
                    <Button 
                      className={`
                        w-full h-11 sm:h-12 mb-5 sm:mb-6 text-sm sm:text-base
                        ${plan.highlight 
                          ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white' 
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-900'}
                      `}
                      onClick={() => onNavigate?.("contact?product=dnssync")}
                    >
                      {plan.cta}
                    </Button>

                    {/* Features */}
                    <ul className="space-y-2 sm:space-y-3">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 sm:gap-3">
                          <Check className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                          <span className="text-xs sm:text-sm text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Enterprise Features Callout */}
          <div className="bg-gradient-to-br from-gray-900 to-indigo-900 rounded-2xl p-6 sm:p-8 md:p-10 lg:p-12 text-white text-center">
            <h3 className="text-2xl sm:text-3xl md:text-4xl mb-3 sm:mb-4 leading-tight">Need a Custom Solution?</h3>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-5 sm:mb-6 max-w-3xl mx-auto leading-relaxed">
              We work with enterprises and MSPs to design custom DNS infrastructure solutions. 
              Volume discounts, custom SLAs, and dedicated support available.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
              <Button 
                className="h-11 sm:h-12 bg-white text-indigo-900 hover:bg-gray-100 text-sm sm:text-base"
                onClick={() => onNavigate?.("contact?product=dnssync")}
              >
                Contact Sales Team
              </Button>
              <Button 
                variant="outline"
                className="h-11 sm:h-12 border-2 border-white bg-white text-gray-900 font-semibold shadow-lg transition-transform duration-150 hover:scale-105 text-sm sm:text-base"
                onClick={() => onNavigate?.("contact?product=dnssync")}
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