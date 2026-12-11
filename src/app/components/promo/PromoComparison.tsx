import { Check, X } from "lucide-react";
import { Card, CardContent, CardHeader } from "../ui/card";

export default function PromoComparison() {
  const features = [
    { name: "ISP Best Practices (Yahoo, Gmail, Hotmail)", m3c: true, competitors: false },
    { name: "AI Spam Score Checking", m3c: true, competitors: false },
    { name: "AI Subject Line Optimization", m3c: true, competitors: false },
    { name: "Visual Automation Flow Builder", m3c: true, competitors: "Limited" },
    { name: "ChatGPT Content Generation", m3c: true, competitors: false },
    { name: "Data Hosted in India", m3c: true, competitors: false },
    { name: "MailWizz Platform", m3c: true, competitors: false },
    { name: "Advanced Segmentation", m3c: true, competitors: true },
    { name: "A/B Testing", m3c: true, competitors: true },
    { name: "No Data Transfer Overseas", m3c: true, competitors: false }
  ];

  const stats = [
    { metric: "Open Rate", m3c: "35% Higher", competitors: "Baseline" },
    { metric: "Click Rate", m3c: "28% Higher", competitors: "Baseline" },
    { metric: "Inbox Delivery", m3c: "98.5%", competitors: "92-94%" },
    { metric: "Data Location", m3c: "India", competitors: "USA/EU" }
  ];

  return (
    <section id="comparison" className="py-20" style={{ background: 'linear-gradient(to bottom, #fffbeb, white)' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">
              Why Choose M3C.promo Over <span className="text-orange-600">SendGrid & MailChimp?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Better deliverability, AI-powered optimization, and India-hosted infrastructure at competitive pricing
            </p>
          </div>

          {/* Performance Comparison */}
          <Card className="mb-8 border-2 border-orange-200 bg-white shadow-lg">
            <CardHeader className="bg-gradient-to-r from-orange-50 to-yellow-50 border-b border-orange-100">
              <h3 className="text-2xl text-center">Performance Comparison</h3>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-sm text-gray-600 mb-2">{stat.metric}</div>
                    <div className="text-2xl text-orange-600 mb-1">{stat.m3c}</div>
                    <div className="text-xs text-gray-500">vs. {stat.competitors}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Feature Comparison */}
          <Card className="border-2 bg-white shadow-lg overflow-hidden" style={{ borderColor: '#fde68a' }}>
            <CardHeader className="border-b" style={{ background: 'linear-gradient(to right, #fffbeb, #fef3c7)', borderColor: '#fde68a' }}>
              <div className="grid grid-cols-3 gap-2 sm:gap-4 items-center">
                <div className="text-left">
                  <h3 className="text-sm sm:text-lg">Features</h3>
                </div>
                <div className="text-center">
                  <div className="inline-block bg-orange-500 text-white px-2 py-1 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-base" style={{ backgroundColor: '#EC8366' }}>
                    M3C.promo
                  </div>
                </div>
                <div className="text-center">
                  <div className="inline-block bg-gray-400 text-white px-2 py-1 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-base">
                    <span className="hidden sm:inline">SendGrid / MailChimp</span>
                    <span className="sm:hidden">SG/MC</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-gray-200">
                {features.map((feature, index) => (
                  <div key={index} className="grid grid-cols-3 gap-2 sm:gap-4 items-center p-4 hover:bg-orange-50 transition-colors">
                    <div className="text-gray-700">{feature.name}</div>
                    <div className="flex justify-center">
                      {feature.m3c === true ? (
                        <div className="bg-green-100 rounded-full p-1">
                          <Check className="w-5 h-5 text-green-600" />
                        </div>
                      ) : (
                        <span style={{ color: '#EC8366' }}>{feature.m3c}</span>
                      )}
                    </div>
                    <div className="flex justify-center">
                      {feature.competitors === true ? (
                        <div className="bg-green-100 rounded-full p-1">
                          <Check className="w-5 h-5 text-green-600" />
                        </div>
                      ) : feature.competitors === false ? (
                        <div className="bg-red-100 rounded-full p-1">
                          <X className="w-5 h-5 text-red-600" />
                        </div>
                      ) : (
                        <span className="text-gray-500 text-sm">{feature.competitors}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="mt-8 text-center">
            <p className="text-gray-600 text-lg">
              <span style={{ color: '#EC8366' }}>M3C.promo customers see 35% better open rates</span> compared to 
              SendGrid and MailChimp thanks to ISP-specific optimizations and AI-powered tools.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}