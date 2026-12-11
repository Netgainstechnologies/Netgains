import { ArrowRight, Mail, Zap, TrendingUp, Server, Database, Shield } from "lucide-react";

export function EmailArchitectureTrafficFlow() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 bg-white text-[#0060b4] px-6 py-3 rounded-full border border-[#0060b4]/20 mb-6">
              <Zap className="w-5 h-5" />
              <span>Traffic Flow Architecture</span>
            </div>
            <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
              Complete Email Processing
              <span className="block text-[#0060b4]">Pipeline</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From ingestion to delivery, every email type follows an optimized path through our infrastructure.
            </p>
          </div>

          {/* Flow Diagram */}
          <div className="relative">
            {/* Internet Traffic Entry */}
            <div className="flex flex-col items-center mb-8">
              <div className="bg-gray-800 text-white rounded-2xl px-8 py-6 shadow-xl">
                <div className="flex items-center gap-3">
                  <Mail className="w-6 h-6" />
                  <span className="text-xl">Internet Traffic</span>
                </div>
              </div>
              <ArrowRight className="w-8 h-8 text-gray-400 rotate-90 my-4" />
            </div>

            {/* FlexCloud Processing */}
            <div className="bg-[#E6F2FF] rounded-3xl p-8 mb-8 border-2 border-[#0060b4]/20">
              <h3 className="text-2xl text-center mb-8 text-[#0060b4]">FlexCloud Multi-DC Processing</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl p-6 border border-[#0060b4]/20 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-[#0060b4] rounded-lg flex items-center justify-center">
                      <Server className="w-5 h-5 text-white" />
                    </div>
                    <h4 className="text-lg">Primary Load Balancer Cluster</h4>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">Mumbai DC (Primary)</p>
                  <ul className="text-xs text-gray-600 space-y-1">
                    <li>• Real-time traffic distribution</li>
                    <li>• Database redundancy & sync</li>
                  </ul>
                </div>
                <div className="bg-white rounded-xl p-6 border border-[#0060b4]/20 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-[#0060b4] rounded-lg flex items-center justify-center">
                      <Database className="w-5 h-5 text-white" />
                    </div>
                    <h4 className="text-lg">DB Load Balancer Cluster</h4>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">Chennai DC (DR)</p>
                  <ul className="text-xs text-gray-600 space-y-1">
                    <li>• Real-time traffic distribution</li>
                    <li>• Database redundancy & sync</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Three Arrows */}
            <div className="grid md:grid-cols-3 gap-8 my-4">
              <ArrowRight className="w-8 h-8 text-[#0060b4] rotate-90 mx-auto block" />
              <ArrowRight className="w-8 h-8 text-[#0060b4]/60 rotate-90 mx-auto block" />
              <ArrowRight className="w-8 h-8 text-[#0060b4] rotate-90 mx-auto block" />
            </div>

            {/* Three Traffic Paths */}
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              {/* Business Email Path */}
              <div className="bg-[#E6F2FF] rounded-2xl p-6 border-2 border-[#0060b4]/30">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-[#0060b4] rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Mail className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl text-[#0060b4]">OfficeConnect</h4>
                  <p className="text-sm text-[#0060b4]/80">(Business eMail)</p>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-white rounded-lg p-4 border border-[#0060b4]/20 text-center">
                    <p className="text-sm mb-2">High Performance, Scalable & Secure Storage</p>
                    <p className="text-xs text-gray-600">User authentication & storage</p>
                  </div>
                  <ArrowRight className="w-6 h-6 text-[#0060b4]/60 rotate-90 mx-auto" />
                  <div className="bg-white rounded-lg p-4 border border-[#0060b4]/20 text-center">
                    <p className="text-sm mb-2">Protocol Layer</p>
                    <p className="text-xs text-gray-600">IMAP, POP3, SMTP, MAPI, EWS</p>
                  </div>
                  <ArrowRight className="w-6 h-6 text-[#0060b4]/60 rotate-90 mx-auto" />
                  <div className="bg-white rounded-lg p-4 border border-[#0060b4]/20 text-center">
                    <p className="text-sm mb-2">Dedicated MTA Cluster</p>
                    <p className="text-xs text-gray-600">Mumbai</p>
                  </div>
                  <ArrowRight className="w-6 h-6 text-[#0060b4]/60 rotate-90 mx-auto" />
                  <div className="bg-[#0060b4] text-white rounded-lg p-4 text-center">
                    <p className="text-sm mb-2">Business IP Pool</p>
                    <p className="text-xs">Ultra-high reputation IPs</p>
                  </div>
                </div>
              </div>

              {/* Promotional Path */}
              <div className="bg-[#E6F2FF] rounded-2xl p-6 border-2 border-[#0060b4]/20">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-[#0060b4] rounded-xl flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl text-[#0060b4]">M3C.promo</h4>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-white rounded-lg p-4 border border-[#0060b4]/20 text-center">
                    <p className="text-sm mb-2">DB Servers</p>
                    <p className="text-xs text-gray-600">Campaign data & analytics</p>
                  </div>
                  <ArrowRight className="w-6 h-6 text-[#0060b4]/60 rotate-90 mx-auto" />
                  <div className="bg-white rounded-lg p-4 border border-[#0060b4]/20 text-center">
                    <p className="text-sm mb-2">Promotional Engine</p>
                    <p className="text-xs text-gray-600">Campaign management</p>
                  </div>
                  <ArrowRight className="w-6 h-6 text-[#0060b4]/60 rotate-90 mx-auto" />
                  <div className="bg-white rounded-lg p-4 border border-[#0060b4]/20 text-center">
                    <p className="text-sm mb-2">Bulk SMTP Queue</p>
                    <p className="text-xs text-gray-600">Throttling & scheduling</p>
                  </div>
                  <ArrowRight className="w-6 h-6 text-[#0060b4]/60 rotate-90 mx-auto" />
                  <div className="bg-white rounded-lg p-4 border border-[#0060b4]/20 text-center">
                    <p className="text-sm mb-2">Promotional MTA</p>
                    <p className="text-xs text-gray-600">Chennai DC</p>
                  </div>
                  <ArrowRight className="w-6 h-6 text-[#0060b4]/60 rotate-90 mx-auto" />
                  <div className="bg-[#0060b4] text-white rounded-lg p-4 text-center">
                    <p className="text-sm mb-2">Promotional IP Pool</p>
                    <p className="text-xs">Bulk-optimized IPs</p>
                  </div>
                </div>
              </div>

              {/* Transactional Path */}
              <div className="bg-[#E6F2FF] rounded-2xl p-6 border-2 border-[#0060b4]/30">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-[#0060b4] rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl text-[#0060b4]">M3C.quantum</h4>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-white rounded-lg p-4 border border-[#0060b4]/20 text-center">
                    <p className="text-sm mb-2">DB Servers</p>
                    <p className="text-xs text-gray-600">API authentication & logs</p>
                  </div>
                  <ArrowRight className="w-6 h-6 text-[#0060b4]/60 rotate-90 mx-auto" />
                  <div className="bg-white rounded-lg p-4 border border-[#0060b4]/20 text-center">
                    <p className="text-sm mb-2">Transactional Router</p>
                    <p className="text-xs text-gray-600">Priority classification</p>
                  </div>
                  <ArrowRight className="w-6 h-6 text-[#0060b4]/60 rotate-90 mx-auto" />
                  <div className="bg-white rounded-lg p-4 border border-[#0060b4]/20 text-center">
                    <p className="text-sm mb-2">Priority/Non-Priority Queues</p>
                    <p className="text-xs text-gray-600">OTP vs standard</p>
                  </div>
                  <ArrowRight className="w-6 h-6 text-[#0060b4]/60 rotate-90 mx-auto" />
                  <div className="bg-white rounded-lg p-4 border border-[#0060b4]/20 text-center">
                    <p className="text-sm mb-2">Dedicated MTA Clusters</p>
                    <p className="text-xs text-gray-600">Mumbai + Chennai</p>
                  </div>
                  <ArrowRight className="w-6 h-6 text-[#0060b4]/60 rotate-90 mx-auto" />
                  <div className="bg-[#0060b4] text-white rounded-lg p-4 text-center">
                    <p className="text-sm mb-2">Transactional IP Pools</p>
                    <p className="text-xs">Priority & Standard IPs</p>
                  </div>
                </div>
              </div>
            </div>

            <ArrowRight className="w-8 h-8 text-gray-400 rotate-90 my-4 mx-auto block" />

            {/* Monitoring Layer */}
            <div className="bg-[#E6F2FF] rounded-2xl p-8 text-center border border-[#0060b4]/20">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Shield className="w-6 h-6 text-[#0060b4]" />
                <h4 className="text-xl text-[#0060b4]">Monitoring + Reputation + Analytics</h4>
              </div>
              <p className="text-gray-700">Real-time tracking, reporting, and reputation protection across all traffic paths</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}