import { TrendingUp, Mail, Target, Zap } from "lucide-react";

export default function PromoStats() {
  const stats = [
    {
      icon: TrendingUp,
      value: "35%",
      label: "Better Open Rates",
      description: "Than SendGrid & MailChimp"
    },
    {
      icon: Target,
      value: "98.5%",
      label: "Inbox Delivery",
      description: "Following ISP best practices"
    },
    {
      icon: Mail,
      value: "10M+",
      label: "Emails Sent Monthly",
      description: "By our customers"
    },
    {
      icon: Zap,
      value: "100%",
      label: "India Hosted",
      description: "Data never leaves India"
    }
  ];

  return (
    <section className="py-16 bg-white border-y border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-100 rounded-lg mb-4">
                    <Icon className="w-6 h-6 text-orange-600" />
                  </div>
                  <div className="text-4xl text-orange-600 mb-2">{stat.value}</div>
                  <div className="text-gray-900 mb-1">{stat.label}</div>
                  <div className="text-sm text-gray-500">{stat.description}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}