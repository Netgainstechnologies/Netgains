import { X, AlertTriangle } from "lucide-react";

export function EmailArchitectureProblems() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 bg-white text-[#0060b4] px-6 py-3 rounded-full border border-[#0060b4]/20 mb-6">
              <AlertTriangle className="w-5 h-5" />
              <span>Why We Never Mix Traffic</span>
            </div>
            <h2 className="text-4xl md:text-5xl mb-6">
              Why We Never Mix Business, Promotional & Transactional Email Traffic
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Each category uses different infrastructure, different software components, different IP pools, and different queue logic.
              <strong> If combined, one traffic type will degrade or completely damage the others.</strong>
            </p>
          </div>

          <div className="bg-white rounded-3xl p-12 shadow-xl border border-gray-200 mb-12">
            <h3 className="text-3xl mb-8 text-center">Problems Caused by Mixing Traffic</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { problem: "Business Email becomes slow", icon: "⏱️" },
                { problem: "OTPs get delayed", icon: "🔐" },
                { problem: "IP reputation collapses", icon: "📉" },
                { problem: "Emails land in Spam", icon: "🗑️" },
                { problem: "ISP throttling increases", icon: "🚧" },
                { problem: "Queues get congested", icon: "🔄" },
                { problem: "SLAs fail", icon: "❌" },
                { problem: "Customer satisfaction drops", icon: "😞" }
              ].map((item, index) => (
                <div key={index} className="bg-[#E6F2FF] rounded-xl p-6 border-2 border-[#0060b4]/20">
                  <div className="flex items-start gap-3">
                    <X className="w-6 h-6 text-[#0060b4] flex-shrink-0 mt-1" />
                    <div>
                      <div className="text-3xl mb-2">{item.icon}</div>
                      <p className="text-gray-800">{item.problem}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#E6F2FF] rounded-3xl p-12 text-center border border-[#0060b4]/20">
            <h3 className="text-3xl mb-4 text-[#0060b4]">The Solution</h3>
            <p className="text-xl max-w-3xl mx-auto text-gray-700">
              Segregation ensures each workload gets the environment optimized for its exact behavior. 
              Different infrastructure, different IPs, different routing — zero interference.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}