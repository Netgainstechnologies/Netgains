import { Shield, Server, Lock, MapPin, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "../ui/card";

export default function PromoDataSovereignty() {
  const benefits = [
    {
      icon: MapPin,
      title: "100% India Hosted",
      description: "All servers, databases, and backups located exclusively in India on NetGains FlexCloud infrastructure.",
      highlight: "NetGains FlexCloud"
    },
    {
      icon: Lock,
      title: "Data Never Leaves India",
      description: "Your customer lists, email content, and analytics data stays within Indian borders. Complete data sovereignty.",
      highlight: "Full Compliance"
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-grade encryption, regular security audits, and compliance with Indian data protection regulations.",
      highlight: "SOC 2 Ready"
    },
    {
      icon: Server,
      title: "Redundant Infrastructure",
      description: "Multi-region redundancy within India ensures 99.9% uptime SLA with automatic failover protection.",
      highlight: "99.9% Uptime"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-orange-50 via-white to-orange-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full mb-4">
              <Shield className="w-4 h-4" />
              <span className="text-sm">Made in India, Hosted in India</span>
            </div>
            <h2 className="text-4xl mb-4">
              Your Data Stays in <span className="text-orange-600">India</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Unlike international platforms like SendGrid and MailChimp, M3C.promo keeps all your customer data 
              within India's borders on NetGains FlexCloud infrastructure
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index} className="border-2 border-orange-100 bg-white hover:border-orange-200 transition-all hover:shadow-lg">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6 text-orange-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-xl">{benefit.title}</h3>
                          <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded">
                            {benefit.highlight}
                          </span>
                        </div>
                        <p className="text-gray-600">{benefit.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Comparison Box */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-2 border-red-200 bg-red-50/30">
              <CardContent className="pt-6">
                <div className="text-center mb-4">
                  <div className="text-lg text-red-700 mb-2">SendGrid & MailChimp</div>
                  <MapPin className="w-8 h-8 text-red-600 mx-auto" />
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2 text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <span>Data hosted in USA/EU</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <span>Compliance with foreign laws</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <span>Potential data transfer concerns</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-green-200 bg-green-50/30">
              <CardContent className="pt-6">
                <div className="text-center mb-4">
                  <div className="text-lg text-green-700 mb-2">M3C.promo</div>
                  <MapPin className="w-8 h-8 text-green-600 mx-auto" />
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2 text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <span>100% hosted in India</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <span>Full Indian data compliance</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    <span>NetGains FlexCloud infrastructure</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <div className="bg-gradient-to-r from-orange-50 to-orange-50 border-2 border-orange-200 rounded-xl p-8 max-w-3xl mx-auto">
              <Shield className="w-12 h-12 text-orange-600 mx-auto mb-4" />
              <p className="text-lg text-gray-700">
                <span className="text-orange-600">Your customer data is your most valuable asset.</span> Keep it 
                secure and compliant within India's borders with M3C.promo's SaaS platform.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}