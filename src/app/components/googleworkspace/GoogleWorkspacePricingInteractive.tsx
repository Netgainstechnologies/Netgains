import { useState } from "react";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Check, Zap, Building2, Rocket, Users } from "lucide-react";
import { Button } from "../ui/button";
import { motion, AnimatePresence } from "motion/react";

interface GoogleWorkspacePricingInteractiveProps {
  onNavigate?: (page: string) => void;
}

export function GoogleWorkspacePricingInteractive({ onNavigate }: GoogleWorkspacePricingInteractiveProps) {
  const [hoveredPlan, setHoveredPlan] = useState<number | null>(null);
  const [showAllFeatures, setShowAllFeatures] = useState<{ [key: number]: boolean }>({});

  const planIcons = [Zap, Building2, Rocket, Users];

  const plans = [
    {
      name: "Business Starter",
      price: "₹125",
      period: "/user/month",
      popular: false,
      description: "Essential business apps for small teams",
      storage: "30 GB",
      color: "from-blue-500 to-blue-600",
      features: [
        "Custom business email (@yourcompany.com)",
        "100 participant video meetings",
        "30 GB cloud storage per user",
        "Standard security & management",
        "Gmail, Drive, Docs, Sheets, Slides",
        "Chat & Meet collaboration",
        "24/7 NetGains support"
      ]
    },
    {
      name: "Business Standard",
      price: "₹672",
      period: "/user/month",
      popular: true,
      description: "Enhanced collaboration for growing teams",
      storage: "2 TB",
      color: "from-green-500 to-green-600",
      features: [
        "Everything in Business Starter",
        "150 participant video meetings + recording",
        "2 TB cloud storage per user",
        "Enhanced security & management",
        "Shared drives for team collaboration",
        "Advanced Gmail features",
        "eDiscovery, retention & archiving",
        "Priority NetGains support"
      ]
    },
    {
      name: "Business Plus",
      price: "₹1,260",
      period: "/user/month",
      popular: false,
      description: "Advanced security & compliance",
      storage: "5 TB",
      color: "from-yellow-500 to-yellow-600",
      features: [
        "Everything in Business Standard",
        "500 participant video meetings + attendance tracking",
        "5 TB cloud storage per user",
        "Advanced security & compliance",
        "Data loss prevention (DLP)",
        "Advanced endpoint management",
        "Vault for retention & eDiscovery",
        "Dedicated NetGains account manager"
      ]
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "pricing",
      popular: false,
      description: "Enterprise-grade security & support",
      storage: "Unlimited",
      color: "from-red-500 to-red-600",
      features: [
        "Everything in Business Plus",
        "Unlimited participants video meetings",
        "As much storage as you need*",
        "Enterprise-grade security controls",
        "Advanced DLP & context-aware access",
        "S/MIME encryption",
        "Advanced compliance & reporting",
        "Dedicated NetGains technical team"
      ]
    }
  ];

  const toggleFeatures = (index: number) => {
    setShowAllFeatures(prev => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <section id="pricing" className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
  {/* Section Header */}
  <motion.div 
    className="text-center mb-16"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
  >
    <motion.div whileHover={{ scale: 1.05 }}>
      <Badge className="bg-gradient-to-r from-blue-100 to-green-100 text-green-700 border-green-200 hover:bg-gradient-to-r hover:from-blue-100 hover:to-green-100 mb-4">
        Flexible Pricing
      </Badge>
    </motion.div>

    <h2 className="text-4xl md:text-5xl mb-6">
      Google Workspace Plans for Every Business
    </h2>

    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
      All plans include NetGains premium support, free migration, and India data center options
    </p>
  </motion.div>

  {/* Pricing Cards */}
  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
    {plans.map((plan, index) => {
      const Icon = planIcons[index];
      const isHovered = hoveredPlan === index;
      const showAll = showAllFeatures[index];
      const visibleFeatures = showAll ? plan.features : plan.features.slice(0, 5);

      return (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          onHoverStart={() => setHoveredPlan(index)}
          onHoverEnd={() => setHoveredPlan(null)}
        >
          <Card 
            className={`relative border-2 transition-all h-full ${
              plan.popular 
                ? 'border-green-500 shadow-lg lg:scale-105' 
                : 'border-gray-200'
            }`}
          >
            {plan.popular && (
              <Badge className="bg-green-600 text-white hover:bg-green-700 absolute -top-4 left-1/2 transform -translate-x-1/2">
                Most Popular
              </Badge>
            )}

            <CardContent className="pt-6">
              {/* Icon */}
              <div className={`w-14 h-14 bg-[#4285F4] rounded-xl flex items-center justify-center mb-4 shadow-md transition-shadow duration-150 ${isHovered ? 'shadow-lg' : ''}`}>
                <Icon className="w-7 h-7 text-white" aria-hidden="true" />
              </div>

              {/* Plan Info */}
              <div className="mb-6">
                <h3 className="text-xl mb-2">{plan.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{plan.description}</p>

                {/* Pricing (Text-only, no numbers) */}
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl">
                    {plan.priceLabel}
                  </span>
                </div>

                <div className="mt-2">
                  <Badge variant="outline" className="border-green-300 text-green-700">
                    Volume Discounts Available
                  </Badge>
                </div>
              </div>

              {/* CTA */}
              <div className="mb-6">
                <Button 
                  className={`w-full ${
                    plan.popular 
                      ? 'bg-green-600 hover:bg-green-700' 
                      : 'bg-gray-900 hover:bg-gray-800'
                  }`}
                  aria-label={`Request pricing for ${plan.name}`}
                  onClick={() => onNavigate && onNavigate('contact?service=googleworkspace')}
                >
                  Request Current Pricing
                </Button>
              </div>

              {/* Features */}
              <div className="space-y-3">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={showAll ? 'all' : 'limited'}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {visibleFeatures.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>

                {plan.features.length > 5 && (
                  <button
                    className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 mt-3"
                    onClick={() => toggleFeatures(index)}
                  >
                    <span>{showAll ? "Show less" : `+${plan.features.length - 5} more features`}</span>
                    <motion.span
                      animate={{ rotate: showAll ? 180 : 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      ↓
                    </motion.span>
                  </button>
                )}
              </div>
            </CardContent>

            {/* Hover indicator */}
            <div
              className={`absolute bottom-0 left-0 right-0 h-1 bg-[#4285F4] transition-all duration-150 ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </Card>
        </motion.div>
      );
    })}
  </div>

  {/* Disclaimer */}
  <motion.div 
    className="mt-8 text-center text-sm text-gray-600"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
  >
    <p>* Enterprise storage: 5 TB per user minimum, unlimited with 5+ users</p>
    <p className="mt-2">
      Prices are indicative and may vary. Contact us for volume discounts and custom enterprise pricing.
    </p>
  </motion.div>
</div>

      </div>
    </section>
  );
}

export default GoogleWorkspacePricingInteractive;