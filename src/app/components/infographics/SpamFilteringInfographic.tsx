import { 
  Shield, 
  Mail, 
  Activity, 
  CheckCircle2, 
  Gauge, 
  Inbox,
  Archive,
  Ban,
  ArrowRight,
  ArrowDown
} from 'lucide-react';

export function SpamFilteringInfographic() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-slate-100 p-4 sm:p-6 md:p-8 lg:p-12 flex items-center justify-center">
      <div className="w-full max-w-[900px] mx-auto">
        
        {/* Header */}
        <div className="flex justify-center mb-8 sm:mb-12 md:mb-16">
          <div className="inline-flex flex-col sm:flex-row items-center gap-3 sm:gap-4 px-6 sm:px-8 md:px-10 py-4 sm:py-5 rounded-3xl bg-gradient-to-r from-pink-100 via-purple-100 to-teal-100 shadow-lg">
            <div className="relative">
              <div className="absolute inset-0 bg-pink-200 rounded-2xl blur-md opacity-50"></div>
              <div className="relative bg-white p-3 rounded-2xl">
                <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600" />
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-pink-600 absolute -bottom-1 -right-1 bg-white rounded-full" />
              </div>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-800 text-center sm:text-left">Spam Filtering Process</h2>
          </div>
        </div>

        {/* Main Flow Container */}
        <div className="relative">
          
          {/* Flow Steps */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            
            {/* Step 1 - Email Reception */}
            <div className="relative">
              <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-lg border-2 border-pink-200 hover:shadow-xl transition-shadow">
                <div className="absolute -top-4 left-6">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center text-white font-bold text-lg shadow-md">
                    <span>1</span>
                  </div>
                </div>
                
                <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-2 mt-4">Email Reception</h2>
                <p className="text-xs sm:text-sm text-gray-500 mb-5">(SMTP Entry)</p>
                
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded bg-pink-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3 h-3 text-pink-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs sm:text-sm font-medium text-gray-700">TLS</p>
                      <p className="text-xs text-gray-500">TS Enforcement</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded bg-pink-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3 h-3 text-pink-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs sm:text-sm font-medium text-gray-700">SMTP Behavior</p>
                      <p className="text-xs text-gray-500">Check</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded bg-pink-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3 h-3 text-pink-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs sm:text-sm font-medium text-gray-700">HELO / EHLO</p>
                      <p className="text-xs text-gray-500">Validation</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded bg-pink-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3 h-3 text-pink-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs sm:text-sm font-medium text-gray-700">Rate Limiting</p>
                      <p className="text-xs text-gray-500">(Pre-filter)</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Arrow to Step 2 - Hidden on mobile, visible on desktop */}
              <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                <ArrowRight className="w-6 h-6 text-pink-400" />
              </div>
              
              {/* Arrow Down on mobile only */}
              <div className="lg:hidden flex justify-center my-4">
                <ArrowDown className="w-6 h-6 text-pink-400" />
              </div>
            </div>

            {/* Step 2 - Spam Filtering Engine */}
            <div className="relative col-span-1">
              <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-lg border-2 border-purple-200 hover:shadow-xl transition-shadow">
                <div className="absolute -top-4 left-6">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-md">
                    <span>2</span>
                  </div>
                </div>
                
                <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-4 mt-4">Spam Filtering Engine</h2>
                
                {/* Reputation & Content Analysis */}
                <div className="mb-4">
                  <h3 className="text-xs sm:text-sm font-semibold text-purple-700 mb-3">Reputation & Content Analysis</h3>
                  
                  <div className="bg-purple-50 rounded-xl p-3 mb-3">
                    <h4 className="text-xs font-semibold text-gray-600 mb-2 flex items-center gap-1">
                      <Shield className="w-3 h-3" />
                      Trust & Identity
                    </h4>
                    <div className="space-y-1.5 text-xs text-gray-600">
                      <p>• IP Reputation (RBL / Internal Score)</p>
                      <p>• SPF / DKIM / DMARC</p>
                      <p>• Domain Age & ASN Risk</p>
                    </div>
                  </div>
                  
                  <div className="bg-purple-50 rounded-xl p-3">
                    <h4 className="text-xs font-semibold text-gray-600 mb-2 flex items-center gap-1">
                      <Mail className="w-3 h-3" />
                      Message Intelligence
                    </h4>
                    <div className="space-y-1.5 text-xs text-gray-600">
                      <p>• NLP content analysis</p>
                      <p>• URL & link reputation</p>
                      <p>• Attachment & file inspection</p>
                    </div>
                  </div>
                </div>
                
                {/* ML Risk Scoring */}
                <div className="border-t border-purple-200 pt-4">
                  <h3 className="text-xs sm:text-sm font-semibold text-purple-700 mb-3">ML Risk Scoring</h3>
                  
                  {/* Risk Bar */}
                  <div className="mb-3">
                    <div className="flex justify-between text-xs text-gray-500 mb-1.5">
                      <span>0</span>
                      <span className="text-red-600 font-medium">0 — 100</span>
                      <span>100</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-gradient-to-r from-green-300 via-yellow-300 via-orange-300 to-red-400 shadow-inner"></div>
                  </div>
                  
                  <div className="space-y-1.5 text-xs text-gray-600 mb-3">
                    <p>• Feature aggregation (identity + content)</p>
                    <p>• Historical attack patterns</p>
                    <p>• Behavioural signals</p>
                  </div>
                  
                  <div className="bg-purple-100 rounded-lg p-2.5 text-xs">
                    <p className="font-medium text-gray-700 mb-1">Output: Composite Risk Score (0–100)</p>
                    <p className="text-gray-600">Explainable, feature-based scoring</p>
                  </div>
                </div>
              </div>
              
              {/* Arrow to Step 3 - Hidden on mobile, visible on desktop */}
              <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                <ArrowRight className="w-6 h-6 text-purple-400" />
              </div>
              
              {/* Arrow Down on mobile only */}
              <div className="lg:hidden flex justify-center my-4">
                <ArrowDown className="w-6 h-6 text-purple-400" />
              </div>
            </div>

            {/* Step 3 - Policy Decision Engine */}
            <div className="relative">
              <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-lg border-2 border-teal-200 hover:shadow-xl transition-shadow">
                <div className="absolute -top-4 left-6">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white font-bold text-lg shadow-md">
                    <span>3</span>
                  </div>
                </div>
                
                <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-4 mt-4">Policy Decision Engine</h2>
                
                {/* Risk Score Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-teal-100 rounded-lg mb-5">
                  <Gauge className="w-4 h-4 text-teal-600" />
                  <span className="text-xs font-semibold text-teal-700">Risk Score 0 — 100</span>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-lg bg-green-100 flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs sm:text-sm font-semibold text-gray-700">Low</p>
                      <p className="text-xs text-gray-500">Deliver</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-lg bg-amber-100 flex items-center justify-center">
                      <Activity className="w-4 h-4 text-amber-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs sm:text-sm font-semibold text-gray-700">Medium</p>
                      <p className="text-xs text-gray-500">Warn</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-lg bg-orange-100 flex items-center justify-center">
                      <Archive className="w-4 h-4 text-orange-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs sm:text-sm font-semibold text-gray-700">High</p>
                      <p className="text-xs text-gray-500">Quarantine</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-lg bg-red-100 flex items-center justify-center">
                      <Ban className="w-4 h-4 text-red-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs sm:text-sm font-semibold text-gray-700">Critical</p>
                      <p className="text-xs text-gray-500">Reject / Block</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-5 pt-4 border-t border-teal-200">
                  <p className="text-xs text-gray-600 text-center">Deterministic policy + AI-assisted scoring</p>
                </div>
              </div>
            </div>
          </div>

          {/* Arrow Down to Outcomes */}
          <div className="flex justify-center mb-6 sm:mb-8">
            <ArrowDown className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400" />
          </div>

          {/* Final Outcomes */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            {/* Inbox */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-lg border-2 border-green-200 hover:shadow-xl transition-shadow">
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-4">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
                    <Inbox className="w-7 h-7 sm:w-8 sm:h-8 text-green-600" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                  </div>
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-1">Inbox</h3>
                <p className="text-xs sm:text-sm text-gray-500">Delivered to user mailbox</p>
              </div>
            </div>

            {/* Quarantine */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-lg border-2 border-amber-200 hover:shadow-xl transition-shadow">
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-4">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center">
                    <Archive className="w-7 h-7 sm:w-8 sm:h-8 text-amber-600" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-amber-500 rounded-full flex items-center justify-center">
                    <Activity className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                  </div>
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-1">Quarantine</h3>
                <p className="text-xs sm:text-sm text-gray-500">Admin review / user release</p>
              </div>
            </div>

            {/* Reject */}
            <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-lg border-2 border-red-200 hover:shadow-xl transition-shadow">
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-4">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-red-100 to-red-200 flex items-center justify-center">
                    <Ban className="w-7 h-7 sm:w-8 sm:h-8 text-red-600" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-red-500 rounded-full flex items-center justify-center">
                    <Ban className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                  </div>
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-1">Reject</h3>
                <p className="text-xs sm:text-sm text-gray-500">Blocked at gateway</p>
              </div>
            </div>
          </div>

          {/* Feedback & Learning Loop */}
          <div className="relative">
            <div className="bg-gradient-to-r from-slate-50 to-gray-50 rounded-2xl p-5 sm:p-6 shadow-lg border-2 border-dashed border-gray-300">
              <div className="text-center mb-4">
                <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-white rounded-full shadow-sm">
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-teal-400 to-purple-400"></div>
                  <h3 className="text-sm sm:text-base font-semibold text-gray-800">Feedback & Learning Loop</h3>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-8 text-xs sm:text-sm">
                <div className="flex items-center justify-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-teal-400"></div>
                  <span className="text-gray-600">User spam / not-spam feedback</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                  <span className="text-gray-600">Model re-training & tuning</span>
                </div>
              </div>
            </div>

            {/* Curved arrow back to top - Hidden on mobile */}
            <div className="hidden sm:block absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full">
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
        <div className="h-8 sm:h-12"></div>
      </div>
    </div>
  );
}
