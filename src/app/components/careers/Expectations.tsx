import { Target, Zap, BookOpen, Award, MessageSquare, Users, Shield, Heart } from "lucide-react";
import { Card } from "../ui/card";

export function Expectations() {
  const expectations = [
    {
      icon: Target,
      title: "Take ownership of your work",
      description: "Own tasks end-to-end. Do not pass responsibility without proper handover."
    },
    {
      icon: Zap,
      title: "Be proactive",
      description: "Anticipate problems, propose solutions, and raise issues early."
    },
    {
      icon: BookOpen,
      title: "Learn continuously",
      description: "Invest time in upskilling (online courses, documentation, peer learning). Share knowledge in team sessions."
    },
    {
      icon: Award,
      title: "Deliver quality",
      description: "Test thoroughly, follow coding/operational standards, and document decisions."
    },
    {
      icon: MessageSquare,
      title: "Communicate clearly",
      description: "Provide timely updates, be transparent about blockers, and keep stakeholders informed."
    },
    {
      icon: Users,
      title: "Collaborate as a team",
      description: "Help colleagues, accept feedback, and participate in collective problem-solving."
    },
    {
      icon: Shield,
      title: "Respect discipline and ethics",
      description: "Be punctual, follow processes, and maintain data/security best practices."
    },
    {
      icon: Heart,
      title: "Put the customer first",
      description: "Design and deliver solutions that make customers' lives easier."
    }
  ];

  return (
    <section id="expectations" className="py-8 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-4xl mb-4">
              <span className="text-orange-600">✅</span> What We Expect From You
            </h2>
            <p className="text-xl text-gray-600">
              We expect every team member to act with professionalism and ownership
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {expectations.map((expectation, index) => {
              const Icon = expectation.icon;
              return (
                <Card key={index} className="p-6 border-gray-200 hover:border-orange-300 hover:shadow-lg transition-all">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="bg-orange-100 p-3 rounded-lg">
                        <Icon className="w-6 h-6 text-orange-600" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl mb-2 text-gray-900">{expectation.title}</h3>
                      <p className="text-gray-600">{expectation.description}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}