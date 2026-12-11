import { Target, BookOpen, ShieldAlert, Check } from 'lucide-react';

export default function ShunPurchasingInfographic() {
  return (
    <div className="w-[720px] mx-auto p-8 bg-gray-50">
      
      {/* Infographic Container */}
      <div className="relative w-full">
        {/* Desktop Layout - Triangle with arrows */}
        <div className="hidden lg:block relative h-[580px] mb-8 pt-8">
          {/* SVG for connecting arrows */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
            <defs>
              <marker id="arrowhead" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0 0, 8 4, 0 8" fill="#94a3b8" />
              </marker>
            </defs>
            {/* Line from Node 1 to Node 3 */}
            <line 
              x1="145" 
              y1="410" 
              x2="305" 
              y2="245" 
              stroke="#94a3b8" 
              strokeWidth="2.5" 
              strokeDasharray="6,4"
              markerEnd="url(#arrowhead)"
            />
            {/* Line from Node 2 to Node 3 */}
            <line 
              x1="559" 
              y1="410" 
              x2="399" 
              y2="245" 
              stroke="#94a3b8" 
              strokeWidth="2.5" 
              strokeDasharray="6,4"
              markerEnd="url(#arrowhead)"
            />
            {/* Line from Node 1 to Node 2 (horizontal arrow at bottom) */}
            <line 
              x1="290" 
              y1="540" 
              x2="414" 
              y2="540" 
              stroke="#94a3b8" 
              strokeWidth="2.5" 
              strokeDasharray="6,4"
              markerEnd="url(#arrowhead)"
            />
          </svg>

          {/* Node 3 - Top Apex */}
          <div className="absolute top-8 left-1/2 -translate-x-1/2 w-[280px]">
            <div className="relative bg-teal-100 rounded-lg p-5 pr-11 shadow-md border-2 border-teal-200 h-[210px]">
              {/* Number Badge */}
              <div className="absolute -top-3 -left-3 w-9 h-9 bg-teal-600 text-white rounded-lg flex items-center justify-center font-bold text-base z-10">
                3
              </div>
              
              {/* Icon */}
              <div className="absolute -top-3 -right-3 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-teal-300 z-10">
                <ShieldAlert className="w-6 h-6 text-teal-600" />
              </div>

              <h3 className="font-bold text-base mb-2 text-gray-800">
                Why Not To Purchase Email Lists
              </h3>
              <ul className="space-y-0.5 text-xs text-gray-700">
                <li className="flex items-start">
                  <span className="text-teal-500 mr-1.5">•</span>
                  <span>Drop in sender score</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-500 mr-1.5">•</span>
                  <span>Risk of blacklisting</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-500 mr-1.5">•</span>
                  <span>Spam traps & honey-pots</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-500 mr-1.5">•</span>
                  <span>Low quality addresses</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-500 mr-1.5">•</span>
                  <span>Low response rate</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-500 mr-1.5">•</span>
                  <span>Violates reputable ESP rules</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Node 1 - Base Left */}
          <div className="absolute left-[20px] top-[280px] w-[280px]">
            <div className="relative bg-pink-100 rounded-lg p-5 pb-9 shadow-md border-2 border-pink-200 h-[210px]">
              {/* Number Badge */}
              <div className="absolute -top-3 -left-3 w-9 h-9 bg-pink-500 text-white rounded-lg flex items-center justify-center font-bold text-base z-10">
                1
              </div>
              
              {/* Icon */}
              <div className="absolute -bottom-3 left-3 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-pink-300 z-10">
                <Target className="w-6 h-6 text-pink-500" />
              </div>

              <h3 className="font-bold text-base mb-2.5 text-gray-800">
                Companies Need Email Lists
              </h3>
              <ul className="space-y-1 text-xs text-gray-700">
                <li className="flex items-start">
                  <span className="text-pink-500 mr-1.5">•</span>
                  <span>Goal: Reach potential customers</span>
                </li>
                <li className="flex items-start">
                  <span className="text-pink-500 mr-1.5">•</span>
                  <span>Email marketing requires large lists</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Node 2 - Base Right */}
          <div className="absolute right-[20px] top-[280px] w-[280px]">
            <div className="relative bg-purple-100 rounded-lg p-5 pb-9 shadow-md border-2 border-purple-200 h-[210px]">
              {/* Number Badge */}
              <div className="absolute -top-3 -left-3 w-9 h-9 bg-purple-500 text-white rounded-lg flex items-center justify-center font-bold text-base z-10">
                2
              </div>
              
              {/* Icon */}
              <div className="absolute -bottom-3 right-3 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-purple-300 z-10">
                <BookOpen className="w-6 h-6 text-purple-500" />
              </div>

              <h3 className="font-bold text-base mb-2.5 text-gray-800">
                Ways to Procure Email Lists
              </h3>
              <ul className="space-y-1 text-xs text-gray-700">
                <li className="flex items-start">
                  <span className="text-purple-500 mr-1.5">•</span>
                  <span><strong>Purchase lists</strong> (3rd-party vendors)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-500 mr-1.5">•</span>
                  <span><strong>Rent lists</strong> (seller retains control)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-500 mr-1.5">•</span>
                  <span><strong>Build opt-in lists</strong> (permission-based)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Layout - Vertical Stack */}
        <div className="lg:hidden space-y-6 max-w-md mx-auto px-4 mb-8">
          {/* Node 1 - Companies Need Email Lists */}
          <div className="relative bg-pink-100 rounded-lg p-5 shadow-md border-2 border-pink-200">
            {/* Number Badge */}
            <div className="absolute -top-3 -left-3 w-9 h-9 bg-pink-500 text-white rounded-lg flex items-center justify-center font-bold text-base z-10">
              1
            </div>
            
            {/* Icon */}
            <div className="absolute -top-3 -right-3 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-pink-300 z-10">
              <Target className="w-6 h-6 text-pink-500" />
            </div>

            <h3 className="font-bold text-base mb-2.5 text-gray-800 pr-8">
              Companies Need Email Lists
            </h3>
            <ul className="space-y-1 text-xs text-gray-700">
              <li className="flex items-start">
                <span className="text-pink-500 mr-1.5 flex-shrink-0">•</span>
                <span>Goal: Reach potential customers</span>
              </li>
              <li className="flex items-start">
                <span className="text-pink-500 mr-1.5 flex-shrink-0">•</span>
                <span>Email marketing requires large lists</span>
              </li>
            </ul>
          </div>

          {/* Simple arrow down */}
          <div className="flex justify-center">
            <svg width="12" height="24" viewBox="0 0 12 24" fill="none">
              <line x1="6" y1="0" x2="6" y2="20" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="6,4"/>
              <path d="M6 24L0.803848 16.5L11.1962 16.5L6 24Z" fill="#94a3b8"/>
            </svg>
          </div>

          {/* Node 2 - Ways to Procure Email Lists */}
          <div className="relative bg-purple-100 rounded-lg p-5 shadow-md border-2 border-purple-200">
            {/* Number Badge */}
            <div className="absolute -top-3 -left-3 w-9 h-9 bg-purple-500 text-white rounded-lg flex items-center justify-center font-bold text-base z-10">
              2
            </div>
            
            {/* Icon */}
            <div className="absolute -top-3 -right-3 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-purple-300 z-10">
              <BookOpen className="w-6 h-6 text-purple-500" />
            </div>

            <h3 className="font-bold text-base mb-2.5 text-gray-800 pr-8">
              Ways to Procure Email Lists
            </h3>
            <ul className="space-y-1 text-xs text-gray-700">
              <li className="flex items-start">
                <span className="text-purple-500 mr-1.5 flex-shrink-0">•</span>
                <span><strong>Purchase lists</strong> (3rd-party vendors)</span>
              </li>
              <li className="flex items-start">
                <span className="text-purple-500 mr-1.5 flex-shrink-0">•</span>
                <span><strong>Rent lists</strong> (seller retains control)</span>
              </li>
              <li className="flex items-start">
                <span className="text-purple-500 mr-1.5 flex-shrink-0">•</span>
                <span><strong>Build opt-in lists</strong> (permission-based)</span>
              </li>
            </ul>
          </div>

          {/* Simple arrow down */}
          <div className="flex justify-center">
            <svg width="12" height="24" viewBox="0 0 12 24" fill="none">
              <line x1="6" y1="0" x2="6" y2="20" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="6,4"/>
              <path d="M6 24L0.803848 16.5L11.1962 16.5L6 24Z" fill="#94a3b8"/>
            </svg>
          </div>

          {/* Node 3 - Why Not To Purchase Email Lists */}
          <div className="relative bg-teal-100 rounded-lg p-5 shadow-md border-2 border-teal-200">
            {/* Number Badge */}
            <div className="absolute -top-3 -left-3 w-9 h-9 bg-teal-600 text-white rounded-lg flex items-center justify-center font-bold text-base z-10">
              3
            </div>
            
            {/* Icon */}
            <div className="absolute -top-3 -right-3 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-teal-300 z-10">
              <ShieldAlert className="w-6 h-6 text-teal-600" />
            </div>

            <h3 className="font-bold text-base mb-2 text-gray-800 pr-8">
              Why Not To Purchase Email Lists
            </h3>
            <ul className="space-y-0.5 text-xs text-gray-700">
              <li className="flex items-start">
                <span className="text-teal-500 mr-1.5 flex-shrink-0">•</span>
                <span>Drop in sender score</span>
              </li>
              <li className="flex items-start">
                <span className="text-teal-500 mr-1.5 flex-shrink-0">•</span>
                <span>Risk of blacklisting</span>
              </li>
              <li className="flex items-start">
                <span className="text-teal-500 mr-1.5 flex-shrink-0">•</span>
                <span>Spam traps & honey-pots</span>
              </li>
              <li className="flex items-start">
                <span className="text-teal-500 mr-1.5 flex-shrink-0">•</span>
                <span>Low quality addresses</span>
              </li>
              <li className="flex items-start">
                <span className="text-teal-500 mr-1.5 flex-shrink-0">•</span>
                <span>Low response rate</span>
              </li>
              <li className="flex items-start">
                <span className="text-teal-500 mr-1.5 flex-shrink-0">•</span>
                <span>Violates reputable ESP rules</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-center gap-8 bg-white rounded-lg p-4 shadow-sm border border-gray-200">
        <div className="flex items-center gap-2 text-sm text-gray-700">
          <Check className="w-5 h-5 text-teal-600" />
          <span className="font-medium">Build lists organically</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-700">
          <Check className="w-5 h-5 text-teal-600" />
          <span className="font-medium">Use permission-based marketing</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-700">
          <Check className="w-5 h-5 text-teal-600" />
          <span className="font-medium">Protect sender reputation</span>
        </div>
      </div>
    </div>
  );
}