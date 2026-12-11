import { GraduationCap, Target, TrendingUp, Award, Users, Star, Rocket, BookOpen } from "lucide-react";
import { Card } from "../ui/card";

export function Benefits() {
  const benefits = [
    {
      icon: GraduationCap,
      title: "Mentorship & guidance",
      description: "Senior team members (including Rishikesh Somshetti) will guide your growth."
    },
    {
      icon: BookOpen,
      title: "Learning opportunities",
      description: "Access to resources, knowledge sharing, and encouragement to upskill."
    },
    {
      icon: Target,
      title: "Real responsibility",
      description: "Early ownership of meaningful work — not just trivial tasks."
    },
    {
      icon: TrendingUp,
      title: "Performance-led growth",
      description: "Growth and rewards tied to measurable impact and learning."
    },
    {
      icon: Users,
      title: "Supportive culture",
      description: "A team that helps each other and values transparency."
    },
    {
      icon: Award,
      title: "Recognition",
      description: "Real contributions are acknowledged publicly — the list of contributors is one example."
    },
    {
      icon: Rocket,
      title: "A platform to build a career",
      description: "Opportunities to lead, architect, and drive initiatives as you grow."
    }
  ];

  return (
    <section id="benefits" className="py-8 bg-orange-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-4xl mb-4">
              <span className="text-orange-600">🎯</span> What You Can Expect From NetGains
            </h2>
            <p className="text-xl text-gray-600">
              We value contribution and invest in people who show potential and commitment
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index} className="p-6 bg-white border-gray-200 hover:shadow-xl transition-all hover:-translate-y-1">
                  <div className="mb-4">
                    <div className="bg-orange-600 p-3 rounded-lg inline-block">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl mb-2 text-gray-900">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </Card>
              );
            })}
          </div>

          <div className="bg-white border-2 border-orange-300 rounded-2xl p-8 md:p-12">
            <div className="flex items-start gap-4">
              <div className="bg-orange-100 p-4 rounded-full flex-shrink-0">
                <Star className="w-8 h-8 text-orange-600" />
              </div>
              <div>
                <h3 className="text-2xl mb-3">In Return, You Will Find</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  A workplace where your growth matters, where real work gets recognized, and where 
                  mentorship isn't just a buzzword — it's how we operate. NetGains is where careers 
                  are built, not just jobs performed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}