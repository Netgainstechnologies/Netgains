import { Mail, Settings, UserX, AlertCircle, TrendingDown, CheckCircle2 } from 'lucide-react';

export function EmailListWarmingInfographic() {
  return (
    <div className="w-full bg-gradient-to-br from-white to-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Three Column Cards with Numbered Flow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 relative">
          {/* Card 1: Sending Too Many Emails */}
          <div className="relative">
            <div className="bg-pink-50/90 backdrop-blur-md rounded-3xl shadow-lg p-7 border-2 border-pink-200 hover:shadow-xl transition-shadow">
              <div className="flex justify-center mb-5">
                <div className="relative bg-white rounded-full p-4 shadow-md">
                  <Mail className="w-12 h-12 text-pink-500" strokeWidth={2} />
                  <Mail className="w-7 h-7 text-pink-400 absolute -right-2 -top-2" strokeWidth={2} />
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
                Sending Too Many Emails
              </h3>
              <p className="text-sm text-gray-600 text-center mb-5 pb-5 border-b-2 border-pink-300">
                High frequency → subscriber fatigue
              </p>

              <div className="mb-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-pink-500"></div>
                  <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider">
                    Why it happens
                  </h4>
                </div>
                <ul className="space-y-2 text-sm text-gray-700 ml-5">
                  <li className="flex items-start gap-2">
                    <span className="text-pink-500 mt-0.5 font-bold">✓</span>
                    <span>Over-automation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-pink-500 mt-0.5 font-bold">✓</span>
                    <span>No frequency limits</span>
                  </li>
                </ul>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-pink-700"></div>
                  <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider">
                    How to address
                  </h4>
                </div>
                <ul className="space-y-2 text-sm text-gray-700 ml-5">
                  <li className="flex items-start gap-2">
                    <span className="text-pink-700 mt-0.5 font-bold">→</span>
                    <span>Quality over quantity</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-pink-700 mt-0.5 font-bold">→</span>
                    <span>Value-driven content</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-pink-700 mt-0.5 font-bold">→</span>
                    <span>Strong, clear CTAs</span>
                  </li>
                </ul>
              </div>
            </div>
            
            {/* Numbered Badge */}
            <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 z-20">
              <div className="w-14 h-14 bg-pink-500 transform rotate-45 rounded-xl shadow-lg flex items-center justify-center border-2 border-white">
                <span className="text-white font-bold text-2xl -rotate-45">1</span>
              </div>
            </div>
          </div>

          {/* Card 2: Ignoring Preferences */}
          <div className="relative">
            <div className="bg-purple-50/90 backdrop-blur-md rounded-3xl shadow-lg p-7 border-2 border-purple-200 hover:shadow-xl transition-shadow">
              <div className="flex justify-center mb-5">
                <div className="bg-white rounded-full p-4 shadow-md">
                  <Settings className="w-12 h-12 text-purple-500" strokeWidth={2} />
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
                Ignoring Preferences
              </h3>
              <p className="text-sm text-gray-600 text-center mb-5 pb-5 border-b-2 border-purple-300">
                Mismatch with subscriber choices
              </p>

              <div className="mb-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-purple-500"></div>
                  <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider">
                    Why it happens
                  </h4>
                </div>
                <ul className="space-y-2 text-sm text-gray-700 ml-5">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-500 mt-0.5 font-bold">✓</span>
                    <span>Poor preference sync</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-500 mt-0.5 font-bold">✓</span>
                    <span>Untested systems</span>
                  </li>
                </ul>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-purple-700"></div>
                  <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider">
                    How to address
                  </h4>
                </div>
                <ul className="space-y-2 text-sm text-gray-700 ml-5">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-700 mt-0.5 font-bold">→</span>
                    <span>Regular system testing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-700 mt-0.5 font-bold">→</span>
                    <span>Respect frequency & format</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Numbered Badge */}
            <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 z-20">
              <div className="w-14 h-14 bg-purple-500 transform rotate-45 rounded-xl shadow-lg flex items-center justify-center border-2 border-white">
                <span className="text-white font-bold text-2xl -rotate-45">2</span>
              </div>
            </div>
          </div>

          {/* Card 3: Lack of Relevance */}
          <div className="relative">
            <div className="bg-teal-50/90 backdrop-blur-md rounded-3xl shadow-lg p-7 border-2 border-teal-200 hover:shadow-xl transition-shadow">
              <div className="flex justify-center mb-5">
                <div className="bg-white rounded-full p-4 shadow-md">
                  <UserX className="w-12 h-12 text-teal-500" strokeWidth={2} />
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
                Lack of Relevance
              </h3>
              <p className="text-sm text-gray-600 text-center mb-5 pb-5 border-b-2 border-teal-300">
                Low engagement → disengagement
              </p>

              <div className="mb-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-teal-500"></div>
                  <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider">
                    Why it happens
                  </h4>
                </div>
                <ul className="space-y-2 text-sm text-gray-700 ml-5">
                  <li className="flex items-start gap-2">
                    <span className="text-teal-500 mt-0.5 font-bold">✓</span>
                    <span>No segmentation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-500 mt-0.5 font-bold">✓</span>
                    <span>Generic messaging</span>
                  </li>
                </ul>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-teal-700"></div>
                  <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider">
                    How to address
                  </h4>
                </div>
                <ul className="space-y-2 text-sm text-gray-700 ml-5">
                  <li className="flex items-start gap-2">
                    <span className="text-teal-700 mt-0.5 font-bold">→</span>
                    <span>Segment audiences</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-700 mt-0.5 font-bold">→</span>
                    <span>Personalize content</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-700 mt-0.5 font-bold">→</span>
                    <span>Use engagement data</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Numbered Badge */}
            <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 z-20">
              <div className="w-14 h-14 bg-teal-500 transform rotate-45 rounded-xl shadow-lg flex items-center justify-center border-2 border-white">
                <span className="text-white font-bold text-2xl -rotate-45">3</span>
              </div>
            </div>
          </div>
        </div>

        {/* Connecting Arrows - Enhanced */}
        <div className="flex justify-center mb-10 -mt-10">
          <svg width="100%" height="100" viewBox="0 0 800 100" className="overflow-visible">
            <defs>
              {/* Arrow Markers */}
              <marker id="arrowhead-pink" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto">
                <polygon points="0 0, 12 6, 0 12" fill="#ec4899" />
              </marker>
              <marker id="arrowhead-purple" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto">
                <polygon points="0 0, 12 6, 0 12" fill="#a855f7" />
              </marker>
              <marker id="arrowhead-teal" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto">
                <polygon points="0 0, 12 6, 0 12" fill="#14b8a6" />
              </marker>
            </defs>
            
            {/* Left arrow - Pink curved line */}
            <path 
              d="M 133 0 Q 133 40, 400 70" 
              stroke="#ec4899" 
              strokeWidth="3" 
              fill="none" 
              markerEnd="url(#arrowhead-pink)"
              opacity="0.7"
            />
            
            {/* Middle arrow - Purple straight line */}
            <path 
              d="M 400 0 L 400 70" 
              stroke="#a855f7" 
              strokeWidth="3" 
              fill="none" 
              markerEnd="url(#arrowhead-purple)"
              opacity="0.8"
            />
            
            {/* Right arrow - Teal curved line */}
            <path 
              d="M 667 0 Q 667 40, 400 70" 
              stroke="#14b8a6" 
              strokeWidth="3" 
              fill="none" 
              markerEnd="url(#arrowhead-teal)"
              opacity="0.7"
            />
          </svg>
        </div>

        {/* Bottom Outcome Section - Three Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Engaged Subscribers */}
          <div className="bg-green-50/90 backdrop-blur-md rounded-3xl shadow-lg p-7 border-2 border-green-200 hover:shadow-xl transition-shadow">
            <div className="flex justify-center mb-4">
              <div className="bg-white rounded-full p-4 shadow-md">
                <CheckCircle2 className="w-12 h-12 text-green-500" strokeWidth={2.5} />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
              Engaged Subscribers
            </h3>
            <p className="text-sm text-gray-600 text-center">
              Active & interested audience
            </p>
          </div>

          {/* Lower Unsubscribe Rates */}
          <div className="bg-blue-50/90 backdrop-blur-md rounded-3xl shadow-lg p-7 border-2 border-blue-200 hover:shadow-xl transition-shadow">
            <div className="flex justify-center mb-4">
              <div className="bg-white rounded-full p-4 shadow-md">
                <TrendingDown className="w-12 h-12 text-blue-500" strokeWidth={2.5} />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
              Lower Unsubscribe Rates
            </h3>
            <p className="text-sm text-gray-600 text-center">
              Reduced opt-out frequency
            </p>
          </div>

          {/* Stronger Performance */}
          <div className="bg-purple-50/90 backdrop-blur-md rounded-3xl shadow-lg p-7 border-2 border-purple-200 hover:shadow-xl transition-shadow">
            <div className="flex justify-center mb-4">
              <div className="bg-white rounded-full p-4 shadow-md">
                <CheckCircle2 className="w-12 h-12 text-purple-500" strokeWidth={2.5} />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
              Stronger Campaign Performance
            </h3>
            <p className="text-sm text-gray-600 text-center">
              Better ROI & conversions
            </p>
          </div>
        </div>

        {/* Feedback Loop */}
        <div className="bg-gray-50 backdrop-blur-md rounded-3xl shadow-md p-5 border-2 border-dashed border-gray-300">
          <div className="flex items-center justify-center gap-3">
            <div className="w-4 h-4 rounded-full bg-green-500 shadow-sm"></div>
            <p className="text-base font-bold text-gray-800">
              Best Practice: Continuously monitor metrics & adjust strategy
            </p>
            <div className="w-4 h-4 rounded-full bg-blue-500 shadow-sm"></div>
          </div>
        </div>
      </div>
    </div>
  );
}