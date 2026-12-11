import { Phone, FileText, Settings, Rocket, CheckCircle2 } from "lucide-react";

export function SolutionsJourney() {
  const steps = [
    {
      icon: Phone,
      title: "Consultation",
      description: "We understand your business needs, challenges, and goals through a detailed consultation.",
      duration: "Day 1",
      accentColor: "#0060b4",
    },
    {
      icon: FileText,
      title: "Solution Design",
      description: "Our experts design a customized solution tailored to your specific requirements.",
      duration: "Day 2-3",
      accentColor: "#226DB4",
    },
    {
      icon: Settings,
      title: "Implementation",
      description: "Seamless deployment with zero downtime and full data migration support.",
      duration: "Day 4-7",
      accentColor: "#089949",
    },
    {
      icon: Rocket,
      title: "Go Live",
      description: "Launch your new solution with training, documentation, and ongoing support.",
      duration: "Day 8+",
      accentColor: "#F9B21D",
    },
  ];

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-[#FAFAFA]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-full mb-4 text-sm sm:text-base shadow-sm">
              <Rocket className="w-4 h-4 text-[#089949]" />
              <span className="font-medium">Your Success Journey</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6 text-gray-900">
              From Consultation to <span className="text-[#0060b4]">Go-Live</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our proven implementation process ensures a smooth transition with minimal disruption to your business.
            </p>
          </div>

          {/* Journey Steps */}
          <div className="relative">
            {/* Connection Line - Desktop */}
            <div className="hidden lg:block absolute left-0 right-0 h-0.5 bg-gray-300" style={{ top: '64px' }} />

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6 lg:gap-8 relative">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.title}
                    className="relative"
                  >
                    <div className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-[#0060b4] hover:shadow-xl transition-all duration-300 h-full">
                      {/* Step Number */}
                      <div 
                        className="absolute -top-3 -left-3 w-8 h-8 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-md"
                        style={{ backgroundColor: step.accentColor }}
                      >
                        {index + 1}
                      </div>

                      {/* Icon */}
                      <div
                        className="inline-flex items-center justify-center w-16 h-16 rounded-lg mb-4 shadow-sm"
                        style={{ backgroundColor: `${step.accentColor}15` }}
                      >
                        <Icon className="w-8 h-8" style={{ color: step.accentColor }} />
                      </div>

                      {/* Duration Badge */}
                      <div className="inline-block px-3 py-1 bg-[#FAFAFA] text-gray-700 rounded-full text-xs font-medium mb-3 border border-gray-200">
                        {step.duration}
                      </div>

                      {/* Title */}
                      <h3 className="text-xl mb-3 text-gray-900 font-semibold">
                        {step.title}
                      </h3>

                      {/* Description */}
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Additional Benefits */}
          <div className="mt-12 sm:mt-16 bg-white rounded-xl p-6 sm:p-8 border-2 border-gray-200 shadow-sm">
            <h3 className="text-xl sm:text-2xl mb-6 text-center text-gray-900 font-semibold">
              What Makes Our Process Different?
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {[
                { text: "Zero Downtime Migration", color: "#0060b4" },
                { text: "Dedicated Project Manager", color: "#089949" },
                { text: "24/7 Support During Transition", color: "#226DB4" },
                { text: "30-Day Money-Back Guarantee", color: "#F9B21D" },
              ].map((benefit, index) => (
                <div
                  key={benefit.text}
                  className="flex items-center gap-3 bg-[#FAFAFA] rounded-lg p-4 border border-gray-200"
                >
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" style={{ color: benefit.color }} />
                  <span className="text-sm sm:text-base text-gray-900 font-medium">{benefit.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
