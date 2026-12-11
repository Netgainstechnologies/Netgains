import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Check } from "lucide-react";
import { Button } from "../ui/button";

export function GoogleWorkspacePricing() {
  const plans = [
    {
      name: "Business Starter",
      price: "₹125",
      period: "/user/month",
      popular: false,
      description: "Essential business apps for small teams",
      storage: "30 GB",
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

  return (
    <section id="pricing" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-12 lg:mb-14">
            <Badge className="bg-gradient-to-r from-blue-100 to-green-100 text-green-700 border-green-200 hover:bg-gradient-to-r hover:from-blue-100 hover:to-green-100 mb-3 sm:mb-4">
              Transparent Pricing
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6 leading-tight">
              Google Workspace Plans for Every Business
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              All plans include NetGains premium support, free migration, and India data center options
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 mb-8 sm:mb-10 lg:mb-12">
            {plans.map((plan, index) => (
              <Card 
                key={index} 
                className={`relative border-2 transition-all duration-150 hover:shadow-xl ${
                  plan.popular 
                    ? 'border-green-500 shadow-lg' 
                    : 'border-gray-200 hover:border-green-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 sm:-top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-green-600 text-white hover:bg-green-700 text-xs sm:text-sm">
                      Most Popular
                    </Badge>
                  </div>
                )}
                <CardContent className="pt-5 sm:pt-6 p-4 sm:p-6">
                  <div className="mb-5 sm:mb-6">
                    <h3 className="text-lg sm:text-xl mb-2">{plan.name}</h3>
                    <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">{plan.description}</p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl sm:text-4xl font-bold">{plan.price}</span>
                      <span className="text-sm sm:text-base text-gray-500">{plan.period}</span>
                    </div>
                    <div className="mt-2">
                      <Badge variant="outline" className="border-green-300 text-green-700 text-xs">
                        {plan.storage} storage
                      </Badge>
                    </div>
                  </div>

                  <Button 
                    className={`w-full mb-5 sm:mb-6 min-h-[44px] transition-all duration-150 ${
                      plan.popular 
                        ? 'bg-green-600 hover:bg-green-700' 
                        : 'bg-gray-900 hover:bg-gray-800'
                    }`}
                  >
                    {plan.price === "Custom" ? "Contact Sales" : "Get Started"}
                  </Button>

                  <div className="space-y-2 sm:space-y-3">
                    {plan.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-start gap-2 sm:gap-3">
                        <Check className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm text-gray-700 leading-relaxed">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-green-200">
            <CardContent className="pt-5 sm:pt-6 p-4 sm:p-6">
              <div className="grid md:grid-cols-2 gap-6 sm:gap-8 items-center">
                <div>
                  <h3 className="text-xl sm:text-2xl mb-3 sm:mb-4">What's Included with NetGains</h3>
                  <div className="space-y-2">
                    {[
                      "Free migration from any email platform",
                      "24/7 phone, email & ticket support",
                      "India-based support engineers",
                      "SpamFence email security add-on available",
                      "Free DNS configuration assistance",
                      "User training & onboarding sessions",
                      "90-day post-migration support",
                      "Flexible payment terms available"
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-2 sm:gap-3">
                        <Check className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 flex-shrink-0" />
                        <span className="text-sm sm:text-base text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="text-center md:text-right">
                  <p className="text-base sm:text-lg text-gray-700 mb-4 sm:mb-6 leading-relaxed">
                    Need help choosing the right plan?<br />
                    Talk to our Google Workspace experts
                  </p>
                  <Button size="lg" variant="outline" className="border-green-600 text-green-600 hover:bg-green-50 transition-all duration-150 min-h-[48px] w-full sm:w-auto">
                    Schedule Free Consultation
                  </Button>
                  <p className="text-xs sm:text-sm text-gray-500 mt-3 sm:mt-4">
                    Available Mon-Sat, 9 AM - 7 PM IST
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-6 sm:mt-8 text-center text-xs sm:text-sm text-gray-600">
            <p>* Enterprise storage: 5 TB per user minimum, unlimited with 5+ users</p>
            <p className="mt-2">Prices are indicative and may vary. Contact us for volume discounts and custom enterprise pricing.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GoogleWorkspacePricing;