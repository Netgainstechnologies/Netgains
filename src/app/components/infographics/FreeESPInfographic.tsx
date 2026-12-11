import { XCircle, CheckCircle } from 'lucide-react';

export function FreeESPInfographic() {
  return (
    <div className="size-full bg-gray-50 overflow-hidden">
      <div className="min-h-full flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-[1100px]">
          {/* Top Row - Three Blocks with Arrows - Desktop: horizontal, Mobile: vertical */}
          
          {/* Desktop Layout */}
          <div className="hidden lg:grid lg:grid-cols-[1fr_60px_1fr_60px_1fr] items-center mb-12">
            {/* Block 1 - Pink */}
            <div className="bg-pink-100 rounded-3xl p-5 h-[380px] flex flex-col overflow-hidden">
              <h3 className="text-base font-bold text-gray-900 mb-3 text-center leading-tight px-2">
                Campaign Sent From<br />
                Free ESP (Gmail,<br />
                Yahoo, Hotmail)
              </h3>
              <div className="flex justify-center mb-3 flex-1 items-center">
                <div className="relative w-[110px] h-[85px] flex items-center justify-center">
                  <svg width="100" height="80" viewBox="0 0 110 85" fill="none" className="max-w-full h-auto">
                    {/* Laptop */}
                    <rect x="10" y="48" width="90" height="3" rx="1.5" fill="#ec4899" />
                    <rect x="2" y="51" width="106" height="7" rx="2" fill="#ec4899" />
                    <rect x="18" y="10" width="74" height="46" rx="4" fill="#ec4899" />
                    <rect x="22" y="14" width="66" height="38" rx="2" fill="white" />
                    {/* Envelope */}
                    <rect x="33" y="23" width="44" height="26" rx="2" fill="#ec4899" />
                    <path d="M33 24 L55 40 L77 24" stroke="white" strokeWidth="2.5" fill="none" />
                  </svg>
                  {/* Alert badge */}
                  <div className="absolute -top-1 -right-1 bg-red-500 rounded-full w-8 h-8 flex items-center justify-center border-2 border-white shadow-md">
                    <span className="text-white font-bold text-base">!</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-700 text-center px-3">
                Example: example@gmail.com
              </p>
            </div>

            {/* Arrow 1 to 2 */}
            <div className="flex items-center justify-center">
              <svg width="60" height="24" viewBox="0 0 60 24" fill="none">
                <path d="M0 12 L52 12 M47 7 L52 12 L47 17" stroke="#9ca3af" strokeWidth="3" fill="none" />
              </svg>
            </div>

            {/* Block 2 - Purple */}
            <div className="bg-purple-200 rounded-3xl p-5 h-[380px] flex flex-col overflow-hidden">
              <h3 className="text-base font-bold text-gray-900 mb-3 text-center leading-tight px-2">
                Authentication<br />
                Checks Fail
              </h3>
              <div className="flex justify-center items-center mb-3 flex-1">
                <div className="relative w-[90px] h-[85px] flex items-center justify-center">
                  <svg width="80" height="80" viewBox="0 0 90 85" fill="none" className="max-w-full h-auto">
                    {/* Shield */}
                    <path d="M45 8 L68 20 L68 42 C68 60 45 74 45 74 C45 74 22 60 22 42 L22 20 Z" fill="#c4b5fd" stroke="#8b5cf6" strokeWidth="2.5" />
                    <circle cx="45" cy="38" r="8" fill="#8b5cf6" />
                    <rect x="41.5" y="43" width="7" height="9" rx="1" fill="#8b5cf6" />
                  </svg>
                  {/* SPF badge */}
                  <div className="absolute top-0 -right-2 bg-purple-300 rounded-lg px-2 py-0.5 text-[10px] font-bold text-purple-800 border-2 border-purple-400">
                    SPF
                  </div>
                </div>
              </div>
              <div className="space-y-1.5 px-3">
                <div className="flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-xs text-gray-900 leading-tight">Domain Not Owned</span>
                </div>
                <div className="flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-xs text-gray-900 leading-tight">SPF & DKIM Mismatch</span>
                </div>
                <div className="flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-xs text-gray-900 leading-tight">DMARC Fail</span>
                </div>
              </div>
            </div>

            {/* Arrow 2 to 3 */}
            <div className="flex items-center justify-center">
              <svg width="60" height="24" viewBox="0 0 60 24" fill="none">
                <path d="M0 12 L52 12 M47 7 L52 12 L47 17" stroke="#9ca3af" strokeWidth="3" fill="none" />
              </svg>
            </div>

            {/* Block 3 - Teal/Cyan */}
            <div className="bg-cyan-100 rounded-3xl p-5 h-[380px] flex flex-col overflow-hidden">
              <h3 className="text-base font-bold text-gray-900 mb-3 text-center leading-tight px-2">
                Emails Go to<br />
                Spam / Rejected
              </h3>
              <div className="flex justify-center mb-3 flex-1 items-center">
                <div className="relative w-[100px] h-[75px] flex items-center justify-center">
                  <svg width="90" height="70" viewBox="0 0 100 75" fill="none" className="max-w-full h-auto">
                    {/* Envelope */}
                    <rect x="10" y="20" width="65" height="45" rx="4" fill="#f472b6" />
                    <path d="M10 22 L42.5 47 L75 22" stroke="white" strokeWidth="3" fill="none" />
                    <rect x="14" y="24" width="57" height="37" rx="2" fill="#ec4899" />
                    <text x="33" y="52" fill="white" fontSize="22" fontWeight="bold">!</text>
                    {/* No entry circle */}
                    <circle cx="78" cy="55" r="20" fill="#ec4899" stroke="white" strokeWidth="3.5" />
                    <rect x="62" y="53" width="32" height="4.5" fill="white" transform="rotate(-45 78 55)" />
                  </svg>
                </div>
              </div>
              <div className="space-y-1.5 px-3">
                <div className="flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-xs text-gray-900 leading-tight">Marked as Spam</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-4 h-4 bg-red-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                  </div>
                  <span className="text-xs text-gray-900 leading-tight">Domain Reputation Risk</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-4 h-4 bg-red-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                  </div>
                  <span className="text-xs text-gray-900 leading-tight">Inbox Delivery Problems</span>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile/Tablet Layout */}
          <div className="lg:hidden space-y-6 mb-8">
            {/* Block 1 - Pink */}
            <div className="bg-pink-100 rounded-2xl p-6 flex flex-col">
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4 text-center leading-tight">
                Campaign Sent From<br />
                Free ESP (Gmail, Yahoo, Hotmail)
              </h3>
              <div className="flex justify-center mb-4">
                <div className="relative">
                  <svg width="90" height="70" viewBox="0 0 110 85" fill="none" className="w-20 h-auto sm:w-24">
                    {/* Laptop */}
                    <rect x="10" y="48" width="90" height="3" rx="1.5" fill="#ec4899" />
                    <rect x="2" y="51" width="106" height="7" rx="2" fill="#ec4899" />
                    <rect x="18" y="10" width="74" height="46" rx="4" fill="#ec4899" />
                    <rect x="22" y="14" width="66" height="38" rx="2" fill="white" />
                    {/* Envelope */}
                    <rect x="33" y="23" width="44" height="26" rx="2" fill="#ec4899" />
                    <path d="M33 24 L55 40 L77 24" stroke="white" strokeWidth="2.5" fill="none" />
                  </svg>
                  {/* Alert badge */}
                  <div className="absolute -top-1 -right-1 bg-red-500 rounded-full w-8 h-8 flex items-center justify-center border-3 border-white shadow-lg">
                    <span className="text-white font-bold text-lg">!</span>
                  </div>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-gray-700 text-center">
                Example: example@gmail.com
              </p>
            </div>

            {/* Vertical Arrow */}
            <div className="flex justify-center">
              <svg width="24" height="40" viewBox="0 0 24 40" fill="none">
                <path d="M12 0 L12 35 M7 30 L12 35 L17 30" stroke="#9ca3af" strokeWidth="3" fill="none" />
              </svg>
            </div>

            {/* Block 2 - Purple */}
            <div className="bg-purple-200 rounded-2xl p-6 flex flex-col">
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4 text-center">
                Authentication<br />
                Checks Fail
              </h3>
              <div className="flex justify-center items-center mb-4">
                <div className="relative">
                  <svg width="75" height="70" viewBox="0 0 90 85" fill="none" className="w-20 h-auto sm:w-24">
                    {/* Shield */}
                    <path d="M45 8 L68 20 L68 42 C68 60 45 74 45 74 C45 74 22 60 22 42 L22 20 Z" fill="#c4b5fd" stroke="#8b5cf6" strokeWidth="2.5" />
                    <circle cx="45" cy="38" r="8" fill="#8b5cf6" />
                    <rect x="41.5" y="43" width="7" height="9" rx="1" fill="#8b5cf6" />
                  </svg>
                  {/* SPF badge */}
                  <div className="absolute top-1 -right-3 bg-purple-300 rounded-lg px-2 py-0.5 text-xs font-bold text-purple-800 border-2 border-purple-400">
                    SPF
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <XCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 flex-shrink-0" />
                  <span className="text-xs sm:text-sm text-gray-900">Domain Not Owned</span>
                </div>
                <div className="flex items-center gap-2">
                  <XCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 flex-shrink-0" />
                  <span className="text-xs sm:text-sm text-gray-900">SPF & DKIM Mismatch</span>
                </div>
                <div className="flex items-center gap-2">
                  <XCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 flex-shrink-0" />
                  <span className="text-xs sm:text-sm text-gray-900">DMARC Fail</span>
                </div>
              </div>
            </div>

            {/* Vertical Arrow */}
            <div className="flex justify-center">
              <svg width="24" height="40" viewBox="0 0 24 40" fill="none">
                <path d="M12 0 L12 35 M7 30 L12 35 L17 30" stroke="#9ca3af" strokeWidth="3" fill="none" />
              </svg>
            </div>

            {/* Block 3 - Teal/Cyan */}
            <div className="bg-cyan-100 rounded-2xl p-6 flex flex-col">
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4 text-center">
                Emails Go to<br />
                Spam / Rejected
              </h3>
              <div className="flex justify-center mb-4">
                <div className="relative">
                  <svg width="85" height="60" viewBox="0 0 100 75" fill="none" className="w-20 h-auto sm:w-24">
                    {/* Envelope */}
                    <rect x="10" y="20" width="65" height="45" rx="4" fill="#f472b6" />
                    <path d="M10 22 L42.5 47 L75 22" stroke="white" strokeWidth="3" fill="none" />
                    <rect x="14" y="24" width="57" height="37" rx="2" fill="#ec4899" />
                    <text x="33" y="52" fill="white" fontSize="22" fontWeight="bold">!</text>
                    {/* No entry circle */}
                    <circle cx="78" cy="55" r="20" fill="#ec4899" stroke="white" strokeWidth="3.5" />
                    <rect x="62" y="53" width="32" height="4.5" fill="white" transform="rotate(-45 78 55)" />
                  </svg>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <XCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 flex-shrink-0" />
                  <span className="text-xs sm:text-sm text-gray-900">Marked as Spam</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 bg-red-400 rounded-full flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-white"></div>
                  </div>
                  <span className="text-xs sm:text-sm text-gray-900">Domain Reputation Risk</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 bg-red-400 rounded-full flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-white"></div>
                  </div>
                  <span className="text-xs sm:text-sm text-gray-900">Inbox Delivery Problems</span>
                </div>
              </div>
            </div>

            {/* Vertical Arrow to Bottom */}
            <div className="flex justify-center">
              <svg width="24" height="40" viewBox="0 0 24 40" fill="none">
                <path d="M12 0 L12 35 M7 30 L12 35 L17 30" stroke="#9ca3af" strokeWidth="3" fill="none" />
              </svg>
            </div>
          </div>

          {/* Converging Arrows from all three blocks to bottom block - Desktop Only */}
          <div className="relative h-20 hidden lg:block">
            {/* Arrow from Block 1 - angled down-right */}
            <svg className="absolute left-[16.5%] top-0" width="200" height="80" viewBox="0 0 200 80">
              <path d="M20 0 L140 70" stroke="#9ca3af" strokeWidth="3" fill="none" />
            </svg>
            
            {/* Arrow from Block 2 - straight down */}
            <svg className="absolute left-1/2 top-0 transform -translate-x-1/2" width="24" height="80" viewBox="0 0 24 80">
              <path d="M12 0 L12 75 M7 70 L12 75 L17 70" stroke="#9ca3af" strokeWidth="3" fill="none" />
            </svg>
            
            {/* Arrow from Block 3 - angled down-left */}
            <svg className="absolute right-[16.5%] top-0" width="200" height="80" viewBox="0 0 200 80">
              <path d="M180 0 L60 70" stroke="#9ca3af" strokeWidth="3" fill="none" />
            </svg>
          </div>

          {/* Bottom Block - Green - Centered under Block 2 on Desktop, Full Width on Mobile */}
          <div className="lg:grid lg:grid-cols-[1fr_60px_1fr_60px_1fr]">
            <div className="hidden lg:block"></div>
            <div className="hidden lg:block"></div>
            <div className="bg-green-50 rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col border-2 border-green-100">
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4 sm:mb-5">
                Use a Business Domain for Proper Delivery
              </h3>
              
              <div className="flex flex-col sm:flex-row items-start justify-between mb-4 sm:mb-6 gap-3 sm:gap-0">
                <div className="flex items-center gap-2 sm:gap-3">
                  <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 flex-shrink-0" />
                  <span className="text-sm sm:text-base font-semibold text-gray-900">you@yourcompany.com</span>
                </div>
                <div className="ml-0 sm:ml-4 self-center sm:self-start">
                  <svg width="60" height="55" viewBox="0 0 70 65" fill="none" className="w-14 h-auto sm:w-16">
                    {/* Building */}
                    <rect x="10" y="5" width="50" height="50" rx="3" fill="#86efac" stroke="#4ade80" strokeWidth="2.5" />
                    {/* Windows - 3x3 grid */}
                    <rect x="16" y="12" width="10" height="10" rx="2" fill="#4ade80" />
                    <rect x="30" y="12" width="10" height="10" rx="2" fill="#4ade80" />
                    <rect x="44" y="12" width="10" height="10" rx="2" fill="#4ade80" />
                    
                    <rect x="16" y="26" width="10" height="10" rx="2" fill="#4ade80" />
                    <rect x="30" y="26" width="10" height="10" rx="2" fill="#4ade80" />
                    <rect x="44" y="26" width="10" height="10" rx="2" fill="#4ade80" />
                    
                    <rect x="16" y="40" width="10" height="10" rx="2" fill="#4ade80" />
                    <rect x="30" y="40" width="10" height="10" rx="2" fill="#4ade80" />
                    <rect x="44" y="40" width="10" height="10" rx="2" fill="#4ade80" />
                    
                    {/* Door */}
                    <rect x="27" y="45" width="16" height="10" rx="2" fill="#22c55e" />
                    
                    {/* Decorative circles */}
                    <circle cx="5" cy="30" r="5" fill="#86efac" opacity="0.5" />
                    <circle cx="65" cy="30" r="5" fill="#86efac" opacity="0.5" />
                  </svg>
                </div>
              </div>

              <div className="space-y-2 sm:space-y-2.5">
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 flex-shrink-0" />
                  <span className="text-xs sm:text-sm text-gray-900">Authenticated Domain</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 flex-shrink-0" />
                  <span className="text-xs sm:text-sm text-gray-900">Valid SPF</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 flex-shrink-0" />
                  <span className="text-xs sm:text-sm text-gray-900">Valid DKIM</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 flex-shrink-0" />
                  <span className="text-xs sm:text-sm text-gray-900">Valid DMARC</span>
                </div>
              </div>
            </div>
            <div className="hidden lg:block"></div>
            <div className="hidden lg:block"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FreeESPInfographic;