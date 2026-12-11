import { ClipboardCheck, Scale, Flag } from 'lucide-react';

export function Microsoft365VsGoogleWorkspaceInfographic() {
  return (
    <div className="w-full flex justify-center my-8 px-4">
      <div className="w-full max-w-[720px] bg-white rounded-[16px] p-4 sm:p-6 shadow-lg">
        {/* 3-Step Process Container */}
        <div className="flex flex-col gap-4 sm:gap-6 relative pb-8">
          
          {/* Top Row - Steps 1 and 2 */}
          <div className="flex flex-col md:flex-row items-start justify-between gap-4 sm:gap-6 relative">
            
            {/* Step 1: Identify Organizational Requirements */}
            <div className="flex-1 w-full relative pt-4">
              {/* Icon */}
              <div className="mb-3 sm:mb-4 flex justify-center">
                <div className="relative">
                  <ClipboardCheck className="w-10 h-10 sm:w-12 sm:h-12 text-teal-600" strokeWidth={1.5} />
                  <div className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-teal-500 rounded-full flex items-center justify-center">
                    <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
              </div>
              
              {/* Card */}
              <div className="bg-[#DFF7F4] rounded-2xl p-4 sm:p-5 shadow-md relative md:min-h-[320px] flex flex-col border-2 border-black">
                <h3 className="font-bold text-gray-900 mb-3 sm:mb-4 text-center leading-tight text-base sm:text-lg">
                  Identify<br />Organizational<br />Requirements
                </h3>
                
                <ul className="space-y-2 sm:space-y-2.5 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-teal-600 font-bold mt-0.5 flex-shrink-0">•</span>
                    <span>Productivity goals</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-600 font-bold mt-0.5 flex-shrink-0">•</span>
                    <span>Security & compliance needs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-600 font-bold mt-0.5 flex-shrink-0">•</span>
                    <span>Collaboration style</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-600 font-bold mt-0.5 flex-shrink-0">•</span>
                    <span>Existing ecosystem & budget</span>
                  </li>
                </ul>
              </div>

              {/* Step 1 Diamond Indicator */}
              <div className="absolute -left-3 sm:-left-5 bottom-4 sm:bottom-8 bg-teal-600 text-white rounded-sm w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center font-bold text-base sm:text-lg shadow-lg transform rotate-45 z-20 border-2 border-black">
                <span className="transform -rotate-45">1</span>
              </div>
            </div>

            {/* Arrow 1 - Hidden on mobile, shown on md+ */}
            <div className="hidden md:flex items-center justify-center self-center -mt-8">
              <svg width="36" height="36" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 20H32M32 20L24 12M32 20L24 28" stroke="#9CA3AF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>

            {/* Arrow pointing down - visible only on mobile */}
            <div className="flex md:hidden justify-center -my-1">
              <svg width="28" height="28" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 8V32M20 32L12 24M20 32L28 24" stroke="#9CA3AF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>

            {/* Step 2: Evaluate Platforms */}
            <div className="flex-1 w-full relative pt-4">
              {/* Icon with comparison */}
              <div className="mb-3 sm:mb-4 flex justify-center">
                <div className="relative">
                  <Scale className="w-10 h-10 sm:w-12 sm:h-12 text-purple-600" strokeWidth={1.5} />
                  {/* Microsoft and Google logos on scale */}
                  <div className="absolute -left-3 sm:-left-4 top-0 flex gap-1">
                    <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 grid grid-cols-2 gap-0.5">
                      <div className="bg-red-500 rounded-[2px]"></div>
                      <div className="bg-green-500 rounded-[2px]"></div>
                      <div className="bg-blue-500 rounded-[2px]"></div>
                      <div className="bg-yellow-500 rounded-[2px]"></div>
                    </div>
                  </div>
                  <div className="absolute -right-3 sm:-right-4 top-0">
                    <div className="w-4 h-4 sm:w-5 sm:h-5 bg-blue-500 rounded-full flex items-center justify-center shadow-sm border border-black">
                      <span className="text-[9px] sm:text-[10px] font-bold text-white">G</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Card */}
              <div className="bg-[#E8E4FB] rounded-2xl p-4 sm:p-5 shadow-md relative md:min-h-[320px] flex flex-col border-2 border-black">
                <h3 className="font-bold text-gray-900 mb-3 sm:mb-4 text-center leading-tight text-base sm:text-lg">
                  Evaluate<br />Platforms
                </h3>
                
                {/* Microsoft 365 Section */}
                <div className="mb-3 bg-white/50 rounded-lg p-3 border-2 border-black">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 grid grid-cols-2 gap-0.5 flex-shrink-0">
                      <div className="bg-red-500 rounded-[2px]"></div>
                      <div className="bg-green-500 rounded-[2px]"></div>
                      <div className="bg-blue-500 rounded-[2px]"></div>
                      <div className="bg-yellow-500 rounded-[2px]"></div>
                    </div>
                    <h4 className="font-bold text-gray-900 text-sm">Microsoft 365</h4>
                  </div>
                  <ul className="space-y-1.5 text-xs text-gray-700 ml-1">
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 font-bold flex-shrink-0">•</span>
                      <span>Desktop + cloud apps</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 font-bold flex-shrink-0">•</span>
                      <span>Advanced security</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 font-bold flex-shrink-0">•</span>
                      <span>Windows & Azure integration</span>
                    </li>
                  </ul>
                </div>

                {/* Google Workspace Section */}
                <div className="bg-white/50 rounded-lg p-3 border-2 border-black">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-[7px] sm:text-[8px] font-bold">G</span>
                    </div>
                    <h4 className="font-bold text-gray-900 text-sm">Google Workspace</h4>
                  </div>
                  <ul className="space-y-1.5 text-xs text-gray-700 ml-1">
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 font-bold flex-shrink-0">•</span>
                      <span>Cloud-native apps</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 font-bold flex-shrink-0">•</span>
                      <span>Real-time collaboration</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 font-bold flex-shrink-0">•</span>
                      <span>Simpler UX</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Step 2 Diamond Indicator */}
              <div className="absolute -right-3 sm:-right-5 bottom-4 sm:bottom-8 bg-purple-600 text-white rounded-sm w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center font-bold text-base sm:text-lg shadow-lg transform rotate-45 z-20 border-2 border-black">
                <span className="transform -rotate-45">2</span>
              </div>
            </div>
          </div>

          {/* Arrow pointing down - shown on md+ between Step 2 and Step 3 */}
          <div className="flex justify-center -my-2">
            <svg width="28" height="28" className="sm:w-9 sm:h-9" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 8V32M20 32L12 24M20 32L28 24" stroke="#9CA3AF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* Bottom Row - Step 3 */}
          <div className="flex justify-center">
            {/* Step 3: Choose Best-Fit Platform */}
            <div className="w-full max-w-[500px] relative pt-4">
              {/* Icon */}
              <div className="mb-3 sm:mb-4 flex justify-center">
                <Flag className="w-10 h-10 sm:w-12 sm:h-12 text-pink-600" strokeWidth={1.5} />
              </div>
              
              {/* Card */}
              <div className="bg-[#FCE8EF] rounded-2xl p-4 sm:p-6 shadow-md relative border-2 border-black">
                <h3 className="font-bold text-gray-900 text-base sm:text-lg mb-3 sm:mb-4 text-center leading-tight">
                  Choose Best-Fit Platform
                </h3>
                
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-800 text-sm mb-2">Based on:</h4>
                    <ul className="space-y-1.5 sm:space-y-2 text-sm text-gray-700">
                      <li className="flex items-start gap-2">
                        <span className="text-pink-600 font-bold flex-shrink-0">•</span>
                        <span>Use-case</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-pink-600 font-bold flex-shrink-0">•</span>
                        <span>Budget</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-pink-600 font-bold flex-shrink-0">•</span>
                        <span>Security needs</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-pink-600 font-bold flex-shrink-0">•</span>
                        <span>Compliance</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-pink-600 font-bold flex-shrink-0">•</span>
                        <span>Collaboration style</span>
                      </li>
                    </ul>
                  </div>

                  {/* Results Section */}
                  <div className="flex-1 bg-white/60 rounded-lg p-3 sm:p-4 border-2 border-black">
                    <h4 className="font-bold text-gray-900 text-sm mb-2 sm:mb-3">Result Example:</h4>
                    <div className="space-y-2 sm:space-y-2.5 text-sm text-gray-700">
                      <div className="flex items-start gap-2">
                        <span className="text-pink-600 font-bold flex-shrink-0">→</span>
                        <div>
                          <strong className="text-blue-600">Microsoft 365</strong> if enterprise/security-heavy
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-pink-600 font-bold flex-shrink-0">→</span>
                        <div>
                          <strong className="text-green-600">Google Workspace</strong> if collaboration-first
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3 Diamond Indicator */}
              <div className="absolute left-1/2 -translate-x-1/2 -bottom-3 sm:-bottom-5 bg-pink-600 text-white rounded-sm w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center font-bold text-base sm:text-lg shadow-lg transform rotate-45 z-20 border-2 border-black">
                <span className="transform -rotate-45">3</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}