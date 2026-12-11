import { Shield, Mail, AlertTriangle, CheckCircle2, ArrowRight, ArrowDown, Inbox, Archive, Ban, Activity, Gauge } from "lucide-react";
import spamFenceLogo from "@/assets/ec50fffbc610fb8376fa07d4eac0a9d736a3d2f7.png";

export function EmailSecurityDiagram() {
  return (
    <div className="relative w-full bg-gradient-to-br from-gray-50 via-white to-blue-50/30 py-16">
      <div className="container mx-auto px-6">
        {/* Title Section */}
        <div className="text-center mb-16">
          {/* Minimal top accent */}
          <div className="w-16 h-1 bg-[#11a958] mx-auto mb-6 rounded-full"></div>
          
          <h3 className="text-2xl lg:text-3xl text-gray-900 mb-3 font-bold">
            Securing Email: How SpamFence Stops Threats Before They Reach You
          </h3>
          <p className="text-base text-[#726e6e]">
            Phishing, malware, and spam emails are filtered out at this stage
          </p>
        </div>

        {/* Spam Filtering Process Diagram */}
        <div className="w-full max-w-[900px] mx-auto mt-16">
          
          {/* Main Flow Container */}
          <div className="relative">
            
            {/* Flow Steps */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
              
              {/* Step 1 - Email Reception */}
              <div className="relative">
                <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-[#ee292c]/30">
                  <div className="absolute -top-3 left-6">
                    <div className="w-10 h-10 rounded-lg bg-[#ee292c] flex items-center justify-center text-white font-bold text-lg shadow-md">
                      <span>1</span>
                    </div>
                  </div>
                  
                  <h2 className="text-lg font-semibold text-gray-900 mb-2 mt-4">Email Reception</h2>
                  <p className="text-sm text-[#726e6e] mb-5">(SMTP Entry)</p>
                  
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <div className="w-5 h-5 rounded bg-[#ee292c]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3 h-3 text-[#ee292c]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">TLS</p>
                        <p className="text-xs text-[#726e6e]">TS Enforcement</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-2">
                      <div className="w-5 h-5 rounded bg-[#ee292c]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3 h-3 text-[#ee292c]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">SMTP Behavior</p>
                        <p className="text-xs text-[#726e6e]">Check</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-2">
                      <div className="w-5 h-5 rounded bg-[#ee292c]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3 h-3 text-[#ee292c]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">HELO / EHLO</p>
                        <p className="text-xs text-[#726e6e]">Validation</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-2">
                      <div className="w-5 h-5 rounded bg-[#ee292c]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3 h-3 text-[#ee292c]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">Rate Limiting</p>
                        <p className="text-xs text-[#726e6e]">(Pre-filter)</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Arrow to Step 2 */}
                <div className="absolute -right-3 top-1/2 -translate-y-1/2 z-10 hidden lg:block">
                  <ArrowRight className="w-6 h-6 text-gray-400" />
                </div>
              </div>

              {/* Step 2 - Spam Filtering Engine */}
              <div className="relative col-span-1">
                <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-[#0060b4]/30">
                  <div className="absolute -top-3 left-6">
                    <div className="w-10 h-10 rounded-lg bg-[#0060b4] flex items-center justify-center text-white font-bold text-lg shadow-md">
                      <span>2</span>
                    </div>
                  </div>
                  
                  <h2 className="text-lg font-semibold text-gray-900 mb-4 mt-4">Spam Filtering Engine</h2>
                  
                  {/* Reputation & Content Analysis */}
                  <div className="mb-4">
                    <h3 className="text-sm font-semibold text-[#0060b4] mb-3">Reputation & Content Analysis</h3>
                    
                    <div className="bg-[#0060b4]/5 rounded-xl p-3 mb-3 border border-[#0060b4]/10">
                      <h4 className="text-xs font-semibold text-gray-900 mb-2 flex items-center gap-1">
                        <Shield className="w-3 h-3" />
                        Trust & Identity
                      </h4>
                      <div className="space-y-1.5 text-xs text-[#726e6e]">
                        <p>• IP Reputation (RBL / Internal Score)</p>
                        <p>• SPF / DKIM / DMARC</p>
                        <p>• Domain Age & ASN Risk</p>
                      </div>
                    </div>
                    
                    <div className="bg-[#0060b4]/5 rounded-xl p-3 border border-[#0060b4]/10">
                      <h4 className="text-xs font-semibold text-gray-900 mb-2 flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        Message Intelligence
                      </h4>
                      <div className="space-y-1.5 text-xs text-[#726e6e]">
                        <p>• NLP content analysis</p>
                        <p>• URL & link reputation</p>
                        <p>• Attachment & file inspection</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* ML Risk Scoring */}
                  <div className="border-t border-[#0060b4]/20 pt-4">
                    <h3 className="text-sm font-semibold text-[#0060b4] mb-3">ML Risk Scoring</h3>
                    
                    {/* Risk Bar */}
                    <div className="mb-3">
                      <div className="flex justify-between text-xs text-[#726e6e] mb-1.5">
                        <span>0</span>
                        <span className="text-[#ee292c] font-medium">0 — 100</span>
                        <span>100</span>
                      </div>
                      <div className="h-2.5 rounded-full bg-[#11a958] shadow-inner"></div>
                    </div>
                    
                    <div className="space-y-1.5 text-xs text-[#726e6e] mb-3">
                      <p>• Feature aggregation (identity + content)</p>
                      <p>• Historical attack patterns</p>
                      <p>• Behavioural signals</p>
                    </div>
                    
                    <div className="bg-[#0060b4]/10 rounded-lg p-2.5 text-xs border border-[#0060b4]/20">
                      <p className="font-medium text-gray-900 mb-1">Output: Composite Risk Score (0–100)</p>
                      <p className="text-[#726e6e]">Explainable, feature-based scoring</p>
                    </div>
                  </div>
                </div>
                
                {/* Arrow to Step 3 */}
                <div className="absolute -right-3 top-1/2 -translate-y-1/2 z-10 hidden lg:block">
                  <ArrowRight className="w-6 h-6 text-gray-400" />
                </div>
              </div>

              {/* Step 3 - Policy Decision Engine */}
              <div className="relative">
                <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-[#11a958]/30">
                  <div className="absolute -top-3 left-6">
                    <div className="w-10 h-10 rounded-lg bg-[#11a958] flex items-center justify-center text-white font-bold text-lg shadow-md">
                      <span>3</span>
                    </div>
                  </div>
                  
                  <h2 className="text-lg font-semibold text-gray-900 mb-4 mt-4">Policy Decision Engine</h2>
                  
                  {/* Risk Score Badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#11a958]/10 rounded-lg mb-5 border border-[#11a958]/20">
                    <Gauge className="w-4 h-4 text-[#11a958]" />
                    <span className="text-xs font-semibold text-[#11a958]">Risk Score 0 — 100</span>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-lg bg-[#11a958]/10 flex items-center justify-center border border-[#11a958]/20">
                        <CheckCircle2 className="w-4 h-4 text-[#11a958]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">Low</p>
                        <p className="text-xs text-[#726e6e]">Deliver</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-lg bg-[#0060b4]/10 flex items-center justify-center border border-[#0060b4]/20">
                        <Activity className="w-4 h-4 text-[#0060b4]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">Medium</p>
                        <p className="text-xs text-[#726e6e]">Warn</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-lg bg-[#ee292c]/10 flex items-center justify-center border border-[#ee292c]/20">
                        <Archive className="w-4 h-4 text-[#ee292c]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">High</p>
                        <p className="text-xs text-[#726e6e]">Quarantine</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-lg bg-[#ee292c]/10 flex items-center justify-center border border-[#ee292c]/20">
                        <Ban className="w-4 h-4 text-[#ee292c]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">Critical</p>
                        <p className="text-xs text-[#726e6e]">Reject / Block</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-5 pt-4 border-t border-[#11a958]/20">
                    <p className="text-xs text-[#726e6e] text-center">Deterministic policy + AI-assisted scoring</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Arrow Down to Outcomes */}
            <div className="flex justify-center mb-8">
              <ArrowDown className="w-8 h-8 text-gray-400" />
            </div>

            {/* Final Outcomes */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
              {/* Inbox */}
              <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-[#11a958]/30">
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-4">
                    <div className="w-16 h-16 rounded-xl bg-[#11a958]/10 flex items-center justify-center border-2 border-[#11a958]/20">
                      <Inbox className="w-8 h-8 text-[#11a958]" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-[#11a958] rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Inbox</h3>
                  <p className="text-sm text-[#726e6e]">Delivered to user mailbox</p>
                </div>
              </div>

              {/* Quarantine */}
              <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-[#0060b4]/30">
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-4">
                    <div className="w-16 h-16 rounded-xl bg-[#0060b4]/10 flex items-center justify-center border-2 border-[#0060b4]/20">
                      <Archive className="w-8 h-8 text-[#0060b4]" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-[#0060b4] rounded-full flex items-center justify-center">
                      <Activity className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Quarantine</h3>
                  <p className="text-sm text-[#726e6e]">Admin review / user release</p>
                </div>
              </div>

              {/* Reject */}
              <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-[#ee292c]/30">
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-4">
                    <div className="w-16 h-16 rounded-xl bg-[#ee292c]/10 flex items-center justify-center border-2 border-[#ee292c]/20">
                      <Ban className="w-8 h-8 text-[#ee292c]" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-[#ee292c] rounded-full flex items-center justify-center">
                      <Ban className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">Reject</h3>
                  <p className="text-sm text-[#726e6e]">Blocked at gateway</p>
                </div>
              </div>
            </div>

            {/* Feedback & Learning Loop */}
            <div className="relative">
              <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-dashed border-gray-300">
                <div className="text-center mb-4">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-lg shadow-sm border border-gray-200">
                    <div className="w-3 h-3 rounded-full bg-[#0060b4]"></div>
                    <h3 className="text-base font-semibold text-gray-900">Feedback & Learning Loop</h3>
                  </div>
                </div>
                
                <div className="flex flex-col lg:flex-row justify-center gap-4 lg:gap-8 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#11a958]"></div>
                    <span className="text-[#726e6e]">User spam / not-spam feedback</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#ee292c]"></div>
                    <span className="text-[#726e6e]">Model re-training & tuning</span>
                  </div>
                </div>
              </div>

              {/* Curved arrow back to top */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full hidden lg:block">
                <svg width="100" height="60" className="text-gray-400">
                  <defs>
                    <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                      <polygon points="0 0, 10 3, 0 6" fill="currentColor" />
                    </marker>
                  </defs>
                  <path
                    d="M 50 60 Q 50 30, 50 10"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray="5,5"
                    markerEnd="url(#arrowhead)"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Bottom padding */}
          <div className="h-12"></div>
        </div>
      </div>
    </div>
  );
}
