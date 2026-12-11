import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Phone, Shield, IndianRupee, Zap, Users, Award, CheckCircle2 } from "lucide-react";

export function Microsoft365V2WhyChoose() {
  const reasons = [
    {
      icon: Phone,
      title: "Real 24×7 Support, Not Ticket Hell",
      description: "Call us at 3 AM with an email emergency — we answer. No waiting days for Microsoft support tickets. Indian engineers who understand your business context.",
      benefits: [
        "Phone support in Hindi & English",
        "15-minute average response time",
        "Direct access to Microsoft escalations"
      ]
    },
    {
      icon: Shield,
      title: "Security That Actually Works",
      description: "Standard Microsoft 365 security misses 30% of spam. Our SpamFence integration catches 99.9% of threats before they reach your inbox.",
      benefits: [
        "SpamFence email security included",
        "Advanced threat protection setup",
        "Regular security audits & reporting"
      ]
    },
    {
      icon: IndianRupee,
      title: "Transparent Pricing, No Hidden Costs",
      description: "Microsoft's pricing is confusing. We make it simple — what you see is what you pay. No surprise bills, no hidden charges.",
      benefits: [
        "Volume discounts for 10+ users",
        "Flexible payment terms (monthly/annual)",
        "Free migration worth ₹25,000"
      ]
    },
    {
      icon: Zap,
      title: "Setup in Hours, Not Weeks",
      description: "Other partners take weeks to provision Microsoft 365. We get you live the same day with all data migrated and users trained.",
      benefits: [
        "Same-day account provisioning",
        "Free migration from any platform",
        "User training & onboarding included"
      ]
    },
    {
      icon: Users,
      title: "Dedicated Account Manager",
      description: "You're not a ticket number. Every business gets a dedicated account manager who knows your setup and handles escalations.",
      benefits: [
        "Single point of contact",
        "Proactive license management",
        "Quarterly business reviews"
      ]
    },
    {
      icon: Award,
      title: "15+ Years Microsoft Expertise",
      description: "We've been managing Microsoft email since Exchange 2007. We know what works and how to fix what doesn't.",
      benefits: [
        "Certified Microsoft 365 engineers",
        "Experience with 2,500+ deployments",
        "Direct Microsoft partner access"
      ]
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-[#0060b4]/10 text-[#0060b4] border-[#0060b4]/20 hover:bg-[#0060b4]/10 mb-4">
              Why NetGains is Different
            </Badge>
            <h2 className="text-4xl md:text-5xl mb-6">
              Not Your Typical Microsoft Partner
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Most Microsoft partners just sell licenses and disappear. We're your IT partner for the long term.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {reasons.map((reason, index) => (
              <Card key={index} className="border-2 hover:border-[#0060b4]/30 hover:shadow-xl transition-all">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-[#0060b4]/10 rounded-lg flex items-center justify-center mb-4">
                    <reason.icon className="w-6 h-6 text-[#0060b4]" />
                  </div>
                  <h3 className="text-xl mb-3">{reason.title}</h3>
                  <p className="text-gray-600 mb-4">{reason.description}</p>
                  <div className="space-y-2">
                    {reason.benefits.map((benefit, bIndex) => (
                      <div key={bIndex} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-gray-50 border-gray-200">
            <CardContent className="pt-8 pb-8">
              <div className="text-center max-w-3xl mx-auto">
                <h3 className="text-2xl mb-4">The NetGains Difference in Numbers</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div>
                    <div className="text-3xl text-[#0060b4] mb-1">&lt;15 min</div>
                    <div className="text-sm text-gray-600">Avg. Response Time</div>
                  </div>
                  <div>
                    <div className="text-3xl text-[#0060b4] mb-1">99.9%</div>
                    <div className="text-sm text-gray-600">Customer Satisfaction</div>
                  </div>
                  <div>
                    <div className="text-3xl text-[#0060b4] mb-1">Zero</div>
                    <div className="text-sm text-gray-600">Migration Failures</div>
                  </div>
                  <div>
                    <div className="text-3xl text-[#0060b4] mb-1">₹0</div>
                    <div className="text-sm text-gray-600">Hidden Charges</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}