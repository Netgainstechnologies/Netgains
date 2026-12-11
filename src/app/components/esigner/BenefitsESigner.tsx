import { Clock, Globe2, DollarSign } from "lucide-react";

export function BenefitsESigner() {
  const benefits = [
    {
      icon: Clock,
      title: "Time Saver",
      description: "Rapidly signs, encrypts, and mails thousands of documents in minutes.",
      bg: "bg-white",
      border: "border-[#E5E7EB]"
    },
    {
      icon: Globe2,
      title: "Easy Accessibility",
      description: "Contracts accessible through both email and secure web platforms.",
      bg: "bg-white",
      border: "border-[#E5E7EB]"
    },
    {
      icon: DollarSign,
      title: "Cost Efficient",
      description: "Eliminates printing, courier, and physical storage costs with a fully digital workflow.",
      bg: "bg-white",
      border: "border-[#E5E7EB]"
    }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#EAF4FB]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 lg:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-[#1F2937] mb-3 sm:mb-4 leading-tight">
            Why Choose NetGains eSigner.NET
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-[#6B7280] leading-relaxed">
            Enterprise-grade digital signing that saves time, increases accessibility, and reduces costs
          </p>
        </div>

        {/* Benefits Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className={`${benefit.bg} border ${benefit.border} rounded-2xl p-5 sm:p-6 md:p-8 hover:shadow-lg transition-all duration-150`}
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl bg-[#1E88C8] flex items-center justify-center mb-4 sm:mb-5 md:mb-6 shadow-md">
                <benefit.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl text-[#1F2937] mb-2 sm:mb-3 leading-tight">
                {benefit.title}
              </h3>
              <p className="text-sm sm:text-base md:text-lg text-[#6B7280] leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}