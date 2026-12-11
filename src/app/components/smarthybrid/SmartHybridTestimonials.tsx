import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Quote, Shield, Award, TrendingDown } from "lucide-react";

export function SmartHybridTestimonials() {
  const testimonials = [
    {
      quote: "We cut licensing costs by 38% and kept execs on M365 — deployment took 48 hours.",
      author: "Rajesh Kumar",
      role: "IT Head",
      company: "TechCorp India",
      metric: "38% savings"
    }
  ];

  const trustBadges = [
    {
      icon: Shield,
      label: "Hosted in India",
      color: "green"
    },
    {
      icon: Award,
      label: "24×7 Support",
      color: "blue"
    },
    {
      icon: TrendingDown,
      label: "30-40% Cost Reduction",
      color: "purple"
    }
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="absolute top-20 left-0 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: 'rgba(8, 153, 73, 0.2)' }} />
      <div className="absolute bottom-20 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: 'rgba(0, 96, 180, 0.1)' }} />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge style={{ backgroundColor: 'rgba(8, 153, 73, 0.1)', color: '#089949', borderColor: '#089949' }} className="border hover:bg-current mb-4">
              Social Proof
            </Badge>
            <h2 className="text-4xl md:text-5xl mb-6">
              Trusted by <span style={{ color: '#089949' }}>enterprises across India</span>
            </h2>
          </div>

          {/* Testimonial */}
          <div className="mb-12">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8 md:p-12 border-2 shadow-2xl bg-white relative overflow-hidden" style={{ borderColor: '#089949' }}>
                <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-20 blur-3xl" style={{ backgroundColor: 'rgba(8, 153, 73, 0.2)' }} />
                <div className="relative">
                  <Quote className="w-12 h-12 mb-6 opacity-50" style={{ color: '#089949' }} />
                  <blockquote className="text-2xl md:text-3xl mb-8 text-gray-800 italic">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <div className="text-lg text-gray-900">{testimonial.author}</div>
                      <div className="text-gray-600">{testimonial.role}, {testimonial.company}</div>
                    </div>
                    <Badge className="text-white border-0 hover:bg-current px-6 py-2" style={{ backgroundColor: '#089949' }}>
                      {testimonial.metric}
                    </Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Trust badges */}
          <div className="grid md:grid-cols-3 gap-6">
            {trustBadges.map((badge, index) => {
              const Icon = badge.icon;
              const colorClasses = {
                green: { bg: "#089949", border: "#089949" },
                blue: { bg: "#0060b4", border: "#DCE6F1" },
                purple: { bg: "#0060b4", border: "#DCE6F1" }
              };
              
              return (
                <div key={index} className={`flex items-center gap-4 bg-white p-6 rounded-xl border-2 shadow-lg`} style={{ borderColor: colorClasses[badge.color as keyof typeof colorClasses].border }}>
                  <div className={`p-3 rounded-lg shadow-md`} style={{ backgroundColor: colorClasses[badge.color as keyof typeof colorClasses].bg }}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-gray-800">{badge.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}