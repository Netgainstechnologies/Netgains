import { Check, X } from "lucide-react";

export function ComparisonSection() {
  const features = [
    { feature: "DPDPA Compliance Ready", m3c: true, competitors: false },
    { feature: "100% Indian Data Residency", m3c: true, competitors: false },
    { feature: "99.95% Uptime SLA", m3c: true, competitors: false },
    { feature: "Sub-5 Second Delivery", m3c: true, competitors: false },
    { feature: "India-Based Support 24/7", m3c: true, competitors: false },
    { feature: "Real-time Webhook Events", m3c: true, competitors: true },
    { feature: "Indian Data Centers (Mumbai, Bangalore)", m3c: true, competitors: false },
    { feature: "Template Management", m3c: true, competitors: true },
    { feature: "Dedicated Indian IP Pools", m3c: true, competitors: false },
    { feature: "Advanced Bounce Handling", m3c: true, competitors: true },
    { feature: "IT Act / SEBI / RBI Compliance", m3c: true, competitors: false },
    { feature: "No Cross-Border Data Transfer", m3c: true, competitors: false }
  ];

  return (
    <section id="pricing" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4 leading-tight">
              Why Choose M3C.quantum?
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed">
              See how we compare to traditional email services
            </p>
          </div>

          <div className="bg-white border-2 border-orange-100 rounded-xl overflow-hidden shadow-lg">
            <div className="grid grid-cols-3 bg-orange-50 border-b-2 border-orange-100">
              <div className="p-3 sm:p-4"></div>
              <div className="p-3 sm:p-4 text-center border-x-2 border-orange-100">
                <div className="text-sm sm:text-base font-medium text-orange-600">M3C.quantum</div>
              </div>
              <div className="p-3 sm:p-4 text-center">
                <div className="text-sm sm:text-base font-medium text-gray-600">Others</div>
              </div>
            </div>

            {features.map((item, index) => (
              <div 
                key={index} 
                className={`grid grid-cols-3 border-b border-gray-200 ${
                  index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                }`}
              >
                <div className="p-3 sm:p-4 text-xs sm:text-sm md:text-base text-gray-900">{item.feature}</div>
                <div className="p-3 sm:p-4 flex justify-center items-center border-x border-gray-200">
                  {item.m3c ? (
                    <Check className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600" />
                  ) : (
                    <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-300" />
                  )}
                </div>
                <div className="p-3 sm:p-4 flex justify-center items-center">
                  {item.competitors ? (
                    <Check className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
                  ) : (
                    <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-300" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}