import { Button } from "../ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "../ui/card";
import { Check } from "lucide-react";

interface PricingProps {
  onNavigate?: (page: string) => void;
}

const plans = [
  {
    name: "Starter",
    subtitle: "For small teams & startups",
    description: "Tailored pricing based on email volume and basic security needs.",
    features: [
      "Up to 10 users",
      "99.9% spam detection",
      "Basic analytics",
      "Email support",
      "30-day email retention"
    ],
    cta: "Get Quote",
    popular: false
  },
  {
    name: "Professional",
    subtitle: "For growing businesses",
    description: "Custom pricing based on domains, sending volume, and compliance requirements.",
    features: [
      "Up to 100 users",
      "99.99% spam detection",
      "Advanced analytics & reports",
      "Priority support",
      "90-day email retention",
      "Custom filter rules",
      "API access"
    ],
    cta: "Request Pricing",
    popular: true
  },
  {
    name: "Enterprise",
    subtitle: "For large organizations",
    description: "Enterprise-grade setup with dedicated IPs, compliance, and custom SLAs.",
    features: [
      "Unlimited users",
      "99.99% spam detection",
      "Enterprise analytics",
      "24/7 dedicated support",
      "Unlimited email retention",
      "Custom integrations",
      "SLA guarantee",
      "On-premise deployment option"
    ],
    cta: "Talk to Sales",
    popular: false
  }
];

export function Pricing({ onNavigate }: PricingProps) {
  return (
    <section id="pricing" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-white to-[#bad3c1]/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12 lg:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 text-gray-900 font-bold leading-tight">
            Simple, Transparent Pricing
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-[#726e6e] max-w-2xl mx-auto leading-relaxed">
            Choose the plan that fits your needs. All plans include a 14-day free trial.
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative ${plan.popular ? 'border-[#11a958] border-2 shadow-2xl sm:scale-105' : 'border-2 border-[#bad3c1]'} hover:shadow-xl transition-all duration-150`}
            >
              {plan.popular && (
                <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#11a958] to-[#11a958]/90 text-white px-4 sm:px-6 py-1 sm:py-1.5 rounded-full text-sm font-semibold shadow-lg">
                  Most Popular
                </div>
              )}
              
              <CardHeader className="text-center pb-6 sm:pb-8 pt-6 sm:pt-8 px-4 sm:px-6">
                <h3 className="text-xl sm:text-2xl mb-2 text-gray-900 font-bold">{plan.name}</h3>
                <p className="text-sm sm:text-base text-[#726e6e] mb-3">{plan.subtitle}</p>
                <p className="text-sm sm:text-base text-[#726e6e]">{plan.description}</p>
              </CardHeader>
              
              <CardContent className="px-4 sm:px-6">
                <ul className="space-y-2 sm:space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2 sm:gap-3">
                      <Check className="w-4 h-4 sm:w-5 sm:h-5 text-[#11a958] shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm md:text-base text-[#726e6e]">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              
              <CardFooter className="pt-5 sm:pt-6 px-4 sm:px-6">
                <Button 
                  className={`w-full h-11 sm:h-12 font-semibold text-sm sm:text-base ${plan.popular ? 'bg-[#11a958] hover:bg-[#11a958]/90 text-white hover:text-white shadow-lg' : 'border-2 border-[#11a958] text-[#11a958] hover:bg-[#11a958]/10 hover:text-[#11a958]'}`}
                  variant={plan.popular ? 'default' : 'outline'}
                  onClick={() => onNavigate?.("contact?service=SpamFence")}
                >
                  {plan.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        
        <p className="text-center text-[#726e6e] mt-8 sm:mt-10 lg:mt-12 text-sm sm:text-base md:text-lg leading-relaxed max-w-4xl mx-auto">
          SpamFence pricing depends on email volume, domains, IP reputation, and compliance needs. Our team will provide tailored pricing.
        </p>
      </div>
    </section>
  );
}