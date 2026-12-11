import { AlertCircle, Ban, TrendingDown, XCircle } from "lucide-react";
import { Card, CardContent } from "../ui/card";

export default function PromoProblem() {
  const problems = [
    {
      icon: Ban,
      title: "Emails Land in Spam",
      description: "Generic platforms don't follow ISP-specific guidelines, causing your promotional emails to be flagged as spam by Yahoo, Gmail, and Hotmail."
    },
    {
      icon: TrendingDown,
      title: "Poor Engagement Rates",
      description: "Without AI-powered subject line optimization and spam scoring, your emails fail to capture attention and drive clicks."
    },
    {
      icon: XCircle,
      title: "Complex Campaign Management",
      description: "Building sophisticated drip campaigns and automation flows is difficult without proper visual workflow tools."
    },
    {
      icon: AlertCircle,
      title: "Data Compliance Concerns",
      description: "International email platforms store your customer data overseas, creating compliance risks for Indian businesses."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-orange-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">
              Why Promotional Email is <span className="text-orange-600">Challenging</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Most email platforms treat promotional emails like transactional emails, leading to poor deliverability and low engagement
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {problems.map((problem, index) => {
              const Icon = problem.icon;
              return (
                <Card key={index} className="border-2 border-red-100 bg-white">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6 text-red-600" />
                      </div>
                      <div>
                        <h3 className="text-xl mb-2">{problem.title}</h3>
                        <p className="text-gray-600">{problem.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-8 max-w-3xl mx-auto">
              <p className="text-lg">
                <span className="text-orange-600">M3C.promo solves these problems</span> by combining MailWizz's powerful 
                promotional email capabilities with AI-powered optimization, visual automation builders, and 
                compliance with Yahoo, Gmail, and Hotmail best practices — all hosted in India.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}