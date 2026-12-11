import { Globe, HeadphonesIcon, Code, Shield } from "lucide-react";
import { Card, CardContent } from "../ui/card";

export function M3CProblems() {
  const advantages = [
    {
      icon: Shield,
      title: "SLA-Backed 5 Second Delivery",
      description: "Guaranteed sub-5 second delivery with 99.95% uptime SLA. India-hosted MTAs in Mumbai, Bangalore, and Hyderabad ensure optimal routing through local ISPs with real-time monitoring and instant failover protection."
    },
    {
      icon: HeadphonesIcon,
      title: "India-Based 24×7 Deliverability Experts",
      description: "Real deliverability experts based in India, available around the clock. Get instant guidance on sender reputation, SPF/DKIM/DMARC setup, inbox placement, and compliance with Indian regulations."
    },
    {
      icon: Code,
      title: "Simple SMTP + REST API",
      description: "Developer-friendly integration with ready-to-use SDKs for Node.js, Python, PHP, .NET, and more. Switch from any provider in minutes with comprehensive documentation and webhook-driven events."
    },
    {
      icon: Globe,
      title: "Complete Data Sovereignty",
      description: "Your emails, logs, templates, and user data never leave Indian borders. Full data residency in Mumbai and Bangalore data centers ensures compliance with DPDPA localization mandates and eliminates cross-border data transfer risks."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-orange-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">
              Global Email Providers Don't Speak Indian Compliance
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              M3C.quantum ensures your emails, logs, and user data stay in India — helping you stay compliant with DPDPA, IT Act, Stock Exchange Circulars, SEBI, RBI frameworks.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {advantages.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card key={index} className="border-2 border-orange-100 bg-white hover:border-orange-200 transition-colors">
                  <CardContent className="pt-6">
                    <div className="flex gap-4">
                      <div className="shrink-0">
                        <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                          <Icon className="w-6 h-6 text-orange-600" />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-xl mb-2">{item.title}</h3>
                        <p className="text-gray-600">{item.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}