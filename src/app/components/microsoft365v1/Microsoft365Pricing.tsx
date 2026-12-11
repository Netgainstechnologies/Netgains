import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Check } from "lucide-react";
import { Button } from "../ui/button";

export function Microsoft365Pricing() {
  const plans = [
    {
      name: "Business Basic",
      price: "₹155",
      period: "/user/month",
      popular: false,
      description: "Web and mobile apps for businesses",
      storage: "1 TB",
      features: [
        "Business email (@yourcompany.com)",
        "Web and mobile Office apps only",
        "1 TB OneDrive cloud storage",
        "Microsoft Teams (meetings up to 300)",
        "Exchange Online email hosting",
        "Standard security features",
        "24/7 NetGains support"
      ]
    },
    {
      name: "Business Standard",
      price: "₹850",
      period: "/user/month",
      popular: true,
      description: "Desktop apps + cloud services",
      storage: "1 TB",
      features: [
        "Everything in Business Basic",
        "Desktop Office apps (Word, Excel, PowerPoint)",
        "Outlook desktop application",
        "Microsoft Teams (meetings up to 300)",
        "Webinars & attendee registration",
        "Manage customer appointments",
        "Enhanced security & management",
        "Priority NetGains support"
      ]
    },
    {
      name: "Business Premium",
      price: "₹1,500",
      period: "/user/month",
      popular: false,
      description: "Advanced security & device management",
      storage: "1 TB",
      features: [
        "Everything in Business Standard",
        "Advanced threat protection",
        "Device management (MDM)",
        "Azure Information Protection",
        "Conditional access policies",
        "Advanced compliance tools",
        "Windows 11 business upgrade rights",
        "Dedicated NetGains account manager"
      ]
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "pricing",
      popular: false,
      description: "Enterprise-grade security & compliance",
      storage: "Unlimited",
      features: [
        "Everything in Business Premium",
        "Advanced eDiscovery & audit",
        "Customer Lockbox",
        "Advanced data governance",
        "Insider risk management",
        "Communication compliance",
        "Advanced analytics with Power BI",
        "Dedicated NetGains technical team"
      ]
    }
  ];

  return (
    <section id="pricing" className="py-12 sm:py-16 lg:py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-12 lg:mb-14">
            <Badge className="bg-[#0060b4]/10 text-[#0060b4] border-[#0060b4]/20 hover:bg-[#0060b4]/10 mb-3 sm:mb-4">
              Transparent Pricing
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-5 leading-tight">
              Microsoft 365 Plans for Every Business
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              All plans include NetGains premium support, free migration, and India data center options
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-8 sm:mb-10 lg:mb-11">
            {plans.map((plan, index) => (
              <Card 
                key={index} 
                className={`relative border-2 transition-all duration-150 hover:shadow-xl ${
                  plan.popular 
                    ? 'border-[#0060b4] shadow-lg' 
                    : 'border-gray-200 hover:border-[#0060b4]/20'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 sm:-top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-[#0060b4] text-white hover:shadow-lg text-xs sm:text-sm">
                      Most Popular
                    </Badge>
                  </div>
                )}
                <CardContent className="pt-4 sm:pt-5 p-4 sm:p-6">
                  <div className="mb-4 sm:mb-5">
                    <h3 className="text-lg sm:text-xl mb-2">{plan.name}</h3>
                    <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">{plan.description}</p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl sm:text-4xl font-bold">{plan.price}</span>
                      <span className="text-sm sm:text-base text-gray-500">{plan.period}</span>
                    </div>
                    <div className="mt-2">
                      <Badge variant="outline" className="border-[#0060b4]/30 text-[#0060b4] text-xs">
                        {plan.storage} storage
                      </Badge>
                    </div>
                  </div>

                  <Button 
                    className={`w-full mb-4 sm:mb-5 min-h-[44px] transition-all duration-150 ${
                      plan.popular 
                        ? 'bg-[#0060b4] hover:shadow-lg' 
                        : 'bg-gray-900 hover:bg-gray-800'
                    }`}
                  >
                    {plan.price === "Custom" ? "Contact Sales" : "Get Started"}
                  </Button>

                  <div className="space-y-2 sm:space-y-3">
                    {plan.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-start gap-2 sm:gap-3">
                        <Check className="w-4 h-4 sm:w-5 sm:h-5 text-[#0060b4] flex-shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm text-gray-700 leading-relaxed">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-gray-50 border-gray-200">
            <CardContent className="pt-5 sm:pt-6 p-4 sm:p-6">
              <div className="grid md:grid-cols-2 gap-6 sm:gap-7 items-center">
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
                        <Check className="w-4 h-4 sm:w-5 sm:h-5 text-[#0060b4] flex-shrink-0" />
                        <span className="text-sm sm:text-base text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="text-center md:text-right">
                  <p className="text-base sm:text-lg text-gray-700 mb-4 sm:mb-5 leading-relaxed">
                    Need help choosing the right plan?<br />
                    Talk to our Microsoft 365 experts
                  </p>
                  <Button size="lg" variant="outline" className="border-[#0060b4] text-[#0060b4] hover:shadow-md transition-all duration-150 min-h-[48px] w-full sm:w-auto">
                    Schedule Free Consultation
                  </Button>
                  <p className="text-xs sm:text-sm text-gray-500 mt-3 sm:mt-4">
                    Available Mon-Sat, 9 AM - 7 PM IST
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-6 sm:mt-7 text-center text-xs sm:text-sm text-gray-600">
            <p>Prices are indicative and may vary. Contact us for volume discounts and custom enterprise pricing.</p>
            <p className="mt-2">Annual commitment available with additional discounts.</p>
          </div>
        </div>
      </div>
    </section>
  );
}