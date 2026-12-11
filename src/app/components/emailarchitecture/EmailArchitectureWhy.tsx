import { AlertTriangle, CheckCircle2 } from "lucide-react";

export function EmailArchitectureWhy() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-6">
              Is Our Architecture <span className="text-[#0060b4]">"Right"?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Yes — our architecture follows the same traffic-segmentation model used by global platforms such as 
              Microsoft 365, Amazon SES, SendGrid, Mailgun, and SparkPost.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
              <h3 className="text-2xl mb-6">Different email workloads have completely different behaviors:</h3>
              <div className="space-y-4">
                {[
                  "Protocol usage",
                  "Infrastructure needs",
                  "Delivery speed requirements",
                  "Complaint/bounce rates",
                  "ISP throttling sensitivity",
                  "IP reputation risk",
                  "User experience expectations"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#E6F2FF] rounded-2xl p-8 border border-[#0060b4]/20">
              <h3 className="text-2xl mb-6 text-[#0060b4]">A single shared environment cannot deliver:</h3>
              <div className="space-y-4">
                {[
                  "Real-time Business Email",
                  "Sub-10-second OTP delivery",
                  "10-crore promotional campaign throughput",
                  "Stable inbox placement",
                  "Clean IP reputation",
                  "SLA guarantees"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-[#0060b4] flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-[#E6F2FF] rounded-3xl p-12 text-center border border-[#0060b4]/20">
            <h3 className="text-3xl mb-4 text-[#0060b4]">
              Therefore, isolating Business, Promotional, and Transactional traffic is not just "right" —
            </h3>
            <p className="text-2xl text-gray-800">
              <strong>It is mandatory for performance, reliability, and deliverability.</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}