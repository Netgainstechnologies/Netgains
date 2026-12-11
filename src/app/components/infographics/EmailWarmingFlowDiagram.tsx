import { Calendar, Clock, Mail, X, FileCheck, Flame } from 'lucide-react';

/**
 * EmailWarmingFlowDiagram Component
 * 
 * A complete, self-contained flow diagram showing how to warm a cold email list.
 * This component is 720px wide and displays a vertical tree flow with two paths.
 * 
 * Usage:
 * import { EmailWarmingFlowDiagram } from './EmailWarmingFlowDiagram';
 * 
 * <EmailWarmingFlowDiagram />
 * 
 * Requirements:
 * - lucide-react package for icons
 * - Tailwind CSS for styling
 */

export function EmailWarmingFlowDiagram() {
  return (
    <div className="w-full bg-gradient-to-br from-white to-gray-50 rounded-lg p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-[95%] sm:max-w-[600px] lg:max-w-[720px] bg-white rounded-xl lg:rounded-2xl shadow-sm p-6 sm:p-8 lg:p-12 mx-auto">
              {/* Top Node - Cold Email List */}
        <div className="flex justify-center mb-4">
          <div className="bg-pink-100 rounded-xl lg:rounded-2xl p-4 sm:p-5 lg:p-6 w-full max-w-xs sm:w-64 text-center">
            <h3 className="font-semibold text-gray-800 mb-3 text-sm sm:text-base">Cold Email List</h3>
            <div className="flex justify-center mb-3">
              <div className="relative">
                <Calendar className="w-10 h-10 sm:w-12 sm:h-12 text-pink-500" />
                <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-pink-500 absolute -left-2 -bottom-1" />
              </div>
            </div>
            <p className="text-xs sm:text-sm text-gray-600">Subscribers forgot you</p>
          </div>
        </div>

        {/* Arrow down and split - Hidden on mobile, shown on desktop */}
        <div className="hidden lg:block relative h-20 mb-4">
          {/* Vertical line from top node */}
          <div className="absolute left-1/2 top-0 w-0.5 h-10 bg-gray-400 -translate-x-1/2"></div>
          
          {/* Horizontal line for split */}
          <div className="absolute left-[20%] right-[20%] top-10 h-0.5 bg-gray-400"></div>
          
          {/* Left arrow down */}
          <div className="absolute left-[20%] top-10 w-0.5 h-10 bg-gray-400 -translate-x-1/2"></div>
          <div className="absolute left-[20%] top-[76px] -translate-x-1/2">
            <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
              <path d="M6 8L0.803848 0.5L11.1962 0.5L6 8Z" fill="#9CA3AF"/>
            </svg>
          </div>
          
          {/* Right arrow down */}
          <div className="absolute right-[20%] top-10 w-0.5 h-10 bg-gray-400 translate-x-1/2"></div>
          <div className="absolute right-[20%] top-[76px] translate-x-1/2">
            <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
              <path d="M6 8L0.803848 0.5L11.1962 0.5L6 8Z" fill="#9CA3AF"/>
            </svg>
          </div>
        </div>

        {/* Simple arrow for mobile */}
        <div className="lg:hidden flex justify-center mb-4">
          <div className="flex flex-col items-center">
            <div className="w-0.5 h-8 bg-gray-400"></div>
            <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
              <path d="M6 8L0.803848 0.5L11.1962 0.5L6 8Z" fill="#9CA3AF"/>
            </svg>
          </div>
        </div>

        {/* Two paths - A and B */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-4">
          {/* Path A - Send Sales Emails Immediately */}
          <div>
            <div className="bg-pink-100 rounded-xl lg:rounded-2xl p-4 sm:p-5 lg:p-6 min-h-[240px] sm:min-h-[280px]">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-pink-400 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  A
                </div>
                <h3 className="font-semibold text-gray-800 text-xs sm:text-sm">Send Sales Emails Immediately</h3>
              </div>
              
              <div className="flex justify-center mb-4 gap-2 sm:gap-3">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-pink-400 rounded-full flex items-center justify-center flex-shrink-0">
                  <X className="w-7 h-7 sm:w-8 sm:h-8 text-white" strokeWidth={3} />
                </div>
                <div className="flex items-center flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-gray-600 sm:w-6 sm:h-6" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </div>
                <div className="relative flex-shrink-0">
                  <Mail className="w-10 h-10 sm:w-12 sm:h-12 text-indigo-400" strokeWidth={2} />
                  <div className="absolute -right-1 -bottom-1 w-5 h-5 sm:w-6 sm:h-6 bg-pink-500 rounded-full flex items-center justify-center">
                    <X className="w-3 h-3 sm:w-4 sm:h-4 text-white" strokeWidth={3} />
                  </div>
                </div>
              </div>

              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-xs sm:text-sm text-gray-700">
                  <span className="text-pink-400 mt-1 flex-shrink-0">•</span>
                  <span>Subscribers confused</span>
                </li>
                <li className="flex items-start gap-2 text-xs sm:text-sm text-gray-700">
                  <span className="text-pink-400 mt-1 flex-shrink-0">•</span>
                  <span>Unsubscribes spike</span>
                </li>
                <li className="flex items-start gap-2 text-xs sm:text-sm text-gray-700">
                  <span className="text-pink-400 mt-1 flex-shrink-0">•</span>
                  <span>Campaign fails</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Path B - Start Warm-Up Process */}
          <div>
            <div className="bg-green-100 rounded-xl lg:rounded-2xl p-4 sm:p-5 lg:p-6 min-h-[240px] sm:min-h-[280px]">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  B
                </div>
                <h3 className="font-semibold text-gray-800 text-xs sm:text-sm">Start Warm-Up Process</h3>
              </div>

              <h4 className="text-xs font-semibold text-gray-700 mb-3">• 5-Step Warming Sequence</h4>

              <ul className="space-y-1.5">
                <li className="flex items-start gap-2 text-xs text-gray-700">
                  <span className="text-green-600 font-medium flex-shrink-0">•</span>
                  <span>1. Reintroduce Yourself</span>
                </li>
                <li className="flex items-start gap-2 text-xs text-gray-700">
                  <span className="text-green-600 font-medium flex-shrink-0">•</span>
                  <span>2. Provide Value (No selling)</span>
                </li>
                <li className="flex items-start gap-2 text-xs text-gray-700">
                  <span className="text-green-600 font-medium flex-shrink-0">•</span>
                  <span>3. Show Excitement</span>
                </li>
                <li className="flex items-start gap-2 text-xs text-gray-700">
                  <span className="text-green-600 font-medium flex-shrink-0">•</span>
                  <span>4. Continue Value 1–2 Weeks</span>
                </li>
                <li className="flex items-start gap-2 text-xs text-gray-700">
                  <span className="text-green-600 font-medium flex-shrink-0">•</span>
                  <span>5. Resume Normal Communication</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Simple arrow for mobile */}
        <div className="lg:hidden flex justify-center mb-4">
          <div className="flex flex-col items-center">
            <div className="w-0.5 h-8 bg-gray-400"></div>
            <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
              <path d="M6 8L0.803848 0.5L11.1962 0.5L6 8Z" fill="#9CA3AF"/>
            </svg>
          </div>
        </div>

        {/* Convergence with diamond markers - Hidden on mobile, shown on desktop */}
        <div className="hidden lg:block relative h-20 mb-4">
          {/* Left vertical line up */}
          <div className="absolute left-[20%] top-0 w-0.5 h-8 bg-gray-400 -translate-x-1/2"></div>
          
          {/* Right vertical line up */}
          <div className="absolute right-[20%] top-0 w-0.5 h-8 bg-gray-400 translate-x-1/2"></div>
          
          {/* Horizontal line for convergence */}
          <div className="absolute left-[20%] right-[20%] top-8 h-0.5 bg-gray-400"></div>
          
          {/* Diamond A */}
          <div className="absolute left-[20%] top-8 -translate-x-1/2 -translate-y-1/2">
            <div className="w-10 h-10 bg-pink-400 transform rotate-45 flex items-center justify-center">
              <span className="text-white font-bold transform -rotate-45 text-sm">A</span>
            </div>
          </div>
          
          {/* Diamond B */}
          <div className="absolute right-[20%] top-8 translate-x-1/2 -translate-y-1/2">
            <div className="w-10 h-10 bg-green-500 transform rotate-45 flex items-center justify-center">
              <span className="text-white font-bold transform -rotate-45 text-sm">B</span>
            </div>
          </div>
          
          {/* Center vertical line down */}
          <div className="absolute left-1/2 top-8 w-0.5 h-10 bg-gray-400 -translate-x-1/2"></div>
          <div className="absolute left-1/2 top-[70px] -translate-x-1/2">
            <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
              <path d="M6 8L0.803848 0.5L11.1962 0.5L6 8Z" fill="#9CA3AF"/>
            </svg>
          </div>
        </div>

        {/* Result Node - Engaged Email List */}
        <div className="flex justify-center">
          <div className="bg-green-50 rounded-xl lg:rounded-2xl p-4 sm:p-5 lg:p-6 w-full max-w-sm sm:w-80">
            <div className="flex items-center gap-2 sm:gap-3 mb-4">
              <div className="flex-shrink-0">
                <FileCheck className="w-9 h-9 sm:w-11 sm:h-11 text-green-500" strokeWidth={1.5} />
              </div>
              <div className="flex-shrink-0">
                <Flame className="w-8 h-8 sm:w-9 sm:h-9 text-orange-500" strokeWidth={2} />
              </div>
              <h3 className="font-semibold text-gray-800 flex-1 text-sm sm:text-base">Engaged<br/>Email List</h3>
              <div className="flex-shrink-0">
                <svg width="28" height="28" viewBox="0 0 32 32" fill="none" className="sm:w-8 sm:h-8">
                  <path d="M16 28C22.6274 28 28 22.6274 28 16C28 9.37258 22.6274 4 16 4C9.37258 4 4 9.37258 4 16C4 22.6274 9.37258 28 16 28Z" fill="#10B981" stroke="#10B981" strokeWidth="2"/>
                  <path d="M10 16L14 20L22 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>

            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-xs sm:text-sm text-gray-700">
                <span className="text-green-500 mt-1 flex-shrink-0">•</span>
                <span>Higher engagement</span>
              </li>
              <li className="flex items-start gap-2 text-xs sm:text-sm text-gray-700">
                <span className="text-green-500 mt-1 flex-shrink-0">•</span>
                <span>Lower unsubscribes</span>
              </li>
              <li className="flex items-start gap-2 text-xs sm:text-sm text-gray-700">
                <span className="text-green-500 mt-1 flex-shrink-0">•</span>
                <span>Ready for marketing</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmailWarmingFlowDiagram;