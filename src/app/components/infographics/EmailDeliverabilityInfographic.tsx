import { Check } from 'lucide-react';

export function EmailDeliverabilityInfographic() {
  return (
    <div className="w-full bg-gradient-to-br from-white to-gray-50 rounded-lg">
      <div className="w-full max-w-[1200px] mx-auto px-4 py-8 sm:px-8 sm:py-12 lg:px-16 lg:py-16">
        
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          
          <p className="text-sm sm:text-base text-[#7B8698] leading-relaxed max-w-3xl mx-auto">
            Improve email deliverability by incorporating these best practices into your email marketing strategy.
          </p>
        </div>

        {/* Desktop & Tablet: Circular Layout */}
        <div className="hidden sm:block">
          <div className="relative mx-auto" style={{ maxWidth: '900px', minHeight: '600px' }}>
            
            {/* Curved Arrows - Clockwise flow (behind cards) */}
            <svg 
              className="absolute pointer-events-none"
              style={{ 
                top: 0, 
                left: 0, 
                width: '100%', 
                height: '100%',
                zIndex: 1
              }}
              viewBox="0 0 900 600"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <marker id="arrowhead" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <polygon points="0 0, 6 3, 0 6" fill="#9BACC1" />
                </marker>
              </defs>
              
              {/* Single continuous circular path with 4 arrows */}
              
              {/* Arrow 1: Left (Card 1) to Top (Card 2) */}
              <path 
                d="M 200 300 Q 250 150 450 150"
                stroke="#9BACC1" 
                strokeWidth="1.5" 
                fill="none"
                markerEnd="url(#arrowhead)"
              />
              
              {/* Arrow 2: Top (Card 2) to Right (Card 3) */}
              <path 
                d="M 450 150 Q 650 150 700 300"
                stroke="#9BACC1" 
                strokeWidth="1.5" 
                fill="none"
                markerEnd="url(#arrowhead)"
              />
              
              {/* Arrow 3: Right (Card 3) to Bottom (Card 4) */}
              <path 
                d="M 700 300 Q 650 450 450 450"
                stroke="#9BACC1" 
                strokeWidth="1.5" 
                fill="none"
                markerEnd="url(#arrowhead)"
              />
              
              {/* Arrow 4: Bottom (Card 4) to Left (Card 1) */}
              <path 
                d="M 450 450 Q 250 450 200 300"
                stroke="#9BACC1" 
                strokeWidth="1.5" 
                fill="none"
                markerEnd="url(#arrowhead)"
              />
            </svg>

            {/* Card 1 - Left - Content & Design (Orange) */}
            <div 
              className="absolute"
              style={{
                left: '20px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '200px',
                zIndex: 10
              }}
            >
              <div className="relative">
                <div style={{ position: 'relative', width: '200px', height: '200px' }}>
                  <svg width="200" height="200" viewBox="0 0 200 200" style={{ position: 'absolute', top: 0, left: 0 }}>
                    <polygon 
                      points="100,8 175,46 175,121 100,158 25,121 25,46" 
                      fill="#FFF5EB" 
                      stroke="none"
                    />
                  </svg>
                  
                  <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '150px', textAlign: 'center' }}>
                    <h3 className="text-sm font-semibold mb-2" style={{ color: '#D67E3B' }}>
                      Content &<br />Design
                    </h3>
                    <ul className="space-y-1">
                      <li className="flex items-start gap-1.5 justify-center text-xs" style={{ color: '#8B7355' }}>
                        <Check className="w-3 h-3 flex-shrink-0 mt-0.5" style={{ color: '#D67E3B' }} strokeWidth={2.5} />
                        <span className="text-left">Avoid spam words</span>
                      </li>
                      <li className="flex items-start gap-1.5 justify-center text-xs" style={{ color: '#8B7355' }}>
                        <Check className="w-3 h-3 flex-shrink-0 mt-0.5" style={{ color: '#D67E3B' }} strokeWidth={2.5} />
                        <span className="text-left">CAN-SPAM footer</span>
                      </li>
                      <li className="flex items-start gap-1.5 justify-center text-xs" style={{ color: '#8B7355' }}>
                        <Check className="w-3 h-3 flex-shrink-0 mt-0.5" style={{ color: '#D67E3B' }} strokeWidth={2.5} />
                        <span className="text-left">Size &lt; 40kb</span>
                      </li>
                    </ul>
                    <div className="mt-2 flex justify-center">
                      <svg width="35" height="28" viewBox="0 0 40 32" fill="none">
                        <rect x="2" y="2" width="32" height="20" rx="1.5" stroke="#D67E3B" strokeWidth="1.5" fill="none"/>
                        <line x1="8" y1="8" x2="15" y2="8" stroke="#D67E3B" strokeWidth="1.2"/>
                        <line x1="8" y1="12" x2="18" y2="12" stroke="#D67E3B" strokeWidth="1.2"/>
                        <path d="M24 10L28 7L32 10" stroke="#D67E3B" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                        <line x1="12" y1="26" x2="22" y2="26" stroke="#D67E3B" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </div>
                  </div>

                  <div 
                    className="absolute rounded-full flex items-center justify-center border-3 border-white shadow-sm"
                    style={{
                      width: '40px',
                      height: '40px',
                      backgroundColor: '#6B7A92',
                      color: 'white',
                      fontSize: '18px',
                      fontWeight: '600',
                      top: '-5px',
                      left: '-5px'
                    }}
                  >
                    1
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 - Top - List Management (Green) */}
            <div 
              className="absolute"
              style={{
                left: '50%',
                top: '20px',
                transform: 'translateX(-50%)',
                width: '200px',
                zIndex: 10
              }}
            >
              <div className="relative">
                <div style={{ position: 'relative', width: '200px', height: '200px' }}>
                  <svg width="200" height="200" viewBox="0 0 200 200" style={{ position: 'absolute', top: 0, left: 0 }}>
                    <polygon 
                      points="100,8 175,46 175,121 100,158 25,121 25,46" 
                      fill="#EEF7F0" 
                      stroke="none"
                    />
                  </svg>
                  
                  <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '150px', textAlign: 'center' }}>
                    <h3 className="text-sm font-semibold mb-2" style={{ color: '#4A8F5D' }}>
                      List<br />Management
                    </h3>
                    <ul className="space-y-1">
                      <li className="flex items-start gap-1.5 justify-center text-xs" style={{ color: '#5A7A62' }}>
                        <Check className="w-3 h-3 flex-shrink-0 mt-0.5" style={{ color: '#4A8F5D' }} strokeWidth={2.5} />
                        <span className="text-left">Clean active lists</span>
                      </li>
                      <li className="flex items-start gap-1.5 justify-center text-xs" style={{ color: '#5A7A62' }}>
                        <Check className="w-3 h-3 flex-shrink-0 mt-0.5" style={{ color: '#4A8F5D' }} strokeWidth={2.5} />
                        <span className="text-left">Double opt-in</span>
                      </li>
                      <li className="flex items-start gap-1.5 justify-center text-xs" style={{ color: '#5A7A62' }}>
                        <Check className="w-3 h-3 flex-shrink-0 mt-0.5" style={{ color: '#4A8F5D' }} strokeWidth={2.5} />
                        <span className="text-left">Get whitelisted</span>
                      </li>
                    </ul>
                    <div className="mt-2 flex justify-center">
                      <svg width="35" height="28" viewBox="0 0 40 32" fill="none">
                        <rect x="3" y="2" width="30" height="24" rx="1.5" stroke="#4A8F5D" strokeWidth="1.5" fill="none"/>
                        <circle cx="9" cy="9" r="1.3" stroke="#4A8F5D" strokeWidth="1.2"/>
                        <circle cx="9" cy="15" r="1.3" stroke="#4A8F5D" strokeWidth="1.2"/>
                        <circle cx="9" cy="21" r="1.3" stroke="#4A8F5D" strokeWidth="1.2"/>
                        <line x1="14" y1="9" x2="24" y2="9" stroke="#4A8F5D" strokeWidth="1.2"/>
                        <line x1="14" y1="15" x2="24" y2="15" stroke="#4A8F5D" strokeWidth="1.2"/>
                        <line x1="14" y1="21" x2="24" y2="21" stroke="#4A8F5D" strokeWidth="1.2"/>
                        <circle cx="32" cy="18" r="4" stroke="#4A8F5D" strokeWidth="1.5" fill="none"/>
                        <path d="M30.5 18L31.5 19L33.5 16.5" stroke="#4A8F5D" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
                      </svg>
                    </div>
                  </div>

                  <div 
                    className="absolute rounded-full flex items-center justify-center border-3 border-white shadow-sm"
                    style={{
                      width: '40px',
                      height: '40px',
                      backgroundColor: '#6B7A92',
                      color: 'white',
                      fontSize: '18px',
                      fontWeight: '600',
                      top: '-5px',
                      right: '-5px'
                    }}
                  >
                    2
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3 - Right - Technical Setup (Blue) */}
            <div 
              className="absolute"
              style={{
                right: '20px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '200px',
                zIndex: 10
              }}
            >
              <div className="relative">
                <div style={{ position: 'relative', width: '200px', height: '200px' }}>
                  <svg width="200" height="200" viewBox="0 0 200 200" style={{ position: 'absolute', top: 0, left: 0 }}>
                    <polygon 
                      points="100,8 175,46 175,121 100,158 25,121 25,46" 
                      fill="#EEF4FC" 
                      stroke="none"
                    />
                  </svg>
                  
                  <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '150px', textAlign: 'center' }}>
                    <h3 className="text-sm font-semibold mb-2" style={{ color: '#4A77B8' }}>
                      Technical<br />Setup
                    </h3>
                    <ul className="space-y-1">
                      <li className="flex items-start gap-1.5 justify-center text-xs" style={{ color: '#5A6E8B' }}>
                        <Check className="w-3 h-3 flex-shrink-0 mt-0.5" style={{ color: '#4A77B8' }} strokeWidth={2.5} />
                        <span className="text-left">Personalize sending</span>
                      </li>
                      <li className="flex items-start gap-1.5 justify-center text-xs" style={{ color: '#5A6E8B' }}>
                        <Check className="w-3 h-3 flex-shrink-0 mt-0.5" style={{ color: '#4A77B8' }} strokeWidth={2.5} />
                        <span className="text-left">Text + HTML modes</span>
                      </li>
                      <li className="flex items-start gap-1.5 justify-center text-xs" style={{ color: '#5A6E8B' }}>
                        <Check className="w-3 h-3 flex-shrink-0 mt-0.5" style={{ color: '#4A77B8' }} strokeWidth={2.5} />
                        <span className="text-left">Warm up IPs</span>
                      </li>
                    </ul>
                    <div className="mt-2 flex justify-center">
                      <svg width="35" height="28" viewBox="0 0 40 32" fill="none">
                        <rect x="3" y="2" width="30" height="24" rx="1.5" stroke="#4A77B8" strokeWidth="1.5" fill="none"/>
                        <path d="M12 12L9 15L12 18" stroke="#4A77B8" strokeWidth="1.5" strokeLinecap="round"/>
                        <path d="M20 12L23 15L20 18" stroke="#4A77B8" strokeWidth="1.5" strokeLinecap="round"/>
                        <line x1="18" y1="11" x2="15" y2="19" stroke="#4A77B8" strokeWidth="1.5" strokeLinecap="round"/>
                        <circle cx="32" cy="12" r="3.5" stroke="#4A77B8" strokeWidth="1.5" fill="none"/>
                        <path d="M30.5 13.5L31 13L30.5 12.5M33.5 12.5L33 13L33.5 13.5" stroke="#4A77B8" strokeWidth="1.1"/>
                      </svg>
                    </div>
                  </div>

                  <div 
                    className="absolute rounded-full flex items-center justify-center border-3 border-white shadow-sm"
                    style={{
                      width: '40px',
                      height: '40px',
                      backgroundColor: '#6B7A92',
                      color: 'white',
                      fontSize: '18px',
                      fontWeight: '600',
                      top: '-5px',
                      right: '-5px'
                    }}
                  >
                    3
                  </div>
                </div>
              </div>
            </div>

            {/* Card 4 - Bottom - Optimization & UX (Purple) */}
            <div 
              className="absolute"
              style={{
                left: '50%',
                bottom: '20px',
                transform: 'translateX(-50%)',
                width: '200px',
                zIndex: 10
              }}
            >
              <div className="relative">
                <div style={{ position: 'relative', width: '200px', height: '200px' }}>
                  <svg width="200" height="200" viewBox="0 0 200 200" style={{ position: 'absolute', top: 0, left: 0 }}>
                    <polygon 
                      points="100,8 175,46 175,121 100,158 25,121 25,46" 
                      fill="#F5F0FC" 
                      stroke="none"
                    />
                  </svg>
                  
                  <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '150px', textAlign: 'center' }}>
                    <h3 className="text-sm font-semibold mb-2" style={{ color: '#7B5BA8' }}>
                      Optimization<br />& UX
                    </h3>
                    <ul className="space-y-1">
                      <li className="flex items-start gap-1.5 justify-center text-xs" style={{ color: '#6D5D87' }}>
                        <Check className="w-3 h-3 flex-shrink-0 mt-0.5" style={{ color: '#7B5BA8' }} strokeWidth={2.5} />
                        <span className="text-left">Test email clients</span>
                      </li>
                      <li className="flex items-start gap-1.5 justify-center text-xs" style={{ color: '#6D5D87' }}>
                        <Check className="w-3 h-3 flex-shrink-0 mt-0.5" style={{ color: '#7B5BA8' }} strokeWidth={2.5} />
                        <span className="text-left">Better subject lines</span>
                      </li>
                      <li className="flex items-start gap-1.5 justify-center text-xs" style={{ color: '#6D5D87' }}>
                        <Check className="w-3 h-3 flex-shrink-0 mt-0.5" style={{ color: '#7B5BA8' }} strokeWidth={2.5} />
                        <span className="text-left">Use analytics</span>
                      </li>
                    </ul>
                    <div className="mt-2 flex justify-center">
                      <svg width="35" height="28" viewBox="0 0 40 32" fill="none">
                        <rect x="6" y="20" width="4" height="8" rx="1" fill="#7B5BA8"/>
                        <rect x="13" y="16" width="4" height="12" rx="1" fill="#7B5BA8"/>
                        <rect x="20" y="12" width="4" height="16" rx="1" fill="#7B5BA8"/>
                        <rect x="27" y="7" width="4" height="21" rx="1" fill="#7B5BA8"/>
                        <path d="M4 5L10 11L16 8L23 2L32 5" stroke="#7B5BA8" strokeWidth="1.5" strokeLinecap="round"/>
                        <path d="M28 1L32 5L29 9" stroke="#7B5BA8" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                      </svg>
                    </div>
                  </div>

                  <div 
                    className="absolute rounded-full flex items-center justify-center border-3 border-white shadow-sm"
                    style={{
                      width: '40px',
                      height: '40px',
                      backgroundColor: '#6B7A92',
                      color: 'white',
                      fontSize: '18px',
                      fontWeight: '600',
                      top: '-5px',
                      left: '-5px'
                    }}
                  >
                    4
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile: Vertical Stack */}
        <div className="sm:hidden space-y-6">
          {/* Card 1 - Content & Design */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="flex items-start gap-4 mb-4">
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: '#5D6B88', color: 'white', fontSize: '20px', fontWeight: '700' }}
              >
                1
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-[#D67E3B] mb-2">
                  Content & Design
                </h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm text-[#6B5847]">
                    <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#D67E3B]" strokeWidth={3} />
                    <span>Avoid spam words</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-[#6B5847]">
                    <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#D67E3B]" strokeWidth={3} />
                    <span>CAN-SPAM footer</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-[#6B5847]">
                    <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#D67E3B]" strokeWidth={3} />
                    <span>Size &lt; 40kb</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex justify-center pt-4 border-t border-gray-100">
              <svg width="40" height="32" viewBox="0 0 40 32" fill="none">
                <rect x="2" y="2" width="32" height="20" rx="1.5" stroke="#D67E3B" strokeWidth="1.8" fill="none"/>
                <line x1="8" y1="8" x2="15" y2="8" stroke="#D67E3B" strokeWidth="1.3"/>
                <line x1="8" y1="12" x2="18" y2="12" stroke="#D67E3B" strokeWidth="1.3"/>
                <path d="M24 10L28 7L32 10" stroke="#D67E3B" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
                <line x1="12" y1="26" x2="22" y2="26" stroke="#D67E3B" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            </div>
          </div>

          {/* Card 2 - List Management */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="flex items-start gap-4 mb-4">
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: '#5D6B88', color: 'white', fontSize: '20px', fontWeight: '700' }}
              >
                2
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-[#4A8F5D] mb-2">
                  List Management
                </h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm text-[#3D5F49]">
                    <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#4A8F5D]" strokeWidth={3} />
                    <span>Clean active lists</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-[#3D5F49]">
                    <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#4A8F5D]" strokeWidth={3} />
                    <span>Double opt-in</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-[#3D5F49]">
                    <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#4A8F5D]" strokeWidth={3} />
                    <span>Get whitelisted</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex justify-center pt-4 border-t border-gray-100">
              <svg width="40" height="32" viewBox="0 0 40 32" fill="none">
                <rect x="3" y="2" width="30" height="24" rx="1.5" stroke="#4A8F5D" strokeWidth="1.8" fill="none"/>
                <circle cx="9" cy="9" r="1.5" stroke="#4A8F5D" strokeWidth="1.3"/>
                <circle cx="9" cy="15" r="1.5" stroke="#4A8F5D" strokeWidth="1.3"/>
                <circle cx="9" cy="21" r="1.5" stroke="#4A8F5D" strokeWidth="1.3"/>
                <line x1="14" y1="9" x2="24" y2="9" stroke="#4A8F5D" strokeWidth="1.3"/>
                <line x1="14" y1="15" x2="24" y2="15" stroke="#4A8F5D" strokeWidth="1.3"/>
                <line x1="14" y1="21" x2="24" y2="21" stroke="#4A8F5D" strokeWidth="1.3"/>
                <circle cx="32" cy="18" r="4" stroke="#4A8F5D" strokeWidth="1.8" fill="none"/>
                <path d="M30.5 18L31.5 19L33.5 16.5" stroke="#4A8F5D" strokeWidth="1.3" strokeLinecap="round" fill="none"/>
              </svg>
            </div>
          </div>

          {/* Card 3 - Technical Setup */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="flex items-start gap-4 mb-4">
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: '#5D6B88', color: 'white', fontSize: '20px', fontWeight: '700' }}
              >
                3
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-[#4A77B8] mb-2">
                  Technical Setup
                </h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm text-[#3D5477]">
                    <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#4A77B8]" strokeWidth={3} />
                    <span>Personalize sending</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-[#3D5477]">
                    <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#4A77B8]" strokeWidth={3} />
                    <span>Text + HTML modes</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-[#3D5477]">
                    <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#4A77B8]" strokeWidth={3} />
                    <span>Warm up IPs</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex justify-center pt-4 border-t border-gray-100">
              <svg width="40" height="32" viewBox="0 0 40 32" fill="none">
                <rect x="3" y="2" width="30" height="24" rx="1.5" stroke="#4A77B8" strokeWidth="1.8" fill="none"/>
                <path d="M12 12L9 15L12 18" stroke="#4A77B8" strokeWidth="1.8" strokeLinecap="round"/>
                <path d="M20 12L23 15L20 18" stroke="#4A77B8" strokeWidth="1.8" strokeLinecap="round"/>
                <line x1="18" y1="11" x2="15" y2="19" stroke="#4A77B8" strokeWidth="1.8" strokeLinecap="round"/>
                <circle cx="32" cy="12" r="3.5" stroke="#4A77B8" strokeWidth="1.8" fill="none"/>
                <path d="M30.5 13.5L31 13L30.5 12.5M33.5 12.5L33 13L33.5 13.5" stroke="#4A77B8" strokeWidth="1.2"/>
              </svg>
            </div>
          </div>

          {/* Card 4 - Optimization & UX */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="flex items-start gap-4 mb-4">
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: '#5D6B88', color: 'white', fontSize: '20px', fontWeight: '700' }}
              >
                4
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-[#7B5BA8] mb-2">
                  Optimization & UX
                </h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm text-[#544277]">
                    <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#7B5BA8]" strokeWidth={3} />
                    <span>Test email clients</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-[#544277]">
                    <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#7B5BA8]" strokeWidth={3} />
                    <span>Better subject lines</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-[#544277]">
                    <Check className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#7B5BA8]" strokeWidth={3} />
                    <span>Use analytics</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex justify-center pt-4 border-t border-gray-100">
              <svg width="40" height="32" viewBox="0 0 40 32" fill="none">
                <rect x="6" y="20" width="4" height="8" rx="1" fill="#7B5BA8"/>
                <rect x="13" y="16" width="4" height="12" rx="1" fill="#7B5BA8"/>
                <rect x="20" y="12" width="4" height="16" rx="1" fill="#7B5BA8"/>
                <rect x="27" y="7" width="4" height="21" rx="1" fill="#7B5BA8"/>
                <path d="M4 5L10 11L16 8L23 2L32 5" stroke="#7B5BA8" strokeWidth="1.8" strokeLinecap="round"/>
                <path d="M28 1L32 5L29 9" stroke="#7B5BA8" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
              </svg>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}