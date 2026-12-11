import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Star } from "lucide-react";

export function Microsoft365Testimonials() {
  const testimonials = [
    {
      name: "Vikram Singh",
      role: "IT Director, Financial Services",
      company: "200 users",
      content: "Switching to Microsoft 365 with NetGains was the best IT decision we made. Their support team resolved issues in hours that would have taken Microsoft days. They truly understand enterprise email and collaboration.",
      rating: 5
    },
    {
      name: "Anita Kapoor",
      role: "COO, Healthcare Provider",
      company: "400 users",
      content: "NetGains isn't just a reseller — they're a true partner. When we had a critical Exchange Online issue, their engineers jumped on a call immediately and resolved it. Try getting that level of service from a typical Microsoft partner!",
      rating: 5
    },
    {
      name: "Suresh Kumar",
      role: "CTO, E-commerce Startup",
      company: "80 users",
      content: "The migration from Google Workspace was seamless. NetGains handled everything including training our team on Teams and SharePoint. Their SpamFence security integration provides peace of mind.",
      rating: 5
    },
    {
      name: "Meera Iyer",
      role: "Operations Manager, Logistics",
      company: "350 users",
      content: "24/7 support means 24/7 support with NetGains — not just ticket submission. We had a weekend email emergency and their engineer answered the phone and fixed it remotely. That's the difference.",
      rating: 5
    }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white relative overflow-hidden">
      <div className="absolute top-20 left-0 w-96 h-96 bg-gray-200 rounded-full opacity-10 blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-12 lg:mb-14">
            <Badge className="bg-[#0060b4]/10 text-[#0060b4] border-[#0060b4]/20 hover:bg-[#0060b4]/10 mb-3 sm:mb-4">
              Customer Success Stories
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6 leading-tight">
              Trusted by 500K+ Users Across India
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              See why businesses choose NetGains for their Microsoft 365 deployment
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 sm:gap-5 md:gap-6 mb-8 sm:mb-10 lg:mb-12">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-2 hover:border-[#0060b4]/20 hover:shadow-xl transition-all duration-150">
                <CardContent className="pt-5 sm:pt-6 p-4 sm:p-6">
                  <div className="flex gap-1 mb-3 sm:mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm sm:text-base text-gray-700 mb-5 sm:mb-6 italic leading-relaxed">"{testimonial.content}"</p>
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#0060b4]/10 rounded-full flex items-center justify-center text-[#0060b4] flex-shrink-0">
                      <span className="text-lg sm:text-xl font-medium">{testimonial.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="text-sm sm:text-base text-gray-900 font-medium">{testimonial.name}</p>
                      <p className="text-xs sm:text-sm text-gray-600">{testimonial.role}</p>
                      <p className="text-xs text-gray-500">{testimonial.company}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-gray-50 border-gray-200">
            <CardContent className="pt-5 sm:pt-6 p-4 sm:p-6 text-center">
              <div className="max-w-3xl mx-auto">
                <h3 className="text-xl sm:text-2xl mb-4 sm:mb-5">Join Hundreds of Happy Businesses</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 md:gap-6 mb-5 sm:mb-6">
                  <div>
                    <div className="text-2xl sm:text-3xl text-[#0060b4] mb-1 font-bold">4.9/5</div>
                    <div className="text-xs sm:text-sm text-gray-600">Customer Rating</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl text-[#0060b4] mb-1 font-bold">500K+</div>
                    <div className="text-xs sm:text-sm text-gray-600">Active Users</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl text-[#0060b4] mb-1 font-bold">2500+</div>
                    <div className="text-xs sm:text-sm text-gray-600">Businesses</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl text-[#0060b4] mb-1 font-bold">99.99%</div>
                    <div className="text-xs sm:text-sm text-gray-600">Uptime</div>
                  </div>
                </div>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  NetGains has been a Microsoft CSP partner for 15+ years with proven expertise in enterprise Microsoft 365 deployments and migrations.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}