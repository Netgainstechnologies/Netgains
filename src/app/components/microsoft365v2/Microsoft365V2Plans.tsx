import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Check, Star } from "lucide-react";
import { Button } from "../ui/button";

interface Microsoft365V2PlansProps {
  onNavigate?: (page: string) => void;
}

export function Microsoft365V2Plans({ onNavigate }: Microsoft365V2PlansProps) {
  const plans = [
    {
      name: "Business Basic",
      subtitle: "Web & mobile apps only",
      price: "Market-Best Rates",
      period: "",
      popular: false,
      bestFor: "Small teams with basic needs",
      save: null,
      features: [
        { text: "Business email (@yourcompany.com)", highlight: false },
        { text: "50GB mailbox per user", highlight: false },
        { text: "Web & mobile Office apps only", highlight: false },
        { text: "1TB OneDrive storage", highlight: false },
        { text: "Microsoft Teams (up to 300 people)", highlight: false },
        { text: "Standard security", highlight: false },
        { text: "24/7 NetGains support", highlight: true }
      ]
    },
    {
      name: "Business Standard",
      subtitle: "Most popular choice",
      price: "Enterprise Pricing",
      period: "",
      popular: true,
      bestFor: "Growing businesses",
      save: null,
      features: [
        { text: "Everything in Business Basic, plus:", highlight: false },
        { text: "Desktop Office apps (Word, Excel, PPT)", highlight: true },
        { text: "Outlook desktop application", highlight: true },
        { text: "Webinar hosting capabilities", highlight: false },
        { text: "Attendee registration & reporting", highlight: false },
        { text: "Customer appointment booking", highlight: false },
        { text: "Enhanced security controls", highlight: false },
        { text: "Priority NetGains support", highlight: true }
      ]
    },
    {
      name: "Business Premium",
      subtitle: "Advanced security & management",
      price: "Custom Quote Only",
      period: "",
      popular: false,
      bestFor: "Security-focused businesses",
      save: null,
      features: [
        { text: "Everything in Business Standard, plus:", highlight: false },
        { text: "Advanced threat protection", highlight: true },
        { text: "Mobile device management (MDM)", highlight: true },
        { text: "Azure Information Protection", highlight: false },
        { text: "Conditional access policies", highlight: false },
        { text: "Intune endpoint management", highlight: false },
        { text: "Windows 11 Enterprise rights", highlight: false },
        { text: "Dedicated account manager", highlight: true }
      ]
    }
  ];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-[#0060b4]/10 text-[#0060b4] border-[#0060b4]/20 hover:bg-[#0060b4]/10 mb-4">
              Simple, Transparent Pricing
            </Badge>
            <h2 className="text-4xl md:text-5xl mb-6">
              Choose Your Microsoft 365 Plan
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              All plans include free migration, 24/7 support, and SpamFence security integration
            </p>
            
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-4">
              <Badge variant="outline" className="border-green-300 bg-green-50 text-green-700 text-xs sm:text-sm whitespace-nowrap">
                <Star className="w-3 h-3 sm:w-4 sm:h-4 mr-1 flex-shrink-0" />
                2 months free on annual plans
              </Badge>
              <Badge variant="outline" className="border-[#0060b4]/20 bg-[#0060b4]/10 text-[#0060b4] text-xs sm:text-sm whitespace-nowrap">
                Volume discounts for 10+ users
              </Badge>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {plans.map((plan, index) => (
              <Card 
                key={index} 
                className={`relative border-2 transition-all ${
                  plan.popular 
                    ? 'border-[#0060b4] shadow-2xl scale-105' 
                    : 'border-gray-200 hover:border-[#0060b4]/30 hover:shadow-xl'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-[#0060b4] text-white hover:bg-[#0060b4] px-6">
                      ⭐ Most Popular
                    </Badge>
                  </div>
                )}
                <CardContent className="pt-6">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl mb-1">{plan.name}</h3>
                    <p className="text-sm text-gray-600 mb-4">{plan.subtitle}</p>
                    
                    <div className="mb-4">
                      <div className="flex items-baseline justify-center gap-1">
                        <span className="text-xl md:text-2xl lg:text-3xl text-gray-900">{plan.price}</span>
                        <span className="text-sm md:text-base text-gray-600">{plan.period}</span>
                      </div>
                      {plan.save && (
                        <p className="text-sm text-green-600 mt-2">{plan.save}</p>
                      )}
                    </div>

                    <Badge variant="outline" className="border-[#0060b4]/20 text-[#0060b4] mb-6">
                      {plan.bestFor}
                    </Badge>

                    <Button 
                      className={`w-full mb-4 ${
                        plan.popular 
                          ? 'bg-[#0060b4] hover:shadow-lg' 
                          : 'bg-gray-900 hover:bg-gray-800'
                      }`}
                      size="lg"
                      onClick={() => onNavigate?.("contact?service=microsoft365")}
                    >
                      Request Current Pricing
                    </Button>
                  </div>

                  <div className="space-y-3 border-t pt-6">
                    {plan.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-start gap-3">
                        <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                          feature.highlight ? 'text-[#0060b4]' : 'text-green-600'
                        }`} />
                        <span className={`text-sm ${
                          feature.highlight ? 'text-gray-900 font-medium' : 'text-gray-700'
                        }`}>
                          {feature.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Enterprise Plan */}
          <Card className="border-2 border-gray-300 bg-gradient-to-r from-gray-50 to-slate-50">
            <CardContent className="pt-8 pb-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <Badge className="bg-gray-800 text-white hover:bg-gray-900 mb-4">
                    Enterprise
                  </Badge>
                  <h3 className="text-3xl mb-4">Need Enterprise Plans?</h3>
                  <p className="text-gray-600 mb-4">
                    Microsoft 365 E3 and E5 plans with advanced compliance, security, and analytics. 
                    Perfect for large organizations with 100+ users.
                  </p>
                  <ul className="space-y-2 mb-6">
                    {[
                      "Advanced eDiscovery & audit",
                      "Advanced threat protection",
                      "Information protection & governance",
                      "Power BI Pro included",
                      "Custom compliance policies",
                      "Dedicated technical account manager"
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#0060b4]" />
                        <span className="text-sm text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-gray-800 text-gray-800 hover:bg-gray-100 hover:text-gray-800"
                    onClick={() => onNavigate?.("contact?service=microsoft365v2")}
                  >
                    Request Enterprise Quote
                  </Button>
                </div>
                <div className="bg-white rounded-lg p-6 border-2 border-gray-200">
                  <h4 className="text-xl mb-4">What's Included with NetGains</h4>
                  <div className="space-y-3">
                    {[
                      "Free migration from any platform",
                      "Zero-downtime deployment",
                      "User training & documentation",
                      "SpamFence security integration",
                      "24/7 phone & email support",
                      "Dedicated account manager",
                      "90-day post-migration support",
                      "Flexible payment terms"
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="text-center mt-8">
            <p className="text-sm text-gray-600">
              All prices are per user per month, billed annually. Monthly billing available at 10% premium.
            </p>
            <p className="text-sm text-gray-600 mt-2">
              Volume discounts: 10-49 users (5% off) • 50-99 users (10% off) • 100+ users (15% off)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}