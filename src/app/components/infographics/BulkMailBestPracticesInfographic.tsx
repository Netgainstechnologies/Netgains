export function BulkMailBestPracticesInfographic() {
  return (
    <div className="w-full overflow-x-auto">
      <div className="min-w-[320px] max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cards Container */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 lg:gap-3 mb-6">
          {/* Card 1 - Pink */}
          <div className="w-full max-w-sm lg:max-w-none lg:flex-1 flex flex-col items-center">
            <div className="bg-pink-200 border-2 border-black rounded-2xl p-4 sm:p-5 w-full lg:h-[360px] flex flex-col">
              <h2 className="font-bold text-gray-800 text-base mb-3 text-center">
                Prepare &<br />Authenticate
              </h2>
              <div className="flex justify-center mb-3">
                <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 64 64" className="w-full h-full">
                    <rect x="12" y="16" width="32" height="36" rx="2" fill="none" stroke="#000" strokeWidth="2.5"/>
                    <line x1="18" y1="24" x2="26" y2="24" stroke="#000" strokeWidth="2.5" strokeLinecap="round"/>
                    <circle cx="32" cy="24" r="2" fill="#000"/>
                    <line x1="18" y1="32" x2="26" y2="32" stroke="#000" strokeWidth="2.5" strokeLinecap="round"/>
                    <circle cx="32" cy="32" r="2" fill="#000"/>
                    <line x1="18" y1="40" x2="26" y2="40" stroke="#000" strokeWidth="2.5" strokeLinecap="round"/>
                    <circle cx="32" cy="40" r="2" fill="#000"/>
                    <path d="M44 20 L44 44 C44 46 46 48 48 48 C50 48 52 46 52 44 L52 28 L48 24 Z" fill="none" stroke="#000" strokeWidth="2.5" strokeLinejoin="round"/>
                    <path d="M44 30 L48 26 L52 30" fill="none" stroke="#000" strokeWidth="2.5" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
              <ul className="space-y-1.5 text-sm text-gray-800">
                <li className="flex items-start">
                  <span className="text-gray-800 mr-2 flex-shrink-0">•</span>
                  <span>Opt-in lists</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gray-800 mr-2 flex-shrink-0">•</span>
                  <span>DKIM/Auth</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gray-800 mr-2 flex-shrink-0">•</span>
                  <span>Segregated IPs/Domains</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gray-800 mr-2 flex-shrink-0">•</span>
                  <span>Reverse DNS</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gray-800 mr-2 flex-shrink-0">•</span>
                  <span>Secure servers</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Arrow 1 - Vertical on mobile, horizontal on desktop */}
          <div className="flex items-center justify-center">
            {/* Mobile/Tablet: Down arrow */}
            <div className="lg:hidden">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
                <path d="M12 5v14m-6-6l6 6 6-6" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            {/* Desktop: Right arrow */}
            <div className="hidden lg:flex lg:self-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
                <path d="M5 12h14m-6-6l6 6-6 6" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

          {/* Card 2 - Purple */}
          <div className="w-full max-w-sm lg:max-w-none lg:flex-1 flex flex-col items-center">
            <div className="bg-purple-300 border-2 border-black rounded-2xl p-4 sm:p-5 w-full lg:h-[360px] flex flex-col">
              <h2 className="font-bold text-gray-800 text-base mb-3 text-center">
                Send Bulk Mail<br />with Compliance
              </h2>
              <div className="flex justify-center mb-3">
                <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 64 64" className="w-full h-full">
                    <rect x="12" y="20" width="32" height="24" rx="2" fill="none" stroke="#000" strokeWidth="2.5"/>
                    <path d="M12 22 L28 34 L44 22" fill="none" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="48" cy="36" r="8" fill="none" stroke="#000" strokeWidth="2.5"/>
                    <path d="M44 36 L46 38 L52 32" fill="none" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
              <ul className="space-y-1.5 text-sm text-gray-800">
                <li className="flex items-start">
                  <span className="text-gray-800 mr-2 flex-shrink-0">•</span>
                  <span>Respect frequency</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gray-800 mr-2 flex-shrink-0">•</span>
                  <span>CAN-SPAM</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gray-800 mr-2 flex-shrink-0">•</span>
                  <span>Clean content</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gray-800 mr-2 flex-shrink-0">•</span>
                  <span>Honor unsubscribes</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Arrow 2 - Vertical on mobile, horizontal on desktop */}
          <div className="flex items-center justify-center">
            {/* Mobile/Tablet: Down arrow */}
            <div className="lg:hidden">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
                <path d="M12 5v14m-6-6l6 6 6-6" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            {/* Desktop: Right arrow */}
            <div className="hidden lg:flex lg:self-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
                <path d="M5 12h14m-6-6l6 6-6 6" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

          {/* Card 3 - Light Teal */}
          <div className="w-full max-w-sm lg:max-w-none lg:flex-1 flex flex-col items-center">
            <div className="bg-cyan-200 border-2 border-black rounded-2xl p-4 sm:p-5 w-full lg:h-[360px] flex flex-col">
              <h2 className="font-bold text-gray-800 text-base mb-3 text-center">
                ISP Processing<br />(Yahoo/Gmail)
              </h2>
              <div className="flex justify-center mb-3">
                <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 64 64" className="w-full h-full">
                    <rect x="16" y="16" width="20" height="14" rx="1" fill="none" stroke="#000" strokeWidth="2.5"/>
                    <line x1="20" y1="20" x2="28" y2="20" stroke="#000" strokeWidth="1.5"/>
                    <line x1="20" y1="24" x2="28" y2="24" stroke="#000" strokeWidth="1.5"/>
                    <line x1="20" y1="27" x2="24" y2="27" stroke="#000" strokeWidth="1.5"/>
                    <path d="M40 18 L48 18 M40 22 L52 22 M40 26 L50 26" stroke="#000" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M16 38 L36 38 L36 50 L16 50 Z" fill="none" stroke="#000" strokeWidth="2.5"/>
                    <rect x="20" y="42" width="4" height="4" fill="#000"/>
                    <rect x="26" y="40" width="4" height="6" fill="#000"/>
                    <rect x="32" y="44" width="2" height="2" fill="#000"/>
                  </svg>
                </div>
              </div>
              <ul className="space-y-1.5 text-sm text-gray-800">
                <li className="flex items-start">
                  <span className="text-gray-800 mr-2 flex-shrink-0">•</span>
                  <span>SMTP codes (5xx/4xx)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gray-800 mr-2 flex-shrink-0">•</span>
                  <span>Feedback loops</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gray-800 mr-2 flex-shrink-0">•</span>
                  <span>Reputation scoring</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Arrow 3 - Vertical on mobile, horizontal on desktop */}
          <div className="flex items-center justify-center">
            {/* Mobile/Tablet: Down arrow */}
            <div className="lg:hidden">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
                <path d="M12 5v14m-6-6l6 6 6-6" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            {/* Desktop: Right arrow */}
            <div className="hidden lg:flex lg:self-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
                <path d="M5 12h14m-6-6l6 6-6 6" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

          {/* Card 4 - Mint */}
          <div className="w-full max-w-sm lg:max-w-none lg:flex-1 flex flex-col items-center">
            <div className="bg-emerald-200 border-2 border-black rounded-2xl p-4 sm:p-5 w-full lg:h-[360px] flex flex-col">
              <h2 className="font-bold text-gray-800 text-base mb-3 text-center">
                List Hygiene &<br />Reputation
              </h2>
              <div className="flex justify-center mb-3">
                <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 64 64" className="w-full h-full">
                    <rect x="14" y="18" width="24" height="28" rx="2" fill="none" stroke="#000" strokeWidth="2.5"/>
                    <line x1="20" y1="26" x2="28" y2="26" stroke="#000" strokeWidth="2.5" strokeLinecap="round"/>
                    <circle cx="32" cy="26" r="2" fill="#000"/>
                    <line x1="20" y1="34" x2="28" y2="34" stroke="#000" strokeWidth="2.5" strokeLinecap="round"/>
                    <circle cx="32" cy="34" r="2" fill="#000"/>
                    <circle cx="44" cy="36" r="10" fill="none" stroke="#000" strokeWidth="2.5"/>
                    <line x1="50" y1="42" x2="56" y2="48" stroke="#000" strokeWidth="2.5" strokeLinecap="round"/>
                  </svg>
                </div>
              </div>
              <ul className="space-y-1.5 text-sm text-gray-800">
                <li className="flex items-start">
                  <span className="text-gray-800 mr-2 flex-shrink-0">•</span>
                  <span>Bounce cleanup</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gray-800 mr-2 flex-shrink-0">•</span>
                  <span>Remove inactive</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gray-800 mr-2 flex-shrink-0">•</span>
                  <span>Monitor complaints</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gray-800 mr-2 flex-shrink-0">•</span>
                  <span>Refresh lists</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Number Markers */}
        <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] gap-0 items-center">
          <div className="flex justify-center">
            <div className="w-10 h-10 rounded-full bg-pink-500 border-2 border-black flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
              1
            </div>
          </div>

          <div className="w-6"></div>

          <div className="flex justify-center">
            <div className="w-10 h-10 rounded-full bg-purple-500 border-2 border-black flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
              2
            </div>
          </div>

          <div className="w-6"></div>

          <div className="flex justify-center">
            <div className="w-10 h-10 rounded-full bg-cyan-500 border-2 border-black flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
              3
            </div>
          </div>

          <div className="w-6"></div>

          <div className="flex justify-center">
            <div className="w-10 h-10 rounded-full bg-emerald-500 border-2 border-black flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
              4
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}