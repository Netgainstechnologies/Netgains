import { Card, CardContent } from "../ui/card";
import { Star } from "lucide-react";

export function TestimonialsSection() {
  const testimonials = [
    {
      quote: "M3C.quantum's Indian data residency was critical for our SEBI compliance. Their DPDPA-ready infrastructure and Mumbai-based support team made the migration seamless.",
      author: "Rajesh Kumar",
      role: "CTO, FinTech Solutions",
      company: "Stock Broking Platform - 200K users"
    },
    {
      quote: "Switching to M3C.quantum cut our email delivery time by 40% - from 5 seconds to under 3 seconds - while maintaining 99.8% deliverability. The performance improvement has been remarkable.",
      author: "Sarah Chen",
      role: "CTO, TechFlow Inc",
      company: "SaaS Platform - 500K users"
    },
    {
      quote: "The real-time webhook integration and Indian data centers gave us the compliance and performance we needed. Best decision for our RBI-regulated platform.",
      author: "Priya Sharma",
      role: "Engineering Manager, PayServe India",
      company: "Payment Gateway - Enterprise"
    }
  ];

  return (
    <section id="testimonials" className="py-12 sm:py-16 lg:py-20" style={{ background: 'linear-gradient(to bottom, #fff7ed, white)' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-12 lg:mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 leading-tight">
              Trusted by Indian Enterprises
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed">
              Join hundreds of Indian companies delivering compliant emails with M3C.quantum
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-2 bg-white hover:shadow-lg transition-all duration-150" style={{ borderColor: '#fed7aa' }}>
                <CardContent className="pt-5 sm:pt-6 p-5 sm:p-6">
                  <div className="flex gap-1 mb-3 sm:mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5" style={{ fill: '#FBC300', color: '#FBC300' }} />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-5 sm:mb-6 italic text-sm sm:text-base leading-relaxed">"{testimonial.quote}"</p>
                  <div>
                    <div className="text-sm sm:text-base text-gray-900 font-medium">{testimonial.author}</div>
                    <div className="text-xs sm:text-sm text-gray-600">{testimonial.role}</div>
                    <div className="text-xs sm:text-sm mt-1" style={{ color: '#F54900' }}>{testimonial.company}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}