import { Shield, Target, TrendingUp, Zap, Award, CheckCircle2 } from "lucide-react";

export function EmailArchitectureIPPools() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 bg-white text-[#0060b4] px-6 py-3 rounded-full border border-[#0060b4]/20 mb-6">
              <Shield className="w-5 h-5" />
              <span>IP Pool Management</span>
            </div>
            <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
              Dedicated IP Pools
              <span className="block text-[#0060b4]">For Maximum Deliverability</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Strategic IP segregation ensures each traffic type maintains optimal sender reputation 
              and delivery performance.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {/* Business IP Pool */}
            <div className="bg-[#E6F2FF] rounded-3xl p-8 border-2 border-[#0060b4]/30 hover:shadow-xl transition-all">
              <div className="w-20 h-20 bg-[#0060b4] rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl text-center mb-4 text-[#0060b4]">Business IP Pool</h3>
              <p className="text-center text-gray-700 mb-6">
                Ultra-clean IPs exclusively for business communication
              </p>
              
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-4 border border-[#0060b4]/20">
                  <div className="flex items-center gap-3 mb-2">
                    <Award className="w-5 h-5 text-[#0060b4]" />
                    <h4 className="text-sm">Ultra-High Deliverability</h4>
                  </div>
                  <p className="text-xs text-gray-600">
                    Premium reputation with all major ISPs and email providers
                  </p>
                </div>
                
                <div className="bg-white rounded-xl p-4 border border-[#0060b4]/20">
                  <div className="flex items-center gap-3 mb-2">
                    <Shield className="w-5 h-5 text-[#0060b4]" />
                    <h4 className="text-sm">RepuGEC Protection</h4>
                  </div>
                  <p className="text-xs text-gray-600">
                    Reputation Guard & Enhancement Control for maintaining pristine sender scores
                  </p>
                </div>
                
                <div className="bg-white rounded-xl p-4 border border-[#0060b4]/20">
                  <div className="flex items-center gap-3 mb-2">
                    <CheckCircle2 className="w-5 h-5 text-[#0060b4]" />
                    <h4 className="text-sm">Zero Bulk Traffic</h4>
                  </div>
                  <p className="text-xs text-gray-600">
                    Exclusively reserved for business email, never mixed with marketing
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-[#0060b4]/20">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl text-[#0060b4] mb-1">99.9%</div>
                    <div className="text-xs text-gray-600">Inbox Rate</div>
                  </div>
                  <div>
                    <div className="text-2xl text-[#0060b4] mb-1">&lt;2s</div>
                    <div className="text-xs text-gray-600">Avg Delivery</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Transactional IP Pools */}
            <div className="bg-[#E6F2FF] rounded-3xl p-8 border-2 border-[#0060b4]/30 hover:shadow-xl transition-all">
              <div className="w-20 h-20 bg-[#0060b4] rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Zap className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl text-center mb-4 text-[#0060b4]">Transactional IP Pools</h3>
              <p className="text-center text-gray-700 mb-6">
                Priority and standard pools for mission-critical emails
              </p>
              
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-4 border border-[#0060b4]/20">
                  <div className="flex items-center gap-3 mb-2">
                    <Zap className="w-5 h-5 text-[#0060b4]" />
                    <h4 className="text-sm">Priority Pool (OTP)</h4>
                  </div>
                  <p className="text-xs text-gray-600">
                    Sub-10-second delivery for OTPs, password resets, and critical notifications
                  </p>
                </div>
                
                <div className="bg-white rounded-xl p-4 border border-[#0060b4]/20">
                  <div className="flex items-center gap-3 mb-2">
                    <Target className="w-5 h-5 text-[#0060b4]" />
                    <h4 className="text-sm">Standard Pool</h4>
                  </div>
                  <p className="text-xs text-gray-600">
                    Invoices, receipts, and standard transactional emails with guaranteed delivery
                  </p>
                </div>
                
                <div className="bg-white rounded-xl p-4 border border-[#0060b4]/20">
                  <div className="flex items-center gap-3 mb-2">
                    <Shield className="w-5 h-5 text-[#0060b4]" />
                    <h4 className="text-sm">Branding & Warmup IPs</h4>
                  </div>
                  <p className="text-xs text-gray-600">
                    Dedicated IPs for brand reputation building and IP warmup processes
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-[#0060b4]/20">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl text-[#0060b4] mb-1">5-10s</div>
                    <div className="text-xs text-gray-600">OTP Delivery</div>
                  </div>
                  <div>
                    <div className="text-2xl text-[#0060b4] mb-1">99.99%</div>
                    <div className="text-xs text-gray-600">SLA Uptime</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Promotional IP Pool */}
            <div className="bg-[#E6F2FF] rounded-3xl p-8 border-2 border-[#0060b4]/30 hover:shadow-xl transition-all">
              <div className="w-20 h-20 bg-[#0060b4] rounded-2xl flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl text-center mb-4 text-[#0060b4]">Promotional IP Pool</h3>
              <p className="text-center text-gray-700 mb-6">
                Bulk-optimized IPs for marketing campaigns
              </p>
              
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-4 border border-[#0060b4]/20">
                  <div className="flex items-center gap-3 mb-2">
                    <TrendingUp className="w-5 h-5 text-[#0060b4]" />
                    <h4 className="text-sm">Bulk-Optimized</h4>
                  </div>
                  <p className="text-xs text-gray-600">
                    Handles throttling, ISP limits, and complaint feedback loops automatically
                  </p>
                </div>
                
                <div className="bg-white rounded-xl p-4 border border-[#0060b4]/20">
                  <div className="flex items-center gap-3 mb-2">
                    <Shield className="w-5 h-5 text-[#0060b4]" />
                    <h4 className="text-sm">Reputation Isolated</h4>
                  </div>
                  <p className="text-xs text-gray-600">
                    Completely separated from business and transactional traffic
                  </p>
                </div>
                
                <div className="bg-white rounded-xl p-4 border border-[#0060b4]/20">
                  <div className="flex items-center gap-3 mb-2">
                    <CheckCircle2 className="w-5 h-5 text-[#0060b4]" />
                    <h4 className="text-sm">High Volume Ready</h4>
                  </div>
                  <p className="text-xs text-gray-600">
                    Scale to 10 crore+ emails without impacting other services
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-[#0060b4]/20">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl text-[#0060b4] mb-1">10Cr+</div>
                    <div className="text-xs text-gray-600">Monthly Cap</div>
                  </div>
                  <div>
                    <div className="text-2xl text-[#0060b4] mb-1">Auto</div>
                    <div className="text-xs text-gray-600">Throttling</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* IP Management Strategy */}
          <div className="bg-[#E6F2FF] rounded-3xl p-12 border border-[#0060b4]/20">
            <h3 className="text-3xl text-center mb-12 text-[#0060b4]">Advanced IP Management Strategy</h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 border border-[#0060b4]/20">
                  <Shield className="w-8 h-8 text-[#0060b4]" />
                </div>
                <h4 className="mb-3 text-gray-900">Reputation Monitoring</h4>
                <p className="text-sm text-gray-600">
                  Real-time tracking of sender scores across all major blacklists and reputation services
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 border border-[#0060b4]/20">
                  <TrendingUp className="w-8 h-8 text-[#0060b4]" />
                </div>
                <h4 className="mb-3 text-gray-900">IP Warmup</h4>
                <p className="text-sm text-gray-600">
                  Gradual volume ramping with dedicated warmup pools for new IP addresses
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 border border-[#0060b4]/20">
                  <Target className="w-8 h-8 text-[#0060b4]" />
                </div>
                <h4 className="mb-3 text-gray-900">ISP Optimization</h4>
                <p className="text-sm text-gray-600">
                  Per-ISP throttling and delivery optimization based on real-time feedback
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 border border-[#0060b4]/20">
                  <Award className="w-8 h-8 text-[#0060b4]" />
                </div>
                <h4 className="mb-3 text-gray-900">Clean IP Rotation</h4>
                <p className="text-sm text-gray-600">
                  Automatic rotation to maintain optimal sender reputation across all pools
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}