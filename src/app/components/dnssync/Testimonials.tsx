import { Star, Building2 } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      quote: "DNSSync eliminated our DNS as a single point of failure. When Route53 had issues last quarter, our services stayed online thanks to automatic failover to Cloudflare. This platform paid for itself in the first incident.",
      author: "Sarah Chen",
      role: "VP of Infrastructure",
      company: "Global SaaS Platform",
      industry: "Technology",
      rating: 5
    },
    {
      quote: "As an MSP managing 200+ client domains, DNSSync transformed our operations. We went from juggling multiple provider consoles to managing everything from one dashboard. The white-label portal is a game-changer for client delivery.",
      author: "Michael Rodriguez",
      role: "CTO",
      company: "CloudTech Solutions",
      industry: "Managed Services",
      rating: 5
    },
    {
      quote: "The GitOps integration is exactly what we needed. DNS changes now go through our standard PR review process, giving us the same rigor we have for code deployments. No more cowboy DNS changes in production.",
      author: "Emily Johnson",
      role: "Director of Platform Engineering",
      company: "FinanceFlow Inc.",
      industry: "Financial Services",
      rating: 5
    },
    {
      quote: "DNSSync's multi-provider orchestration gave us the confidence to migrate from our legacy DNS provider with zero downtime. The migration tools made what could have been a nightmare into a smooth weekend project.",
      author: "David Kumar",
      role: "Senior DevOps Engineer",
      company: "E-Commerce Leader",
      industry: "Retail",
      rating: 5
    }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-white via-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-10 sm:mb-12 lg:mb-14">
            <div className="inline-flex items-center gap-2 bg-cyan-100 text-cyan-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-4 sm:mb-6 text-sm">
              <Star className="w-4 h-4" />
              <span>Customer Success Stories</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 text-gray-900 leading-tight">
              Trusted by Infrastructure Teams
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Hear from enterprise teams who rely on DNSSync for mission-critical DNS infrastructure
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid sm:grid-cols-2 gap-5 sm:gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-5 sm:p-6 md:p-8 shadow-lg border-2 border-gray-100 hover:border-cyan-200 hover:shadow-xl transition-all duration-150"
              >
                {/* Rating Stars */}
                <div className="flex gap-1 mb-3 sm:mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-gray-700 mb-5 sm:mb-6 text-sm sm:text-base md:text-lg leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>

                {/* Author Info */}
                <div className="flex items-start gap-3 sm:gap-4 pt-5 sm:pt-6 border-t-2 border-gray-100">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Building2 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm sm:text-base text-gray-900 font-medium">{testimonial.author}</div>
                    <div className="text-xs sm:text-sm text-gray-600">{testimonial.role}</div>
                    <div className="text-xs sm:text-sm text-cyan-600">{testimonial.company}</div>
                    <div className="text-xs text-gray-500 mt-1">{testimonial.industry}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Trust Indicators */}
          <div className="mt-10 sm:mt-12 lg:mt-16 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 sm:p-8 md:p-10 lg:p-12 border-2 border-cyan-100">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6 md:gap-8 text-center">
              <div>
                <div className="text-3xl sm:text-4xl text-cyan-700 mb-1 sm:mb-2 leading-tight">500+</div>
                <div className="text-xs sm:text-sm text-gray-600">Enterprise Customers</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl text-blue-700 mb-1 sm:mb-2 leading-tight">50K+</div>
                <div className="text-xs sm:text-sm text-gray-600">Domains Managed</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl text-indigo-700 mb-1 sm:mb-2 leading-tight">99.99%</div>
                <div className="text-xs sm:text-sm text-gray-600">Platform Uptime</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl text-purple-700 mb-1 sm:mb-2 leading-tight">24/7</div>
                <div className="text-xs sm:text-sm text-gray-600">Expert Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}