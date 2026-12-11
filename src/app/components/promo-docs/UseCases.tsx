import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { ShoppingBag, GraduationCap, Building2, Smartphone, Plane, Heart } from "lucide-react";

export function UseCases() {
  const useCases = [
    {
      icon: ShoppingBag,
      title: "E-Commerce Stores",
      description: "Send product launches, flash sales, abandoned cart reminders, and personalized recommendations to boost revenue.",
      features: [
        "Abandoned cart recovery (35% conversion rate)",
        "Product recommendation emails",
        "Flash sale announcements",
        "Order confirmation & shipping updates"
      ],
      results: "Average 42% increase in repeat purchases"
    },
    {
      icon: GraduationCap,
      title: "EdTech Platforms",
      description: "Keep students engaged with course updates, new content alerts, and personalized learning paths.",
      features: [
        "Course enrollment campaigns",
        "Weekly digest of new content",
        "Certification reminders",
        "Student re-engagement sequences"
      ],
      results: "65% higher course completion rates"
    },
    {
      icon: Building2,
      title: "SaaS Companies",
      description: "Nurture leads, onboard users, and reduce churn with targeted email campaigns and product updates.",
      features: [
        "Onboarding drip campaigns",
        "Feature announcement emails",
        "Usage milestone celebrations",
        "Renewal & upgrade campaigns"
      ],
      results: "28% reduction in churn rate"
    },
    {
      icon: Smartphone,
      title: "Mobile Apps",
      description: "Drive app installs, boost engagement, and re-activate dormant users with smart push campaigns.",
      features: [
        "App install campaigns",
        "Feature update announcements",
        "In-app purchase promotions",
        "User re-activation sequences"
      ],
      results: "3x increase in daily active users"
    },
    {
      icon: Plane,
      title: "Travel & Hospitality",
      description: "Send booking confirmations, travel deals, loyalty rewards, and personalized destination recommendations.",
      features: [
        "Seasonal travel deals",
        "Last-minute offers",
        "Loyalty program updates",
        "Post-trip feedback requests"
      ],
      results: "52% increase in repeat bookings"
    },
    {
      icon: Heart,
      title: "Healthcare & Wellness",
      description: "Send appointment reminders, health tips, wellness content, and medication adherence campaigns.",
      features: [
        "Appointment reminder sequences",
        "Health tip newsletters",
        "Wellness program promotions",
        "Prescription refill reminders"
      ],
      results: "87% appointment show-up rate"
    }
  ];

  return (
    <section id="use-cases" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">Use Cases & Industries</h2>
            <p className="text-xl text-gray-600">
              See how businesses across industries use M3C.promo to drive results
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {useCases.map((useCase, idx) => {
              const Icon = useCase.icon;
              return (
                <Card key={idx} className="p-6 hover:shadow-lg transition-shadow border-orange-200">
                  <div className="bg-orange-100 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-orange-600" />
                  </div>
                  
                  <h3 className="text-xl mb-3">{useCase.title}</h3>
                  <p className="text-gray-600 mb-4">{useCase.description}</p>
                  
                  <div className="mb-4">
                    <div className="text-sm text-gray-500 mb-2">Common Campaigns:</div>
                    <ul className="space-y-1">
                      {useCase.features.map((feature, fIdx) => (
                        <li key={fIdx} className="text-sm text-gray-700 flex items-start gap-2">
                          <span className="text-orange-600 mt-1">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Badge className="bg-green-100 text-green-700 border-green-200 w-full justify-center">
                    {useCase.results}
                  </Badge>
                </Card>
              );
            })}
          </div>

          <Card className="mt-12 p-8 bg-gradient-to-r from-orange-600 to-yellow-500 text-white border-0">
            <div className="text-center">
              <h3 className="text-2xl md:text-3xl mb-4">Your Industry Not Listed?</h3>
              <p className="text-lg mb-6 opacity-90">
                M3C.promo works for any business that needs to send promotional emails at scale. 
                Get in touch and we'll show you how other companies in your industry are succeeding.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-orange-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors">
                  Schedule Demo
                </button>
                <button className="border-2 border-white bg-white text-gray-900 font-semibold px-8 py-3 rounded-lg shadow-lg transition-transform duration-200 hover:scale-105">
                  View All Case Studies
                </button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}