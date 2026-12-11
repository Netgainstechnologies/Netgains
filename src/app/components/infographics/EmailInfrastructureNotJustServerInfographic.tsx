import { 
  Mail, 
  Server, 
  Shield, 
  Filter, 
  FileText, 
  MessageSquare, 
  CheckCircle2, 
  AlertTriangle, 
  Ban, 
  Target,
  ChevronDown,
  ArrowDown,
  ArrowDownRight,
  ArrowDownLeft
} from 'lucide-react';

/**
 * EmailInfrastructureNotJustServerInfographic Component
 * 
 * A complete, self-contained infographic showing "Why Email Infrastructure Is Not 'Just Another Server'"
 * Responsive layout that adapts to mobile, tablet, and desktop screens.
 * 
 * Features:
 * - Modern Apple/Notion-inspired design
 * - Pastel backgrounds with bold typography
 * - Black arrows and borders for architecture flow
 * - Fully responsive (mobile, tablet, desktop)
 * - No external dependencies except lucide-react icons
 * 
 * Usage:
 * ```tsx
 * import { EmailInfrastructureNotJustServerInfographic } from './EmailInfrastructureNotJustServerInfographic';
 * 
 * function App() {
 *   return <EmailInfrastructureNotJustServerInfographic />;
 * }
 * ```
 */
export function EmailInfrastructureNotJustServerInfographic() {
  return (
    <div className="bg-slate-100 py-4 sm:py-8 px-2 sm:px-4 w-full">
      <div className="w-full max-w-[720px] mx-auto bg-white rounded-2xl sm:rounded-3xl shadow-xl p-4 sm:p-6 md:p-8">
        
        {/* Section 2: Email Sending System */}
        <div className="bg-purple-100 rounded-xl sm:rounded-2xl p-3 sm:p-4 mb-2 sm:mb-3 border-2 border-black relative">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg sm:rounded-xl flex items-center justify-center shadow-sm">
              <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" strokeWidth={1.5} />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-gray-800 mb-0.5">Email Sending System</h2>
              <p className="text-[10px] sm:text-xs text-gray-600 font-semibold">Gmail / Outlook, Yahoo, ISPs</p>
            </div>
          </div>
        </div>

        {/* Architecture Arrow 1 */}
        <div className="flex justify-center items-center mb-2 sm:mb-3 relative">
          <div className="flex flex-col items-center">
            <div className="w-0.5 h-3 sm:h-4 bg-black"></div>
            <ArrowDown className="w-5 h-5 sm:w-6 sm:h-6 text-black -mt-1" strokeWidth={2.5} />
          </div>
        </div>

        {/* Section 3: Critical External Dependencies */}
        <div className="border-2 border-black bg-blue-50 rounded-xl sm:rounded-2xl p-3 sm:p-4 mb-2 sm:mb-3 relative">
          
          <h2 className="text-sm sm:text-base font-bold text-gray-800 mb-2 sm:mb-3 text-center mt-1">
            Critical External Dependencies:
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {/* Mailbox Providers */}
            <div className="bg-white rounded-lg sm:rounded-xl p-2.5 sm:p-3 flex items-start gap-2 shadow-sm">
              <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-[11px] sm:text-xs mb-0.5">Mailbox Providers</h3>
                <p className="text-[9px] sm:text-[10px] text-gray-600 font-semibold">Gmail, Outlook, Yahoo, ISPs</p>
              </div>
            </div>

            {/* Filtering Systems */}
            <div className="bg-white rounded-lg sm:rounded-xl p-2.5 sm:p-3 flex items-start gap-2 shadow-sm">
              <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                <Filter className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-600" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-[11px] sm:text-xs mb-0.5">Filtering Systems</h3>
                <p className="text-[9px] sm:text-[10px] text-gray-600 font-semibold">IP, Domain, Content Scoring</p>
              </div>
            </div>

            {/* Reputation Systems */}
            <div className="bg-white rounded-lg sm:rounded-xl p-2.5 sm:p-3 flex items-start gap-2 shadow-sm">
              <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-indigo-600" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-[11px] sm:text-xs mb-0.5">Reputation Systems</h3>
                <p className="text-[9px] sm:text-[10px] text-gray-600 font-semibold">Spam/Phishing Filters</p>
              </div>
            </div>

            {/* Regulatory Frameworks */}
            <div className="bg-white rounded-lg sm:rounded-xl p-2.5 sm:p-3 flex items-start gap-2 shadow-sm">
              <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 bg-teal-100 rounded-lg flex items-center justify-center">
                <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-teal-600" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-[11px] sm:text-xs mb-0.5">Regulatory Frameworks</h3>
                <p className="text-[9px] sm:text-[10px] text-gray-600 font-semibold">DPDP, IT Act, RBI/SEBI</p>
              </div>
            </div>

            {/* User Feedback Signals - spans full width */}
            <div className="bg-white rounded-lg sm:rounded-xl p-2.5 sm:p-3 flex items-start gap-2 sm:col-span-2 shadow-sm">
              <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 bg-cyan-100 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-600" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-[11px] sm:text-xs mb-0.5">User Feedback Signals</h3>
                <p className="text-[9px] sm:text-[10px] text-gray-600 font-semibold">Complaints, Clicks, ...</p>
              </div>
            </div>
          </div>
        </div>

        {/* Architecture Arrow 2 */}
        <div className="flex justify-center items-center mb-2 sm:mb-3 relative">
          <div className="flex flex-col items-center">
            <div className="w-0.5 h-3 sm:h-4 bg-black"></div>
            <ArrowDown className="w-5 h-5 sm:w-6 sm:h-6 text-black -mt-1" strokeWidth={2.5} />
          </div>
        </div>

        {/* Section 4: Operational Management Layers */}
        <div className="border-2 border-black bg-violet-50 rounded-xl sm:rounded-2xl p-3 sm:p-4 mb-2 sm:mb-3 relative">
          
          <h2 className="text-sm sm:text-base font-bold text-gray-800 mb-2 sm:mb-3 text-center mt-1">
            Operational Management Layers
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div className="bg-white rounded-lg px-2.5 sm:px-3 py-1.5 sm:py-2 flex items-center gap-2 shadow-sm">
              <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-violet-600 flex-shrink-0" strokeWidth={2} />
              <span className="text-[11px] sm:text-xs text-gray-700 font-semibold">IP Reputation Management</span>
            </div>
            
            <div className="bg-white rounded-lg px-2.5 sm:px-3 py-1.5 sm:py-2 flex items-center gap-2 shadow-sm">
              <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-violet-600 flex-shrink-0" strokeWidth={2} />
              <span className="text-[11px] sm:text-xs text-gray-700 font-semibold">Volume Shaping & Warm-Up</span>
            </div>
            
            <div className="bg-white rounded-lg px-2.5 sm:px-3 py-1.5 sm:py-2 flex items-center gap-2 shadow-sm">
              <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-violet-600 flex-shrink-0" strokeWidth={2} />
              <span className="text-[11px] sm:text-xs text-gray-700 font-semibold">Abuse Detection & Isolation</span>
            </div>
            
            <div className="bg-white rounded-lg px-2.5 sm:px-3 py-1.5 sm:py-2 flex items-center gap-2 shadow-sm">
              <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-violet-600 flex-shrink-0" strokeWidth={2} />
              <span className="text-[11px] sm:text-xs text-gray-700 font-semibold">ISP Routing Logic</span>
            </div>
            
            <div className="bg-white rounded-lg px-2.5 sm:px-3 py-1.5 sm:py-2 flex items-center gap-2 shadow-sm">
              <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-violet-600 flex-shrink-0" strokeWidth={2} />
              <span className="text-[11px] sm:text-xs text-gray-700 font-semibold">Compliance Enforcement</span>
            </div>
            
            <div className="bg-white rounded-lg px-2.5 sm:px-3 py-1.5 sm:py-2 flex items-center gap-2 shadow-sm">
              <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-violet-600 flex-shrink-0" strokeWidth={2} />
              <span className="text-[11px] sm:text-xs text-gray-700 font-semibold">Monitoring & Incident Response</span>
            </div>
          </div>
        </div>

        {/* Architecture Arrow 3 - Branching */}
        <div className="flex justify-center items-center mb-2 sm:mb-3 relative">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex flex-col items-center">
              <div className="w-0.5 h-3 sm:h-4 bg-black"></div>
              <ArrowDownLeft className="w-4 h-4 sm:w-6 sm:h-6 text-black -mt-1 rotate-12" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col items-center">
              <div className="w-0.5 h-3 sm:h-4 bg-black"></div>
              <ArrowDown className="w-5 h-5 sm:w-6 sm:h-6 text-black -mt-1" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col items-center">
              <div className="w-0.5 h-3 sm:h-4 bg-black"></div>
              <ArrowDownRight className="w-4 h-4 sm:w-6 sm:h-6 text-black -mt-1 -rotate-12" strokeWidth={2.5} />
            </div>
          </div>
        </div>

        {/* Section 5: Business Impact of Failures */}
        <div className="border-2 border-black bg-red-50 rounded-xl sm:rounded-2xl p-3 sm:p-4 mb-2 sm:mb-3 relative">
          
          <h2 className="text-sm sm:text-base font-bold text-gray-800 mb-2 sm:mb-3 text-center mt-1">
            Business Impact of Failures:
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {/* OTP Failure */}
            <div className="bg-white rounded-lg sm:rounded-xl p-2.5 sm:p-3 flex items-start gap-2 shadow-md">
              <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-600" strokeWidth={2} />
              </div>
              <div>
                <h3 className="font-bold text-red-900 text-[11px] sm:text-xs mb-0.5">OTP Failure</h3>
                <p className="text-[9px] sm:text-[10px] text-red-700 font-semibold">Login / Auth Codes</p>
              </div>
            </div>

            {/* Spam / Blocklisting */}
            <div className="bg-white rounded-lg sm:rounded-xl p-2.5 sm:p-3 flex items-start gap-2 shadow-md">
              <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 bg-red-100 rounded-lg flex items-center justify-center">
                <Ban className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-600" strokeWidth={2} />
              </div>
              <div>
                <h3 className="font-bold text-red-900 text-[11px] sm:text-xs mb-0.5">Spam / Blocklisting</h3>
                <p className="text-[9px] sm:text-[10px] text-red-700 font-semibold">Deliverability Falls</p>
              </div>
            </div>

            {/* Transaction Failure */}
            <div className="bg-white rounded-lg sm:rounded-xl p-2.5 sm:p-3 flex items-start gap-2 shadow-md">
              <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 bg-pink-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-pink-600" strokeWidth={2} />
              </div>
              <div>
                <h3 className="font-bold text-pink-900 text-[11px] sm:text-xs mb-0.5">Transaction Failure</h3>
                <p className="text-[9px] sm:text-[10px] text-pink-700 font-semibold">Checkout / Banking</p>
              </div>
            </div>

            {/* Regulatory Breaches */}
            <div className="bg-white rounded-lg sm:rounded-xl p-2.5 sm:p-3 flex items-start gap-2 shadow-md">
              <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-600" strokeWidth={2} />
              </div>
              <div>
                <h3 className="font-bold text-orange-900 text-[11px] sm:text-xs mb-0.5">Regulatory Breaches</h3>
                <p className="text-[9px] sm:text-[10px] text-orange-700 font-semibold">Logging / Retention</p>
              </div>
            </div>
          </div>
        </div>

        {/* Architecture Arrow 4 */}
        <div className="flex justify-center items-center mb-2 sm:mb-3 relative">
          <div className="flex flex-col items-center">
            <div className="w-0.5 h-3 sm:h-4 bg-black"></div>
            <ArrowDown className="w-5 h-5 sm:w-6 sm:h-6 text-black -mt-1" strokeWidth={2.5} />
          </div>
        </div>

        {/* Section 6: Why Specialized Providers Exist */}
        <div className="bg-teal-100 border-2 border-black rounded-xl sm:rounded-2xl p-3 sm:p-4 relative">
          
          <h2 className="text-sm sm:text-base font-bold text-gray-800 mb-2 sm:mb-3 text-center mt-1">
            Why Specialized Providers Exist (e.g., NetGains)
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {/* Checklist items */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 bg-white rounded-lg px-2 sm:px-2.5 py-1.5">
                <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 bg-teal-500 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" strokeWidth={2.5} />
                </div>
                <span className="text-[11px] sm:text-xs text-gray-700 font-semibold">Specialized Infrastructure</span>
              </div>
              
              <div className="flex items-center gap-2 bg-white rounded-lg px-2 sm:px-2.5 py-1.5">
                <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 bg-teal-500 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" strokeWidth={2.5} />
                </div>
                <span className="text-[11px] sm:text-xs text-gray-700 font-semibold">24×7 Ops Management</span>
              </div>
              
              <div className="flex items-center gap-2 bg-white rounded-lg px-2 sm:px-2.5 py-1.5">
                <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 bg-teal-500 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" strokeWidth={2.5} />
                </div>
                <span className="text-[11px] sm:text-xs text-gray-700 font-semibold">Compliance-First</span>
              </div>
              
              <div className="flex items-center gap-2 bg-white rounded-lg px-2 sm:px-2.5 py-1.5">
                <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 bg-teal-500 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" strokeWidth={2.5} />
                </div>
                <span className="text-[11px] sm:text-xs text-gray-700 font-semibold">Reputation Protection</span>
              </div>
              
              <div className="flex items-center gap-2 bg-white rounded-lg px-2 sm:px-2.5 py-1.5">
                <div className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 bg-teal-500 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" strokeWidth={2.5} />
                </div>
                <span className="text-[11px] sm:text-xs text-gray-700 font-semibold">Always-On Reliability</span>
              </div>
            </div>

            {/* Quote */}
            <div className="bg-white rounded-xl p-3 sm:p-4 shadow-md border-l-4 border-teal-500 flex items-center">
              <div className="flex items-start gap-2">
                <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 bg-teal-100 rounded-full flex items-center justify-center">
                  <Target className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-teal-600" strokeWidth={1.5} />
                </div>
                <p className="text-[11px] sm:text-xs text-gray-700 italic leading-relaxed font-semibold">
                  "Email delivery is not a feature — it is a full-time operational responsibility."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmailInfrastructureNotJustServerInfographic;