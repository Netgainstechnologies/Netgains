import { Target, CheckCircle2, Zap, Building2 } from "lucide-react";
import { Button } from "../ui/button";
import { PageAssetAccess } from "../shared/PageAssetAccess";

interface SolutionsHeroProps {
  onNavigate?: (page: string) => void;
}

export function SolutionsHero({ onNavigate }: SolutionsHeroProps) {
  return (
    <section className="relative bg-white pt-20 sm:pt-24 md:pt-28 pb-12 sm:pb-16 md:pb-20 overflow-hidden border-b border-gray-100">
      {/* Clean Background Pattern - Subtle */}
      <div className="absolute inset-0 overflow-hidden opacity-40">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0060b4]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#089949]/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Badge */}
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-2 bg-[#EAF4FB] text-[#0060b4] px-4 py-2 rounded-full text-sm font-medium border border-[#0060b4]/20">
              <Target className="w-4 h-4" />
              <span>Tailored Solutions for Every Business</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl text-center mb-6 text-gray-900 leading-tight">
            Solutions That Drive{" "}
            <span className="text-[#0060b4]">Real Results</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-center text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            From startups to enterprises, healthcare to finance - discover how NetGains delivers cloud solutions tailored to your industry and business needs.
          </p>

          {/* Solutions Overview Access */}
          <PageAssetAccess
            title="Solutions Overview"
            description="Explore a complete overview of NetGains cloud, collaboration, and SaaS solutions."
            fileUrl="https://efrehhkjmormfhcbbozn.supabase.co/storage/v1/object/public/doc/netgains_saas_solutions_20260221072628%20(1).pptx"
            buttonText="View Presentation"
            accentColor="#0060b4"
            hoverBgColor="#EAF4FB"
            hoverTextColor="#004d8f"
          />

          {/* NEW: Expanded introductory content for SEO */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8 mb-10 shadow-sm">
            <h2 className="text-2xl sm:text-3xl text-gray-900 mb-4 text-center">
              Industry-Specific Cloud Solutions for Indian Businesses
            </h2>
            <div className="space-y-4 text-base text-gray-700 leading-relaxed">
              <p className="text-justify hyphens-auto" style={{ wordSpacing: '0.05em' }}>
                NetGains delivers comprehensive cloud solutions designed specifically for the unique challenges and regulatory requirements of Indian enterprises. Whether you're a rapidly growing startup, an established mid-market company, or a large enterprise, our solutions combine cutting-edge technology with deep industry expertise to help you achieve your digital transformation goals while maintaining complete compliance with Indian data protection regulations.
              </p>
              <p className="text-justify hyphens-auto" style={{ wordSpacing: '0.05em' }}>
                Our approach goes beyond generic cloud services. We understand that healthcare organizations need HIPAA-compliant infrastructure, financial institutions require RBI-mandated data localization, educational institutions demand scalable collaboration platforms, and e-commerce businesses need high-performance infrastructure that can handle traffic spikes. Each solution is carefully crafted to address industry-specific pain points, regulatory requirements, and business objectives.
              </p>
              <p className="text-justify hyphens-auto" style={{ wordSpacing: '0.05em' }}>
                With over 500+ successful implementations across diverse industries, NetGains has developed proven frameworks that accelerate deployment, minimize risk, and deliver measurable business outcomes. Our India-based infrastructure ensures data sovereignty, low-latency performance, and 24/7 support in local languages, making us the preferred cloud partner for businesses that prioritize security, compliance, and business continuity.
              </p>
            </div>
          </div>

          {/* Key Points */}
          <div className="grid sm:grid-cols-3 gap-4 sm:gap-6 max-w-3xl mx-auto mb-10">
            {[
              { icon: CheckCircle2, text: "Industry-Specific", color: "#089949" },
              { icon: Zap, text: "Rapid Implementation", color: "#F9B21D" },
              { icon: Building2, text: "Proven Results", color: "#0060b4" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.text}
                  className="flex items-center justify-center gap-2 bg-white border border-gray-200 rounded-lg px-4 py-3 shadow-sm hover:shadow-md transition-shadow"
                >
                  <Icon className="w-5 h-5 flex-shrink-0" style={{ color: item.color }} />
                  <span className="text-sm sm:text-base text-gray-700 font-medium">{item.text}</span>
                </div>
              );
            })}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg"
              className="bg-[#0060b4] text-white hover:bg-[#004d8f] px-8 py-6 text-base h-auto shadow-lg w-full sm:w-auto"
              onClick={() => onNavigate && onNavigate('solutions')}
            >
              Explore Solutions
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-[#0060b4] text-[#0060b4] hover:bg-[#EAF4FB] hover:text-[#0060b4] px-8 py-6 text-base h-auto w-full sm:w-auto"
              onClick={() => onNavigate && onNavigate('contact')}
            >
              Talk to an Expert
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}