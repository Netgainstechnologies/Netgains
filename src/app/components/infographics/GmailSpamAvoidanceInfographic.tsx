import { Shield, AlertTriangle, Inbox, CheckSquare, Star } from 'lucide-react';

export function GmailSpamAvoidanceInfographic() {
  return (
    <div className="w-full bg-gradient-to-br from-white to-gray-50">
      <div className="w-full max-w-[800px] mx-auto">
      

        {/* Desktop: Circular Infographic Layout */}
        <div className="hidden lg:block">
          <div className="relative w-full mx-auto min-h-[1000px] pb-[80px] pt-[64px] pr-[0px] pl-[16px]">
            
            {/* Section 1: Suspicious URLs - TOP */}
            <div className="absolute top-[20px] left-1/2 -translate-x-1/2 w-[200px]" style={{ zIndex: 10 }}>
              <div className="relative bg-gradient-to-br from-teal-100 via-teal-50 to-cyan-50 rounded-3xl shadow-lg border border-teal-200/50 p-5 backdrop-blur-sm">
                <div className="absolute -top-2 -right-2 bg-teal-400 rounded-full p-2 shadow-md">
                  <Shield className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-teal-800 mb-2 text-sm font-semibold">
                  Suspicious URLs Trigger Gmail Spam Filters
                </h3>
                <p className="text-teal-700 text-xs">
                  Gmail protects users from phishing
                </p>
              </div>
            </div>

            {/* Arrow 1 to 2 (Top to Right) */}
            <svg className="absolute top-[10%] right-[13%] w-[160px] h-[110px] pointer-events-none" style={{ zIndex: 0 }} viewBox="0 0 220 160">
              <defs>
                <linearGradient id="arrow1to2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#5eead4" />
                  <stop offset="100%" stopColor="#fbbf24" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              <path
                d="M 40 30 Q 150 20, 200 120"
                fill="none"
                stroke="url(#arrow1to2)"
                strokeWidth="4"
                strokeLinecap="round"
                filter="url(#glow)"
              />
              <polygon points="200,120 192,114 196,124" fill="#fbbf24" filter="url(#glow)" />
            </svg>

            {/* Section 2: Gmail Warning Messages - RIGHT */}
            <div className="absolute top-[22%] right-0 w-[200px]" style={{ zIndex: 10 }}>
              <div className="relative bg-gradient-to-br from-amber-100 via-amber-50 to-yellow-50 rounded-3xl shadow-lg border border-amber-200/50 p-5 backdrop-blur-sm">
                <div className="absolute -top-2 -left-2 bg-amber-400 rounded-full p-2 shadow-md">
                  <AlertTriangle className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-amber-800 mb-2 text-sm font-semibold">
                  Gmail Warning Messages
                </h3>
                <div className="space-y-1 text-amber-700 text-xs">
                  <p className="italic">"Be careful with this message…"</p>
                  <p className="italic">"Similar messages were used to steal personal information…"</p>
                </div>
              </div>
            </div>

            {/* Arrow 1 to 3 (Top to Left) */}
            <svg className="absolute top-[10%] left-[13%] w-[160px] h-[110px] pointer-events-none" style={{ zIndex: 0 }} viewBox="0 0 220 160">
              <defs>
                <linearGradient id="arrow1to3" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#5eead4" />
                  <stop offset="100%" stopColor="#0ea5e9" />
                </linearGradient>
              </defs>
              <path
                d="M 180 30 Q 70 20, 20 120"
                fill="none"
                stroke="url(#arrow1to3)"
                strokeWidth="4"
                strokeLinecap="round"
                filter="url(#glow)"
              />
              <polygon points="20,120 28,114 24,124" fill="#0ea5e9" filter="url(#glow)" />
            </svg>

            {/* Section 3: Impact on Email Deliverability - LEFT */}
            <div className="absolute top-[22%] left-0 w-[200px]" style={{ zIndex: 10 }}>
              <div className="relative bg-gradient-to-br from-sky-100 via-blue-50 to-cyan-50 rounded-3xl shadow-lg border border-sky-200/50 p-5 backdrop-blur-sm">
                <div className="absolute -top-2 -right-2 bg-sky-400 rounded-full p-2 shadow-md">
                  <Inbox className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-sky-800 mb-2 text-sm font-semibold">
                  Impact on Email Deliverability
                </h3>
                <ul className="space-y-0.5 text-sky-700 text-xs">
                  <li>• Loss of trust</li>
                  <li>• Reduced opens</li>
                  <li>• Spam complaints</li>
                  <li>• Inbox delivery failures</li>
                </ul>
              </div>
            </div>

            {/* Arrow 2 to 4 (Right to Center) */}
            <svg className="absolute top-[38%] right-[18%] w-[140px] h-[90px] pointer-events-none" style={{ zIndex: 0 }} viewBox="0 0 190 130">
              <defs>
                <linearGradient id="arrow2to4" x1="100%" y1="0%" x2="0%" y2="50%">
                  <stop offset="0%" stopColor="#fbbf24" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
              <path
                d="M 170 30 Q 100 50, 30 70"
                fill="none"
                stroke="url(#arrow2to4)"
                strokeWidth="4"
                strokeLinecap="round"
                filter="url(#glow)"
              />
              <polygon points="30,70 38,66 34,76" fill="#06b6d4" filter="url(#glow)" />
            </svg>

            {/* Arrow 3 to 4 (Left to Center) */}
            <svg className="absolute top-[38%] left-[18%] w-[140px] h-[90px] pointer-events-none" style={{ zIndex: 0 }} viewBox="0 0 190 130">
              <defs>
                <linearGradient id="arrow3to4" x1="0%" y1="0%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#0ea5e9" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
              <path
                d="M 20 30 Q 90 50, 160 70"
                fill="none"
                stroke="url(#arrow3to4)"
                strokeWidth="4"
                strokeLinecap="round"
                filter="url(#glow)"
              />
              <polygon points="160,70 152,66 156,76" fill="#06b6d4" filter="url(#glow)" />
            </svg>

            {/* Section 4: How to Avoid - CENTRAL OVAL */}
            <div className="absolute top-[33%] left-1/2 -translate-x-1/2 w-[300px]" style={{ zIndex: 10 }}>
              <div className="relative bg-gradient-to-br from-cyan-100 via-teal-50 to-emerald-50 rounded-[2.5rem] shadow-2xl border-2 border-cyan-300/60 p-6 backdrop-blur-sm">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full p-2.5 shadow-lg">
                  <CheckSquare className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-cyan-900 mb-3 text-center mt-2 text-sm font-semibold">
                  How to Avoid Gmail Marking Emails as Spam
                </h3>
                <ul className="space-y-1.5 text-cyan-800 text-xs">
                  <li className="flex items-start">
                    <span className="mr-1.5 text-cyan-600 flex-shrink-0">✓</span>
                    <span>Check for broken URLs</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-1.5 text-cyan-600 flex-shrink-0">✓</span>
                    <span>Avoid blacklisted domains (Spamhaus, Spamcop, Barracuda)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-1.5 text-cyan-600 flex-shrink-0">✓</span>
                    <span>Avoid multiple redirections</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-1.5 text-cyan-600 flex-shrink-0">✓</span>
                    <span>Avoid public URL shorteners</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-1.5 text-cyan-600 flex-shrink-0">✓</span>
                    <span>Don't request personal info</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-1.5 text-cyan-600 flex-shrink-0">✓</span>
                    <span>Avoid spammy phrases</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-1.5 text-cyan-600 flex-shrink-0">✓</span>
                    <span>Maintain updated WHOIS registry</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-1.5 text-cyan-600 flex-shrink-0">✓</span>
                    <span>Test Gmail before sending</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Arrow 4 to 5 - Downward (Center to Bottom) */}
            <svg className="absolute top-[58%] left-1/2 -translate-x-1/2 w-[80px] h-[110px] pointer-events-none" style={{ zIndex: 0 }} viewBox="0 0 130 160">
              <defs>
                <linearGradient id="arrow4to5" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
              <path
                d="M 65 10 L 65 140"
                fill="none"
                stroke="url(#arrow4to5)"
                strokeWidth="4"
                strokeLinecap="round"
                filter="url(#glow)"
              />
              <polygon points="65,140 60,130 70,130" fill="#8b5cf6" filter="url(#glow)" />
            </svg>

            {/* Section 5: Key Takeaways - BOTTOM */}
            <div className="absolute top-[73%] left-1/2 -translate-x-1/2 w-[350px]" style={{ zIndex: 10 }}>
              <div className="relative bg-gradient-to-br from-violet-100 via-purple-50 to-indigo-50 rounded-3xl shadow-xl border border-violet-200/50 p-5 backdrop-blur-sm">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-violet-500 to-purple-500 rounded-full p-2 shadow-md">
                  <Star className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-violet-900 mb-3 text-center mt-1 font-semibold text-sm">
                  Key Takeaways
                </h3>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-violet-800 text-xs">
                  <li className="flex items-start">
                    <span className="mr-1.5 text-violet-600 flex-shrink-0">★</span>
                    <span>Test URLs before campaigns</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-1.5 text-violet-600 flex-shrink-0">★</span>
                    <span>Check blacklist status</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-1.5 text-violet-600 flex-shrink-0">★</span>
                    <span>Avoid shorteners & redirections</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-1.5 text-violet-600 flex-shrink-0">★</span>
                    <span>Keep WHOIS updated</span>
                  </li>
                  <li className="flex items-start col-span-2 justify-center">
                    <span className="mr-1.5 text-violet-600 flex-shrink-0">★</span>
                    <span>Avoid spammy phrases</span>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>

        {/* Mobile/Tablet: Vertical Stack Layout */}
        <div className="lg:hidden space-y-6">
          
          {/* Section 1: Suspicious URLs */}
          <div className="bg-gradient-to-br from-teal-100 via-teal-50 to-cyan-50 rounded-2xl shadow-lg border border-teal-200/50 p-5">
            <div className="flex items-start gap-3 mb-3">
              <div className="bg-teal-400 rounded-full p-2 shadow-md flex-shrink-0">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-teal-800 text-sm font-semibold">
                Suspicious URLs Trigger Gmail Spam Filters
              </h3>
            </div>
            <p className="text-teal-700 text-xs">
              Gmail protects users from phishing
            </p>
          </div>

          {/* Vertical Arrow */}
          <div className="flex justify-center">
            <svg width="24" height="40" viewBox="0 0 24 40" fill="none">
              <path d="M12 0 L12 35 M7 30 L12 35 L17 30" stroke="#5eead4" strokeWidth="3" fill="none" />
            </svg>
          </div>

          {/* Section 2: Gmail Warning Messages */}
          <div className="bg-gradient-to-br from-amber-100 via-amber-50 to-yellow-50 rounded-2xl shadow-lg border border-amber-200/50 p-5">
            <div className="flex items-start gap-3 mb-3">
              <div className="bg-amber-400 rounded-full p-2 shadow-md flex-shrink-0">
                <AlertTriangle className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-amber-800 text-sm font-semibold">
                Gmail Warning Messages
              </h3>
            </div>
            <div className="space-y-1 text-amber-700 text-xs">
              <p className="italic">"Be careful with this message…"</p>
              <p className="italic">"Similar messages were used to steal personal information…"</p>
            </div>
          </div>

          {/* Vertical Arrow */}
          <div className="flex justify-center">
            <svg width="24" height="40" viewBox="0 0 24 40" fill="none">
              <path d="M12 0 L12 35 M7 30 L12 35 L17 30" stroke="#fbbf24" strokeWidth="3" fill="none" />
            </svg>
          </div>

          {/* Section 3: Impact on Email Deliverability */}
          <div className="bg-gradient-to-br from-sky-100 via-blue-50 to-cyan-50 rounded-2xl shadow-lg border border-sky-200/50 p-5">
            <div className="flex items-start gap-3 mb-3">
              <div className="bg-sky-400 rounded-full p-2 shadow-md flex-shrink-0">
                <Inbox className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-sky-800 text-sm font-semibold">
                Impact on Email Deliverability
              </h3>
            </div>
            <ul className="space-y-1 text-sky-700 text-xs">
              <li>• Loss of trust</li>
              <li>• Reduced opens</li>
              <li>• Spam complaints</li>
              <li>• Inbox delivery failures</li>
            </ul>
          </div>

          {/* Vertical Arrow */}
          <div className="flex justify-center">
            <svg width="24" height="40" viewBox="0 0 24 40" fill="none">
              <path d="M12 0 L12 35 M7 30 L12 35 L17 30" stroke="#0ea5e9" strokeWidth="3" fill="none" />
            </svg>
          </div>

          {/* Section 4: How to Avoid - CENTRAL */}
          <div className="bg-gradient-to-br from-cyan-100 via-teal-50 to-emerald-50 rounded-2xl shadow-xl border-2 border-cyan-300/60 p-6">
            <div className="flex items-start gap-3 mb-4">
              <div className="bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full p-2.5 shadow-lg flex-shrink-0">
                <CheckSquare className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-cyan-900 text-sm font-semibold">
                How to Avoid Gmail Marking Emails as Spam
              </h3>
            </div>
            <ul className="space-y-2 text-cyan-800 text-xs">
              <li className="flex items-start">
                <span className="mr-1.5 text-cyan-600 flex-shrink-0">✓</span>
                <span>Check for broken URLs</span>
              </li>
              <li className="flex items-start">
                <span className="mr-1.5 text-cyan-600 flex-shrink-0">✓</span>
                <span>Avoid blacklisted domains (Spamhaus, Spamcop, Barracuda)</span>
              </li>
              <li className="flex items-start">
                <span className="mr-1.5 text-cyan-600 flex-shrink-0">✓</span>
                <span>Avoid multiple redirections</span>
              </li>
              <li className="flex items-start">
                <span className="mr-1.5 text-cyan-600 flex-shrink-0">✓</span>
                <span>Avoid public URL shorteners</span>
              </li>
              <li className="flex items-start">
                <span className="mr-1.5 text-cyan-600 flex-shrink-0">✓</span>
                <span>Don't request personal info</span>
              </li>
              <li className="flex items-start">
                <span className="mr-1.5 text-cyan-600 flex-shrink-0">✓</span>
                <span>Avoid spammy phrases</span>
              </li>
              <li className="flex items-start">
                <span className="mr-1.5 text-cyan-600 flex-shrink-0">✓</span>
                <span>Maintain updated WHOIS registry</span>
              </li>
              <li className="flex items-start">
                <span className="mr-1.5 text-cyan-600 flex-shrink-0">✓</span>
                <span>Test Gmail before sending</span>
              </li>
            </ul>
          </div>

          {/* Vertical Arrow */}
          <div className="flex justify-center">
            <svg width="24" height="40" viewBox="0 0 24 40" fill="none">
              <path d="M12 0 L12 35 M7 30 L12 35 L17 30" stroke="#06b6d4" strokeWidth="3" fill="none" />
            </svg>
          </div>

          {/* Section 5: Key Takeaways */}
          <div className="bg-gradient-to-br from-violet-100 via-purple-50 to-indigo-50 rounded-2xl shadow-xl border border-violet-200/50 p-5">
            <div className="flex items-start gap-3 mb-4">
              <div className="bg-gradient-to-r from-violet-500 to-purple-500 rounded-full p-2 shadow-md flex-shrink-0">
                <Star className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-violet-900 font-semibold text-sm">
                Key Takeaways
              </h3>
            </div>
            <ul className="space-y-2 text-violet-800 text-xs">
              <li className="flex items-start">
                <span className="mr-1.5 text-violet-600 flex-shrink-0">★</span>
                <span>Test URLs before campaigns</span>
              </li>
              <li className="flex items-start">
                <span className="mr-1.5 text-violet-600 flex-shrink-0">★</span>
                <span>Check blacklist status</span>
              </li>
              <li className="flex items-start">
                <span className="mr-1.5 text-violet-600 flex-shrink-0">★</span>
                <span>Avoid shorteners & redirections</span>
              </li>
              <li className="flex items-start">
                <span className="mr-1.5 text-violet-600 flex-shrink-0">★</span>
                <span>Keep WHOIS updated</span>
              </li>
              <li className="flex items-start">
                <span className="mr-1.5 text-violet-600 flex-shrink-0">★</span>
                <span>Avoid spammy phrases</span>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}