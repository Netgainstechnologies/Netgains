import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Headphones, Clock, Users, HandshakeIcon, ShieldCheck, Zap } from "lucide-react";

export function GoogleWorkspaceWhyNetGains() {
  const benefits = [
    {
      icon: Headphones,
      title: "True 24/7 Support",
      description: "Unlike most Google partners who are just traders, NetGains has dedicated support engineers available round-the-clock. When issues arise, we solve them — we don't ask you to call Google.",
      highlight: "Not just traders, we're your IT partner"
    },
    {
      icon: Clock,
      title: "Instant Response Time",
      description: "Google's standard support TAT is 48 hours and often takes longer. NetGains support is just a call away with typical resolution in hours, not days.",
      highlight: "Hours, not days"
    },
    {
      icon: Users,
      title: "We Handle 95% of Issues",
      description: "Most Google Workspace support calls get addressed directly by our expert team. We know the platform inside-out and resolve issues without escalations.",
      highlight: "India-based expert engineers"
    },
    {
      icon: HandshakeIcon,
      title: "Google Coordination",
      description: "For the rare cases requiring Google involvement, our team coordinates everything. You never have to deal with Google support directly — we handle all escalations.",
      highlight: "Single point of contact"
    },
    {
      icon: ShieldCheck,
      title: "Enhanced Email Security",
      description: "Google's default spam filters are good, but NetGains SpamFence takes protection to the next level with AI-powered threat detection, advanced DLP, and zero-trust email gateway.",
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
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-white via-blue-50/20 to-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-blue-200 rounded-full opacity-10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-green-200 rounded-full opacity-10 blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-200 mb-4">
              NetGains Cloud Partner Advantage
            </Badge>
            <h2 className="text-4xl md:text-5xl mb-6">
              Why Choose NetGains for <span className="text-[#4285F4]">Google Workspace</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              There are hundreds of Google partners in India. Here's why businesses trust NetGains.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="border-2 hover:border-green-200 hover:shadow-xl transition-all group">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <benefit.icon className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-xl mb-2">{benefit.title}</h3>
                  <p className="text-gray-600 mb-3">{benefit.description}</p>
                  <div className="inline-flex items-center gap-2 text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full">
                    <span>✓</span>
                    <span>{benefit.highlight}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Card className="bg-[#e3f2f9] border-blue-200 max-w-4xl mx-auto">
              <CardContent className="pt-6">
                <h3 className="text-2xl mb-4 text-gray-900">The NetGains Difference</h3>
                <p className="text-gray-700 mb-4">
                  Most Google partners simply resell licenses. NetGains provides a complete managed service experience 
                  with dedicated support engineers, proactive monitoring, security enhancements, and true partnership.
                </p>
                <div className="flex flex-wrap justify-center gap-3 py-6">
                  <Badge className="bg-[#0974B0] text-white hover:bg-[#0974B0]/90">Google Cloud Partner</Badge>
                  <Badge className="bg-[#0974B0] text-white hover:bg-[#0974B0]/90">25+ Years Experience</Badge>
                  <Badge className="bg-[#0974B0] text-white hover:bg-[#0974B0]/90">ISO 27001 Certified</Badge>
                  <Badge className="bg-[#0974B0] text-white hover:bg-[#0974B0]/90">DPDPA Ready</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GoogleWorkspaceWhyNetGains;