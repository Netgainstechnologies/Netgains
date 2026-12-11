import { Shield, CheckCircle2, Zap } from "lucide-react";

export function TrustBarESigner() {
  const trustItems = [
    {
      icon: Shield,
      label: "Enterprise Security",
      sublabel: "Class III Certificates"
    },
    {
      icon: CheckCircle2,
      label: "Full Compliance",
      sublabel: "Audit-Ready Archives"
    },
    {
      icon: Zap,
      label: "High-Volume Ready",
      sublabel: "60,000 Contracts/Hour"
    }
  ];

  return (
    <section className="py-6 sm:py-8 md:py-10 lg:py-12 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-8 md:gap-10 lg:gap-12 xl:gap-16">
          {trustItems.map((item, index) => (
            <div key={index} className="flex items-center gap-2 sm:gap-3 md:gap-4 text-[#1F2937]">
              <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-[#EAF4FB] rounded-xl flex items-center justify-center flex-shrink-0 border border-[#E5E7EB]">
                <item.icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-[#1E88C8]" />
              </div>
              <div>
                <div className="text-sm sm:text-base md:text-lg font-semibold leading-tight">{item.label}</div>
                <div className="text-xs sm:text-sm text-[#6B7280]">{item.sublabel}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}