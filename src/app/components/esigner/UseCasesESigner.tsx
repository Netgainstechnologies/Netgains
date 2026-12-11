import { Building2, TrendingUp, Shield, FileCheck } from "lucide-react";

export function UseCasesESigner() {
  const industries = [
    {
      icon: Building2,
      name: "Banking & Financial Services",
      description: "Secure contract signing for loan documents, account opening, and compliance"
    },
    {
      icon: TrendingUp,
      name: "Capital Markets",
      description: "High-volume contract processing for NSE, BSE, MCX, and NCDEX compliance"
    },
    {
      icon: Shield,
      name: "Compliance-Driven Enterprises",
      description: "Meet regulatory requirements with certified digital signatures and audit trails"
    },
    {
      icon: FileCheck,
      name: "Corporate & Legal",
      description: "Streamline NDA signing, vendor agreements, and legal documentation"
    }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 lg:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-[#1F2937] mb-3 sm:mb-4 leading-tight">
            Industries Served
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-[#6B7280] leading-relaxed">
            Trusted by enterprises across highly regulated sectors
          </p>
        </div>

        {/* Industry Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="bg-[#EAF4FB] border border-[#E5E7EB] rounded-xl p-5 sm:p-6 hover:shadow-md transition-all duration-150 text-center"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#1E88C8] rounded-xl flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-md">
                <industry.icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </div>
              <h3 className="text-base sm:text-lg md:text-xl text-[#1F2937] mb-2 leading-tight">
                {industry.name}
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-[#6B7280] leading-relaxed">
                {industry.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}