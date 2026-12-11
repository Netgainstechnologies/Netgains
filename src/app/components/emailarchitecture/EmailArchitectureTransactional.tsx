import { Zap, Clock, Shield, CheckCircle2, AlertCircle } from "lucide-react";

export function EmailArchitectureTransactional() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="inline-flex items-center gap-3 bg-white text-[#0060b4] px-6 py-3 rounded-full border border-[#0060b4]/20 mb-6">
                <Zap className="w-5 h-5" />
                <span>Category C: Transactional Email</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
                Transactional Email
                <span className="block text-[#0060b4]">(M3C.quantum)</span>
              </h2>
              
              <div className="flex gap-3 mb-8">
                <span className="px-4 py-2 bg-white text-[#0060b4] rounded-lg border border-[#0060b4]/20">System-generated</span>
                <span className="px-4 py-2 bg-white text-[#0060b4] rounded-lg border border-[#0060b4]/20">SLA-driven</span>
                <span className="px-4 py-2 bg-white text-[#0060b4] rounded-lg border border-[#0060b4]/20">Must always succeed</span>
              </div>

              <p className="text-lg text-gray-600 mb-8">
                Transactional email has two distinct behaviors that require completely different infrastructure approaches.
              </p>

              <div className="space-y-6">
                {/* Priority Transactional */}
                <div className="bg-[#E6F2FF] rounded-2xl p-8 border-2 border-[#0060b4]/30">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-[#0060b4] rounded-xl flex items-center justify-center">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl">1. Priority Transactional</h3>
                      <p className="text-sm text-gray-600">(OTP, password reset, alerts)</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="w-5 h-5 text-[#0060b4]" />
                        <span>Delivery Expectation</span>
                      </div>
                      <div className="text-3xl text-[#0060b4]">5-10 seconds</div>
                    </div>
                    
                    <div className="space-y-2">
                      {[
                        "Must never be queued behind any large-volume traffic",
                        "Requires clean, reputation-protected IPs",
                        "Ultra-low latency routing"
                      ].map((req, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{req}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Non-Priority Transactional */}
                <div className="bg-[#E6F2FF] rounded-2xl p-8 border border-[#0060b4]/20">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-[#0060b4] rounded-xl flex items-center justify-center">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl">2. Non-Priority Transactional</h3>
                      <p className="text-sm text-gray-600">(statements, contract notes, reports)</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="w-5 h-5 text-[#0060b4]" />
                        <span>Delivery Window</span>
                      </div>
                      <div className="text-2xl text-[#0060b4]">Hours / End of Day</div>
                    </div>
                    
                    <div className="space-y-2">
                      {[
                        "Volumes can reach 1 lakh to 10 crore",
                        "Behaves like large batch sending",
                        "Requires high-capacity queues"
                      ].map((req, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-[#0060b4] flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{req}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:sticky lg:top-8">
              <div className="bg-[#E6F2FF] rounded-3xl p-8 shadow-lg border border-[#0060b4]/20">
                <h3 className="text-2xl mb-6 text-[#0060b4]">Infrastructure Requirements</h3>
                <div className="space-y-4">
                  {[
                    "Separate high-priority queues for OTP",
                    "Bulk-capacity queues for non-priority transactional",
                    "SLA-driven sending engine",
                    "Dynamic throttling and intelligent retry logic",
                    "Dedicated IP pools",
                    "Real-time webhook delivery"
                  ].map((req, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 flex-shrink-0 mt-0.5 text-[#0060b4]" />
                      <span className="text-gray-700">{req}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 bg-[#E6F2FF] rounded-2xl p-8 border-2 border-[#0060b4]/20">
                <h3 className="text-xl mb-4 text-[#0060b4] flex items-center gap-2">
                  <AlertCircle className="w-6 h-6" />
                  Why Transactional Email Must Be Isolated
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      problem: "OTPs cannot wait behind 10 million statements",
                      impact: "Critical"
                    },
                    {
                      problem: "Big batch transactional sends must not slow down Business Email",
                      impact: "High"
                    },
                    {
                      problem: "Priority traffic requires ultra-low latency",
                      impact: "Critical"
                    },
                    {
                      problem: "Mixing would immediately break SLAs",
                      impact: "Critical"
                    }
                  ].map((item, index) => (
                    <div key={index} className="bg-white rounded-lg p-4 border border-[#0060b4]/20">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-2 h-2 bg-[#0060b4] rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-800">{item.problem}</span>
                      </div>
                      <div className="ml-5">
                        <span className={`text-xs px-2 py-1 rounded ${
                          item.impact === 'Critical' ? 'bg-white text-[#0060b4] border border-[#0060b4]/20' : 'bg-white text-[#0060b4]/80 border border-[#0060b4]/10'
                        }`}>
                          {item.impact} Impact
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 bg-[#0060b4] rounded-2xl p-6 text-white">
                <div className="flex items-center gap-3 mb-2">
                  <Shield className="w-6 h-6" />
                  <h4 className="text-lg">SLA Protection</h4>
                </div>
                <p className="text-sm">
                  By isolating transactional email, we guarantee 99.99% uptime and 
                  sub-10-second delivery for priority messages.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}