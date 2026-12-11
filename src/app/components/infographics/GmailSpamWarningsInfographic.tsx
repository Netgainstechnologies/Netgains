import { AlertTriangle, Mail, Shield, Megaphone, AlertCircle } from 'lucide-react';

export function GmailSpamWarningsInfographic() {
  return (
    <div className="w-full flex items-center justify-center bg-gray-50 p-4">
      <div className="relative w-full max-w-[95%] sm:max-w-[600px] lg:max-w-[720px] bg-white rounded-lg p-4 sm:p-6 border-2 border-gray-200 mx-auto">
  

        {/* Central Warning Section */}
        <div className="relative flex items-center justify-center mb-8 sm:mb-10 lg:mb-12">
          <div className="bg-gray-50 rounded-lg px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 border-2 border-gray-200">
            <div className="relative flex-shrink-0">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-red-600 rounded-lg flex items-center justify-center">
                <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[16px] border-b-white"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-1 h-4 bg-white rounded-full mb-1"></div>
                  <div className="absolute bottom-4 w-1.5 h-1.5 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
            <div className="flex flex-col leading-tight text-center sm:text-left">
              <span className="text-lg sm:text-xl font-bold text-gray-900">Gmail Spam</span>
              <span className="text-lg sm:text-xl font-bold text-gray-900">Warnings</span>
            </div>
            <div className="relative ml-0 sm:ml-2 flex-shrink-0">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white rounded-lg border-2 border-gray-300 flex items-center justify-center">
                <Mail className="w-7 h-7 sm:w-8 sm:h-8 text-gray-400 stroke-[2.5]" />
                <div className="absolute -top-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-red-600 rounded-full flex items-center justify-center border-2 border-white">
                  <span className="text-white text-xs font-bold">!</span>
                </div>
              </div>
            </div>
          </div>

          {/* Dotted arrows from center to each block - Hidden on mobile/tablet, shown on desktop */}
          {/* Arrow to block 1 - left to Reputation Problems - PINK */}
          <svg className="hidden lg:block absolute left-0 w-full pointer-events-none" style={{ top: '72px', height: '96px', zIndex: 0 }}>
            <defs>
              <marker id="arrowhead-1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <polygon points="0 0, 8 4, 0 8" fill="#f9a8d4" />
              </marker>
            </defs>
            <path
              d="M 360 0 L 90 90"
              stroke="#f9a8d4"
              strokeWidth="2"
              strokeDasharray="5,5"
              fill="none"
              markerEnd="url(#arrowhead-1)"
            />
          </svg>

          {/* Arrow to block 2 - center-left to Authentication Problems - PURPLE */}
          <svg className="hidden lg:block absolute left-0 w-full pointer-events-none" style={{ top: '72px', height: '96px', zIndex: 0 }}>
            <defs>
              <marker id="arrowhead-2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <polygon points="0 0, 8 4, 0 8" fill="#c4b5fd" />
              </marker>
            </defs>
            <path
              d="M 360 0 L 270 90"
              stroke="#c4b5fd"
              strokeWidth="2"
              strokeDasharray="5,5"
              fill="none"
              markerEnd="url(#arrowhead-2)"
            />
          </svg>

          {/* Arrow to block 3 - center-right to Content Problems - CYAN */}
          <svg className="hidden lg:block absolute left-0 w-full pointer-events-none" style={{ top: '72px', height: '96px', zIndex: 0 }}>
            <defs>
              <marker id="arrowhead-3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <polygon points="0 0, 8 4, 0 8" fill="#67e8f9" />
              </marker>
            </defs>
            <path
              d="M 360 0 L 450 90"
              stroke="#67e8f9"
              strokeWidth="2"
              strokeDasharray="5,5"
              fill="none"
              markerEnd="url(#arrowhead-3)"
            />
          </svg>

          {/* Arrow to block 4 - right to Serious Security Issues - ORANGE */}
          <svg className="hidden lg:block absolute left-0 w-full pointer-events-none" style={{ top: '72px', height: '96px', zIndex: 0 }}>
            <defs>
              <marker id="arrowhead-4" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <polygon points="0 0, 8 4, 0 8" fill="#fdba74" />
              </marker>
            </defs>
            <path
              d="M 360 0 L 630 90"
              stroke="#fdba74"
              strokeWidth="2"
              strokeDasharray="5,5"
              fill="none"
              markerEnd="url(#arrowhead-4)"
            />
          </svg>
        </div>

        {/* Four Category Blocks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 relative" style={{ zIndex: 1 }}>
          {/* Block 1: Reputation Problems - PINK */}
          <div className="bg-pink-50 rounded-lg p-4 border border-pink-100 relative">
            <div className="flex flex-col items-start mb-2">
              <div className="w-10 h-10 bg-white rounded-lg border-2 border-pink-200 flex items-center justify-center mb-2">
                <div className="relative">
                  <AlertCircle className="w-7 h-7 text-pink-500" />
                  <AlertTriangle className="w-3 h-3 text-pink-500 absolute -bottom-0.5 -right-0.5" />
                </div>
              </div>
              <h3 className="font-bold text-sm text-gray-900 mb-2">Reputation Problems</h3>
            </div>

            <ul className="space-y-2 mb-3 text-xs text-gray-700 leading-snug">
              <li className="flex gap-1.5">
                <span className="text-pink-500 flex-shrink-0">•</span>
                <span>Too many people mark emails as spam</span>
              </li>
              <li className="flex gap-1.5">
                <span className="text-pink-500 flex-shrink-0">•</span>
                <span>Similar messages flagged by users</span>
              </li>
            </ul>

            <div className="border-t border-pink-200 pt-2">
              <h4 className="font-bold text-xs text-gray-900 mb-1">Solution:</h4>
              <ul className="space-y-1 text-xs text-gray-700 leading-snug">
                <li className="flex gap-1.5">
                  <span className="text-pink-500 flex-shrink-0">•</span>
                  <span>Re-engagement campaigns & list pruning</span>
                </li>
              </ul>
            </div>

            {/* Number badge */}
            <div className="absolute -bottom-2.5 left-3 w-7 h-7 bg-pink-400 rounded-full flex items-center justify-center text-white font-bold text-sm">
              1
            </div>
          </div>

          {/* Block 2: Authentication Problems - PURPLE */}
          <div className="bg-purple-50 rounded-lg p-4 border border-purple-100 relative">
            <div className="flex flex-col items-start mb-2">
              <div className="w-10 h-10 bg-white rounded-lg border-2 border-purple-200 flex items-center justify-center mb-2">
                <div className="relative">
                  <Mail className="w-7 h-7 text-purple-400" />
                  <AlertTriangle className="w-4 h-4 text-yellow-500 absolute -top-0.5 -right-0.5" />
                </div>
              </div>
              <h3 className="font-bold text-sm text-gray-900 mb-2">Authentication Problems</h3>
            </div>

            <ul className="space-y-2 mb-3 text-xs text-gray-700 leading-snug">
              <li className="flex gap-1.5">
                <span className="text-purple-500 flex-shrink-0">•</span>
                <span>Message likely forged</span>
              </li>
              <li className="flex gap-1.5">
                <span className="text-purple-500 flex-shrink-0">•</span>
                <span>Sender identity not verified</span>
              </li>
            </ul>

            <div className="border-t border-purple-200 pt-2">
              <h4 className="font-bold text-xs text-gray-900 mb-1">Solution:</h4>
              <ul className="space-y-1 text-xs text-gray-700 leading-snug">
                <li className="flex gap-1.5">
                  <span className="text-purple-500 flex-shrink-0">•</span>
                  <span>Implement SPF, DKIM & Sender ID</span>
                </li>
              </ul>
            </div>

            {/* Number badge */}
            <div className="absolute -bottom-2.5 left-3 w-7 h-7 bg-purple-400 rounded-full flex items-center justify-center text-white font-bold text-sm">
              2
            </div>
          </div>

          {/* Block 3: Content Problems - CYAN */}
          <div className="bg-cyan-50 rounded-lg p-4 border border-cyan-100 relative">
            <div className="flex flex-col items-start mb-2">
              <div className="w-10 h-10 bg-white rounded-lg border-2 border-cyan-200 flex items-center justify-center mb-2">
                <Megaphone className="w-7 h-7 text-cyan-500" />
              </div>
              <h3 className="font-bold text-sm text-gray-900 mb-2">Content Problems</h3>
            </div>

            <ul className="space-y-2 mb-3 text-xs text-gray-700 leading-snug">
              <li className="flex gap-1.5">
                <span className="text-cyan-500 flex-shrink-0">•</span>
                <span>Similar to spam-detected messages</span>
              </li>
              <li className="flex gap-1.5">
                <span className="text-cyan-500 flex-shrink-0">•</span>
                <span>Contains typical spam content</span>
              </li>
            </ul>

            <div className="border-t border-cyan-200 pt-2">
              <h4 className="font-bold text-xs text-gray-900 mb-1">Solution:</h4>
              <ul className="space-y-1 text-xs text-gray-700 leading-snug">
                <li className="flex gap-1.5">
                  <span className="text-cyan-500 flex-shrink-0">•</span>
                  <span>Balance content & add unsubscribe links</span>
                </li>
              </ul>
            </div>

            {/* Number badge */}
            <div className="absolute -bottom-2.5 left-3 w-7 h-7 bg-cyan-400 rounded-full flex items-center justify-center text-white font-bold text-sm">
              3
            </div>
          </div>

          {/* Block 4: Serious Security Issues - ORANGE */}
          <div className="bg-orange-50 rounded-lg p-4 border border-orange-100 relative">
            <div className="flex flex-col items-start mb-2">
              <div className="w-10 h-10 bg-white rounded-lg border-2 border-orange-200 flex items-center justify-center mb-2">
                <div className="relative">
                  <Shield className="w-7 h-7 text-orange-400" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <AlertCircle className="w-4 h-4 text-red-500" />
                  </div>
                </div>
              </div>
              <h3 className="font-bold text-sm text-gray-900 mb-2">Serious Security Issues</h3>
            </div>

            <ul className="space-y-2 mb-3 text-xs text-gray-700 leading-snug">
              <li className="flex gap-1.5">
                <span className="text-orange-500 flex-shrink-0">•</span>
                <span>Used to steal personal information</span>
              </li>
              <li className="flex gap-1.5">
                <span className="text-orange-500 flex-shrink-0">•</span>
                <span>May contain virus or malicious link</span>
              </li>
            </ul>

            <div className="border-t border-orange-200 pt-2">
              <h4 className="font-bold text-xs text-gray-900 mb-1">Solution:</h4>
              <ul className="space-y-1 text-xs text-gray-700 leading-snug">
                <li className="flex gap-1.5">
                  <span className="text-orange-500 flex-shrink-0">•</span>
                  <span>Contact IT immediately - likely compromised</span>
                </li>
              </ul>
            </div>

            {/* Number badge */}
            <div className="absolute -bottom-2.5 left-3 w-7 h-7 bg-orange-400 rounded-full flex items-center justify-center text-white font-bold text-sm">
              4
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}