import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Avatar, AvatarFallback } from "../ui/avatar";

export default function PromoTestimonials() {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Marketing Director",
      company: "EcomIndia",
      content: "We switched from MailChimp to M3C.promo and saw our open rates jump from 18% to 26%. The AI spam checker alone has been worth the investment. Plus, knowing our customer data stays in India gives us peace of mind.",
      rating: 5,
      initials: "RK"
    },
    {
      name: "Priya Sharma",
      role: "Founder",
      company: "FashionFusion",
      content: "The automation flow builder is incredible. We set up complex drip campaigns in minutes instead of hours. Our click-through rates have improved by 32% compared to SendGrid. Best decision for our promotional emails.",
      rating: 5,
      initials: "PS"
    },
    {
      name: "Amit Patel",
      role: "Growth Manager",
      company: "TechStartup Delhi",
      content: "M3C.promo follows all the ISP best practices which means our emails actually reach the inbox. The ChatGPT content generation saves us hours every week. Superior platform at a competitive price point.",
      rating: 5,
      initials: "AP"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">
              Trusted by Indian <span className="text-orange-600">Marketers & Businesses</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See why companies choose M3C.promo for their promotional email campaigns
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-2 border-orange-100 bg-gradient-to-br from-white to-orange-50/30 hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                    ))}
                  </div>
                  
                  <Quote className="w-8 h-8 text-orange-200 mb-4" />
                  
                  <p className="text-gray-700 mb-6">{testimonial.content}</p>
                  
                  <div className="flex items-center gap-3 pt-4 border-t border-orange-100">
                    <Avatar className="w-12 h-12 bg-orange-100">
                      <AvatarFallback className="text-orange-600">
                        {testimonial.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">{testimonial.role}</div>
                      <div className="text-sm text-orange-600">{testimonial.company}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-2 bg-orange-100 px-6 py-3 rounded-full">
              <div className="flex -space-x-2">
                <Avatar className="w-8 h-8 border-2 border-white bg-orange-200">
                  <AvatarFallback className="text-xs text-orange-700">RK</AvatarFallback>
                </Avatar>
                <Avatar className="w-8 h-8 border-2 border-white bg-orange-200">
                  <AvatarFallback className="text-xs text-orange-700">PS</AvatarFallback>
                </Avatar>
                <Avatar className="w-8 h-8 border-2 border-white bg-orange-200">
                  <AvatarFallback className="text-xs text-orange-700">AP</AvatarFallback>
                </Avatar>
              </div>
              <span className="text-gray-700">Join 500+ companies achieving better email results</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}