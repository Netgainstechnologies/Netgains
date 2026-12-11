import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { CheckCircle2, X, Sparkles } from "lucide-react";

export function FeatureComparison() {
  const features = [
    {
      category: "Email Delivery",
      items: [
        { feature: "Deliverability Rate", m3c: "98.5%", sendgrid: "96.2%", mailchimp: "95.8%" },
        { feature: "India Data Center", m3c: true, sendgrid: false, mailchimp: false },
        { feature: "Dedicated IP", m3c: "All plans", sendgrid: "Pro+", mailchimp: "Premium" },
        { feature: "Warm-up Automation", m3c: true, sendgrid: false, mailchimp: false },
      ]
    },
    {
      category: "AI Features",
      items: [
        { feature: "AI Spam Scoring", m3c: true, sendgrid: false, mailchimp: true },
        { feature: "Subject Line AI", m3c: true, sendgrid: false, mailchimp: true },
        { feature: "Content Generation", m3c: true, sendgrid: false, mailchimp: true },
        { feature: "Send Time Optimization", m3c: true, sendgrid: true, mailchimp: true },
      ]
    },
    {
      category: "Automation",
      items: [
        { feature: "Visual Flow Builder", m3c: true, sendgrid: true, mailchimp: true },
        { feature: "Advanced Conditions", m3c: "Unlimited", sendgrid: "Limited", mailchimp: "Limited" },
        { feature: "Custom Triggers", m3c: true, sendgrid: true, mailchimp: false },
        { feature: "A/B Testing", m3c: "Unlimited", sendgrid: "Limited", mailchimp: "3 variants" },
      ]
    },
    {
      category: "Pricing",
      items: [
        { feature: "Free Tier", m3c: "10K emails", sendgrid: "100/day", mailchimp: "500 emails" },
        { feature: "50K emails/month", m3c: "₹4,999", sendgrid: "₹12,500", mailchimp: "₹15,000" },
        { feature: "100K emails/month", m3c: "₹8,999", sendgrid: "₹22,000", mailchimp: "₹28,000" },
        { feature: "Price per 1K extra", m3c: "₹75", sendgrid: "₹200", mailchimp: "₹250" },
      ]
    }
  ];

  const renderCell = (value: boolean | string) => {
    if (typeof value === "boolean") {
      return value ? (
        <CheckCircle2 className="w-5 h-5 text-green-600 mx-auto" />
      ) : (
        <X className="w-5 h-5 text-gray-400 mx-auto" />
      );
    }
    return <span className="text-sm text-gray-700">{value}</span>;
  };

  return (
    <section id="features" className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-orange-100 text-orange-700 border-orange-200">
              <Sparkles className="w-4 h-4 mr-2" />
              Feature Comparison
            </Badge>
            <h2 className="text-3xl md:text-4xl mb-4">How M3C.promo Compares</h2>
            <p className="text-xl text-gray-600">
              See why businesses choose M3C.promo over SendGrid and MailChimp
            </p>
          </div>

          <div className="space-y-8">
            {features.map((category, idx) => (
              <Card key={idx} className="overflow-hidden border-orange-200">
                <div className="bg-orange-50 px-6 py-4 border-b border-orange-200">
                  <h3 className="text-xl">{category.category}</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left p-4 w-1/3">Feature</th>
                        <th className="text-center p-4 w-1/6 bg-orange-50">
                          <div className="flex items-center justify-center gap-2">
                            <span className="text-orange-600">M3C.promo</span>
                            <Badge className="bg-orange-600 text-white border-0 text-xs">Best</Badge>
                          </div>
                        </th>
                        <th className="text-center p-4 w-1/6">SendGrid</th>
                        <th className="text-center p-4 w-1/6">MailChimp</th>
                      </tr>
                    </thead>
                    <tbody>
                      {category.items.map((item, itemIdx) => (
                        <tr key={itemIdx} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="p-4">{item.feature}</td>
                          <td className="p-4 text-center bg-orange-50/50">
                            {renderCell(item.m3c)}
                          </td>
                          <td className="p-4 text-center">
                            {renderCell(item.sendgrid)}
                          </td>
                          <td className="p-4 text-center">
                            {renderCell(item.mailchimp)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            ))}
          </div>

          <Card className="mt-8 p-6 bg-gradient-to-r from-orange-50 to-yellow-50 border-orange-200">
            <div className="text-center">
              <h3 className="text-2xl mb-4">Why M3C.promo Wins</h3>
              <div className="grid md:grid-cols-3 gap-6 text-sm">
                <div>
                  <CheckCircle2 className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                  <div className="mb-1">Better Deliverability</div>
                  <div className="text-gray-600">98.5% inbox placement with India-optimized infrastructure</div>
                </div>
                <div>
                  <CheckCircle2 className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                  <div className="mb-1">Lower Cost</div>
                  <div className="text-gray-600">Save up to 60% compared to SendGrid and MailChimp</div>
                </div>
                <div>
                  <CheckCircle2 className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                  <div className="mb-1">AI-Powered</div>
                  <div className="text-gray-600">Advanced AI features included in all plans</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
