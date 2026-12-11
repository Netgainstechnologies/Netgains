import { Check, X, TrendingUp } from "lucide-react";

export function SolutionsComparison() {
  const features = [
    { category: "Infrastructure", items: [
      "India-based data centers",
      "99.9% uptime SLA",
      "Auto-scaling infrastructure",
      "Multi-cloud support",
    ]},
    { category: "Security", items: [
      "Advanced DLP",
      "Real-time threat detection",
      "Email encryption",
      "GDPR/HIPAA compliance",
    ]},
    { category: "Support", items: [
      "24/7 expert support",
      "Dedicated account manager",
      "Zero downtime migrations",
      "Free onboarding",
    ]},
    { category: "Pricing", items: [
      "Transparent pricing",
      "No hidden costs",
      "Flexible licensing",
      "30-day money-back guarantee",
    ]},
  ];

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 bg-[#FAFAFA] border border-gray-200 text-gray-700 px-4 py-2 rounded-full mb-4 text-sm sm:text-base shadow-sm">
              <TrendingUp className="w-4 h-4 text-[#0060b4]" />
              <span className="font-medium">Compare Solutions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6 text-gray-900">
              Why Choose <span className="text-[#0060b4]">NetGains?</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              See how NetGains stacks up against traditional cloud providers and competitors.
            </p>
          </div>

          {/* Comparison Table */}
          <div className="bg-white rounded-xl shadow-lg border-2 border-gray-200 overflow-hidden">
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#0060b4] text-white">
                    <th className="text-left p-4 sm:p-6 font-semibold">Features</th>
                    <th className="text-center p-4 sm:p-6">
                      <div className="flex flex-col items-center">
                        <span className="text-lg sm:text-xl font-bold">NetGains</span>
                        <span className="text-xs sm:text-sm text-blue-100 mt-1">Best Value</span>
                      </div>
                    </th>
                    <th className="text-center p-4 sm:p-6 text-blue-100 font-semibold">Traditional Cloud</th>
                    <th className="text-center p-4 sm:p-6 text-blue-100 font-semibold">In-House Solution</th>
                  </tr>
                </thead>
                <tbody>
                  {features.flatMap((category, categoryIndex) => [
                    <tr key={`${category.category}-header`} className="bg-[#FAFAFA]">
                      <td colSpan={4} className="p-3 sm:p-4 font-bold text-gray-900 text-sm sm:text-base">
                        {category.category}
                      </td>
                    </tr>,
                    ...category.items.map((item, itemIndex) => (
                      <tr key={`${category.category}-${item}`} className={itemIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="p-3 sm:p-4 text-gray-700 text-sm sm:text-base">{item}</td>
                        <td className="p-3 sm:p-4 text-center">
                          <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#089949] mx-auto" strokeWidth={2.5} />
                        </td>
                        <td className="p-3 sm:p-4 text-center">
                          {(categoryIndex + itemIndex) % 3 === 0 ? (
                            <X className="w-5 h-5 sm:w-6 sm:h-6 text-[#E42527] mx-auto" strokeWidth={2.5} />
                          ) : (
                            <Check className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 mx-auto" strokeWidth={2} />
                          )}
                        </td>
                        <td className="p-3 sm:p-4 text-center">
                          {(categoryIndex + itemIndex) % 2 === 0 ? (
                            <X className="w-5 h-5 sm:w-6 sm:h-6 text-[#E42527] mx-auto" strokeWidth={2.5} />
                          ) : (
                            <Check className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 mx-auto" strokeWidth={2} />
                          )}
                        </td>
                      </tr>
                    ))
                  ])}
                </tbody>
              </table>
            </div>

            {/* Mobile Accordion */}
            <div className="md:hidden">
              {features.map((category, categoryIndex) => (
                <div key={category.category} className="border-b border-gray-200 last:border-b-0">
                  <div className="bg-[#0060b4] text-white p-4 font-bold">
                    {category.category}
                  </div>
                  {category.items.map((item, itemIndex) => (
                    <div key={item} className="p-4 border-b border-gray-100 last:border-b-0 bg-white">
                      <div className="font-medium text-gray-900 mb-3 text-sm">{item}</div>
                      <div className="grid grid-cols-3 gap-4 text-xs">
                        <div className="text-center">
                          <div className="text-gray-600 mb-2 font-medium">NetGains</div>
                          <Check className="w-5 h-5 text-[#089949] mx-auto" strokeWidth={2.5} />
                        </div>
                        <div className="text-center">
                          <div className="text-gray-600 mb-2 font-medium">Traditional</div>
                          {(categoryIndex + itemIndex) % 3 === 0 ? (
                            <X className="w-5 h-5 text-[#E42527] mx-auto" strokeWidth={2.5} />
                          ) : (
                            <Check className="w-5 h-5 text-gray-400 mx-auto" strokeWidth={2} />
                          )}
                        </div>
                        <div className="text-center">
                          <div className="text-gray-600 mb-2 font-medium">In-House</div>
                          {(categoryIndex + itemIndex) % 2 === 0 ? (
                            <X className="w-5 h-5 text-[#E42527] mx-auto" strokeWidth={2.5} />
                          ) : (
                            <Check className="w-5 h-5 text-gray-400 mx-auto" strokeWidth={2} />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Note */}
          <p className="text-center text-sm text-gray-600 mt-6">
            * Feature availability may vary based on selected plan. Contact us for detailed comparison.
          </p>
        </div>
      </div>
    </section>
  );
}
