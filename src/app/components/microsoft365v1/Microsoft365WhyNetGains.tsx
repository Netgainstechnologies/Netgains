import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Headphones, Clock, Users, HandshakeIcon, ShieldCheck, Zap } from "lucide-react";

export function Microsoft365WhyNetGains() {
  const benefits = [
    {
      icon: Headphones,
      title: "True 24/7 Support",
      description: "Unlike most Microsoft partners who are just traders, NetGains has dedicated support engineers available round-the-clock. When issues arise, we solve them — we don't ask you to call Microsoft.",
      highlight: "Not just traders, we're your IT partner"
    },
    {
      icon: Clock,
      title: "Instant Response Time",
      description: "Microsoft's standard support TAT is 48 hours and often takes longer. NetGains support is just a call away with typical resolution in hours, not days.",
      highlight: "Hours, not days"
    },
    {
      icon: Users,
      title: "We Handle 95% of Issues",
      description: "Most Microsoft 365 support calls get addressed directly by our expert team. We know the platform inside-out and resolve issues without escalations.",
      highlight: "India-based expert engineers"
    },
    {
      icon: HandshakeIcon,
      title: "Microsoft Coordination",
      description: "For the rare cases requiring Microsoft involvement, our team coordinates everything. You never have to deal with Microsoft support directly — we handle all escalations.",
      highlight: "Single point of contact"
    },
    {
      icon: ShieldCheck,
      title: "Enhanced Email Security",
      description: "Microsoft's default spam filters are good, but NetGains SpamFence takes protection to the next level with AI-powered threat detection, advanced DLP, and zero-trust email gateway.",
      highlight: "SpamFence integration included"
    },
    {
      icon: Zap,
      title: "Faster Migrations & Onboarding",
      description: "Our experienced team handles seamless migrations from any email platform. We manage DNS, data transfer, user training, and ensure zero downtime.",
      highlight: "White-glove migration service"
    }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-gray-200 rounded-full opacity-10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-gray-200 rounded-full opacity-10 blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-12 lg:mb-14">
            <Badge className="bg-[#0060b4]/10 text-[#0060b4] border-[#0060b4]/20 hover:bg-[#0060b4]/10 mb-3 sm:mb-4">
              NetGains CSP Partner Advantage
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-5 leading-tight">
              Why Choose NetGains for <span className="text-[#0060b4]">Microsoft 365</span>?
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              There are hundreds of Microsoft partners in India. Here's why businesses trust NetGains.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {benefits.map((benefit, index) => (
              <Card key={index} className="border-2 hover:border-[#0060b4]/20 hover:shadow-xl transition-all duration-150 group">
                <CardContent className="pt-4 sm:pt-5 p-4 sm:p-6">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#0060b4]/10 rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-150">
                    <benefit.icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#0060b4]" />
                  </div>
                  <h3 className="text-lg sm:text-xl mb-2">{benefit.title}</h3>
                  <p className="text-sm sm:text-base text-gray-600 mb-3 leading-relaxed">{benefit.description}</p>
                  <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#0060b4] bg-[#0060b4]/10 px-3 py-1 rounded-full">
                    <span>✓</span>
                    <span>{benefit.highlight}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8 sm:mt-10 lg:mt-11 text-center">
            <Card className="bg-gray-50 border-gray-200 max-w-4xl mx-auto">
              <CardContent className="pt-5 sm:pt-6 p-4 sm:p-6">
                <h3 className="text-xl sm:text-2xl mb-3 sm:mb-4 text-[#0060b4]">The NetGains Difference</h3>
                <p className="text-sm sm:text-base text-gray-700 mb-4 leading-relaxed">
                  Most Microsoft partners simply resell licenses. NetGains provides a complete managed service experience 
                  with dedicated support engineers, proactive monitoring, security enhancements, and true partnership.
                </p>
                <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                  <Badge className="bg-[#0060b4] text-white hover:shadow-lg text-xs sm:text-sm">Microsoft CSP Partner</Badge>
                  <Badge className="bg-[#0060b4] text-white hover:shadow-lg text-xs sm:text-sm">25+ Years Experience</Badge>
                  <Badge className="bg-[#0060b4] text-white hover:shadow-lg text-xs sm:text-sm">ISO 27001 Certified</Badge>
                  <Badge className="bg-[#0060b4] text-white hover:shadow-lg text-xs sm:text-sm">DPDPA Ready</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}