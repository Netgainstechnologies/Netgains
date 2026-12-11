import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Star } from "lucide-react";

export function GoogleWorkspaceTestimonials() {
  const testimonials = [
    {
      name: "Rajesh Sharma",
      role: "CTO, TechStart Solutions",
      company: "150 users",
      content: "NetGains made our migration from Office 365 to Google Workspace seamless. Their support team was available 24/7 and resolved every query within hours. Unlike typical Google partners, they actually understand the technical details.",
      rating: 5
    },
    {
      name: "Priya Desai",
      role: "IT Manager, Retail Chain",
      company: "500 users",
      content: "We switched to Google Workspace through NetGains and haven't looked back. The cost savings are significant, and their SpamFence security add-on provides better protection than what we had with our previous provider.",
      rating: 5
    },
    {
      name: "Amit Patel",
      role: "Founder, Digital Agency",
      company: "50 users",
      content: "Most Google partners just sell licenses and disappear. NetGains provides genuine support — they helped us with custom domain setup, user training, and even optimized our Drive structure. It's like having an in-house IT team.",
      rating: 5
    },
    {
      name: "Sneha Reddy",
      role: "HR Director, Manufacturing Co.",
      company: "300 users",
      content: "The migration guarantee was real — zero data loss, no downtime. Our users barely noticed the transition. NetGains handled all coordination with Google when we needed specialized support for compliance requirements.",
      rating: 5
    }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-white via-blue-50/20 to-white relative overflow-hidden">
      <div className="absolute top-20 left-0 w-96 h-96 bg-green-200 rounded-full opacity-10 blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-12 lg:mb-14">
            <Badge className="bg-gradient-to-r from-blue-100 to-green-100 text-green-700 border-green-200 hover:bg-gradient-to-r hover:from-blue-100 hover:to-green-100 mb-3 sm:mb-4">
              Customer Success Stories
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6 leading-tight">
              Trusted by 300K+ Users Across India
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              See why businesses choose NetGains for their Google Workspace deployment
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 sm:gap-5 md:gap-6 mb-8 sm:mb-10 lg:mb-12">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-2 hover:border-green-200 hover:shadow-xl transition-all duration-150">
                <CardContent className="pt-5 sm:pt-6 p-4 sm:p-6">
                  <div className="flex gap-1 mb-3 sm:mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-green-100 rounded-full flex items-center justify-center text-green-600 flex-shrink-0">
                      <span className="text-xl">{testimonial.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="text-gray-900">{testimonial.name}</p>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                      <p className="text-xs text-gray-500">{testimonial.company}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-gradient-to-r from-blue-50 via-green-50 to-yellow-50 border-green-200">
            <CardContent className="pt-6 text-center">
              <div className="max-w-3xl mx-auto">
                <h3 className="text-2xl mb-4">Join Hundreds of Happy Businesses</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
                  <div>
                    <div className="text-3xl text-green-600 mb-1">4.9/5</div>
                    <div className="text-sm text-gray-600">Customer Rating</div>
                  </div>
                  <div>
                    <div className="text-3xl text-green-600 mb-1">300K+</div>
                    <div className="text-sm text-gray-600">Active Users</div>
                  </div>
                  <div>
                    <div className="text-3xl text-green-600 mb-1">2000+</div>
                    <div className="text-sm text-gray-600">Businesses</div>
                  </div>
                  <div>
                    <div className="text-3xl text-green-600 mb-1">99.9%</div>
                    <div className="text-sm text-gray-600">Uptime</div>
                  </div>
                </div>
                <p className="text-gray-600">
                  NetGains has been managing Google Workspace deployments for 15+ years with proven expertise in enterprise migrations and support.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

export default GoogleWorkspaceTestimonials;