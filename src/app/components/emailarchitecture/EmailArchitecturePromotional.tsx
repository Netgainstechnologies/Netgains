import { TrendingUp, AlertTriangle, CheckCircle2, BarChart3 } from "lucide-react";

export function EmailArchitecturePromotional() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="lg:sticky lg:top-8">
              <div className="bg-[#E6F2FF] rounded-3xl p-8 shadow-lg border border-[#0060b4]/20">
                <h3 className="text-2xl mb-6 text-[#0060b4]">Infrastructure Requirements</h3>
                <div className="space-y-4">
                  {[
                    "Parallel high-speed SMTP senders",
                    "Domain-level throttling logic",
                    "Bounce processing",
                    "Complaint/FBL handling",
                    "Open/click tracking",
                    "IP warmup management"
                  ].map((req, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 flex-shrink-0 mt-0.5 text-[#0060b4]" />
                      <span className="text-gray-700">{req}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-[#0060b4]/20">
                  <h4 className="mb-4 text-gray-900">Adaptive sending speed based on:</h4>
                  <div className="space-y-2">
                    {["ISP response codes", "Domain policies", "Reputation signals"].map((item, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-[#0060b4] rounded-full"></div>
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-[#E6F2FF] rounded-2xl p-8 border-2 border-[#0060b4]/20">
                <h3 className="text-xl mb-4 text-[#0060b4]">Why Promotional Email Must Be Isolated</h3>
                <p className="text-gray-700 mb-4">
                  If mixed with other categories:
                </p>
                <div className="space-y-3">
                  {[
                    "Promotional complaints will affect business inboxing",
                    "Heavy bursts delay OTP & transactional flows",
                    "ISP throttling slows all traffic",
                    "IPs get blacklisted, affecting ALL customers"
                  ].map((problem, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">{problem}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[#0060b4]">
                  <strong>Promotional traffic must run in its own environment for safe delivery.</strong>
                </p>
              </div>
            </div>

            <div>
              <div className="inline-flex items-center gap-3 bg-white text-[#0060b4] px-6 py-3 rounded-full border border-[#0060b4]/20 mb-6">
                <TrendingUp className="w-5 h-5" />
                <span>Category B: Promotional Email</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
                Promotional Email
                <span className="block text-[#0060b4]">(M3C.promo)</span>
              </h2>
              
              <div className="flex gap-3 mb-8">
                <span className="px-4 py-2 bg-white text-[#0060b4] rounded-lg border border-[#0060b4]/20">High-volume</span>
                <span className="px-4 py-2 bg-white text-[#0060b4] rounded-lg border border-[#0060b4]/20">SMTP-only</span>
                <span className="px-4 py-2 bg-white text-[#0060b4] rounded-lg border border-[#0060b4]/20">Throttling-heavy</span>
              </div>

              <p className="text-lg text-gray-600 mb-8">
                Promotional campaigns generate extremely high outbound volume that requires specialized infrastructure 
                to handle massive scale while maintaining reputation.
              </p>

              <div className="bg-[#E6F2FF] rounded-2xl p-8 border border-[#0060b4]/20 mb-8">
                <h3 className="text-xl mb-6 flex items-center gap-2">
                  <BarChart3 className="w-6 h-6 text-[#0060b4]" />
                  Campaign Volume Scale
                </h3>
                <div className="space-y-4">
                  <div className="bg-white rounded-lg p-4 border border-[#0060b4]/20">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">Typical Campaign</span>
                      <span className="text-[#0060b4]">5 lakh - 50 lakh</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-[#0060b4]/70 rounded-full" style={{ width: '40%' }}></div>
                    </div>
                  </div>
                  <div className="bg-white rounded-lg p-4 border border-[#0060b4]/20">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">Major Event</span>
                      <span className="text-[#0060b4]">10 crore+</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-[#0060b4] rounded-full" style={{ width: '100%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#E6F2FF] rounded-2xl p-8 border border-[#0060b4]/20">
                <div className="flex items-start gap-4 mb-6">
                  <AlertTriangle className="w-8 h-8 text-[#0060b4] flex-shrink-0" />
                  <div>
                    <h3 className="text-xl mb-2">This Traffic Is The Biggest Cause Of:</h3>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    "High complaint rates",
                    "ISP throttling",
                    "Temporary 4xx slow-downs",
                    "Hard 5xx rejections",
                    "IP reputation degradation",
                    "Blacklist entries"
                  ].map((issue, index) => (
                    <div key={index} className="flex items-center gap-2 bg-white rounded-lg p-3">
                      <div className="w-2 h-2 bg-[#0060b4] rounded-full"></div>
                      <span className="text-gray-700">{issue}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}