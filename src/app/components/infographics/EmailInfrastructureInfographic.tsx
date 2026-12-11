import { Laptop, Server, Send, Shield, Check, Award, BarChart3, Users } from 'lucide-react';
import { useState, useEffect } from 'react';

interface FlowCardProps {
  color: string;
  lightBg: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  stepNumber: number;
}

function FlowCard({ color, lightBg, title, subtitle, icon, stepNumber }: FlowCardProps) {
  return (
    <div className="flex flex-col items-center w-full sm:w-auto px-4 sm:px-0">
      {/* Card */}
      <div
        className="flex flex-col items-center justify-between px-6 py-8 rounded-2xl w-full max-w-[320px] sm:max-w-none sm:w-[165px] h-[240px] sm:h-[260px] transition-all duration-300 hover:scale-105 hover:shadow-lg"
        style={{ backgroundColor: lightBg }}
      >
        {/* Title */}
        <h3 className="text-center font-bold text-[#2D2D2D] text-base leading-tight mb-3">
          {title}
        </h3>
        
        {/* Subtitle */}
        <p className="text-center text-[#5A5A5A] text-sm sm:text-[13px] leading-snug mb-4">
          {subtitle}
        </p>
        
        {/* Icon */}
        <div className="mt-auto transform transition-transform duration-300 group-hover:scale-110">
          {icon}
        </div>
      </div>
    </div>
  );
}

export function EmailInfrastructureInfographic() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const flowData = [
    {
      color: '#F54E75',
      lightBg: '#FFF0F3',
      title: 'Email Applications',
      subtitle: 'Marketing, Transactional, Alerts',
      icon: <Laptop className="text-[#F54E75]" size={isMobile ? 70 : 80} strokeWidth={1.2} />,
      stepNumber: 1,
    },
    {
      color: '#7C66FF',
      lightBg: '#F5F3FF',
      title: 'Sending Layer',
      subtitle: 'SMTP servers + Queue Management',
      icon: (
        <div className="relative">
          <Server className="text-[#7C66FF]" size={isMobile ? 70 : 80} strokeWidth={1.2} />
          <Send className="text-[#7C66FF] absolute bottom-2 right-2" size={isMobile ? 20 : 24} strokeWidth={1.2} />
        </div>
      ),
      stepNumber: 2,
    },
    {
      color: '#4FB5FF',
      lightBg: '#F0F9FF',
      title: 'Authentication Layer',
      subtitle: 'SPF + DKIM + DMARC',
      icon: (
        <div className="relative">
          <Shield className="text-[#4FB5FF]" size={isMobile ? 70 : 80} strokeWidth={1.2} />
          <Check className="text-[#4FB5FF] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" size={isMobile ? 32 : 36} strokeWidth={2} />
        </div>
      ),
      stepNumber: 3,
    },
    {
      color: '#30B7A5',
      lightBg: '#F0FFFE',
      title: 'Reputation & Compliance',
      subtitle: 'IP reputation, ISP rules, Spam policies',
      icon: <Award className="text-[#30B7A5]" size={isMobile ? 70 : 80} strokeWidth={1.2} />,
      stepNumber: 4,
    },
    {
      color: '#F7C947',
      lightBg: '#FFFBF0',
      title: 'Monitoring & Analytics',
      subtitle: 'Delivery, Bounces, Complaints',
      icon: <BarChart3 className="text-[#F7C947]" size={isMobile ? 70 : 80} strokeWidth={1.2} />,
      stepNumber: 5,
    },
    {
      color: '#36C179',
      lightBg: '#F0FFF7',
      title: 'Recipients',
      subtitle: 'ISPs → End Users',
      icon: <Users className="text-[#36C179]" size={isMobile ? 70 : 80} strokeWidth={1.2} />,
      stepNumber: 6,
    },
  ];

  // Split data for Z-pattern: top row (1,2,3) and bottom row (4,5,6 reversed to 6,5,4)
  const topRowCards = flowData.slice(0, 3); // Cards 1, 2, 3
  const bottomRowCards = flowData.slice(3, 6).reverse(); // Cards 6, 5, 4

  return (
    <div className="w-full bg-gradient-to-br from-white to-gray-50 rounded-lg">
      <div className="w-full max-w-[1600px] mx-auto px-4 py-6 sm:px-8 sm:py-10 lg:px-16 lg:py-16">
        
        {/* Flow Diagram */}
        <div className="w-full">
          {/* Mobile: Vertical Stack */}
          <div className="flex flex-col md:hidden items-center gap-3 py-4">
            {flowData.map((card, index) => (
              <div key={index} className="flex flex-col items-center w-full max-w-md">
                <FlowCard {...card} />
                {index < flowData.length - 1 && (
                  <div className="py-3">
                    <svg width="24" height="40" viewBox="0 0 24 40" fill="none">
                      <path 
                        d="M12 0 L12 35 M7 30 L12 35 L17 30" 
                        stroke={card.color} 
                        strokeWidth="3" 
                        fill="none" 
                      />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Desktop: Z-Pattern Flow */}
          <div className="hidden md:block">
            {/* Top Row: Cards 1, 2, 3 */}
            <div className="relative mb-3">
              <div className="grid grid-cols-3 gap-4 place-items-center">
                {topRowCards.map((card) => (
                  <div key={card.stepNumber} className="w-full flex justify-center">
                    <FlowCard {...card} />
                  </div>
                ))}
              </div>
              
              {/* Arrows between top row cards - positioned in the gaps */}
              <div className="absolute top-1/2 left-[calc(28%+0.3in)] transform -translate-y-1/2 -translate-x-1/2">
                <svg width="80" height="24" viewBox="0 0 80 24" fill="none">
                  <path 
                    d="M0 12 L72 12 M67 7 L72 12 L67 17" 
                    stroke={topRowCards[0].color} 
                    strokeWidth="3" 
                    fill="none" 
                  />
                </svg>
              </div>
              
              <div className="absolute top-1/2 left-[calc(61.5%+0.3in)] transform -translate-y-1/2 -translate-x-1/2">
                <svg width="80" height="24" viewBox="0 0 80 24" fill="none">
                  <path 
                    d="M0 12 L72 12 M67 7 L72 12 L67 17" 
                    stroke={topRowCards[1].color} 
                    strokeWidth="3" 
                    fill="none" 
                  />
                </svg>
              </div>
            </div>
            
            {/* Connecting Arrow: Down from card 3 to card 4 */}
            <div className="flex justify-end pr-[16.5%] mb-3">
              <svg width="24" height="70" viewBox="0 0 24 70" fill="none">
                <path 
                  d="M12 0 L12 65 M7 60 L12 65 L17 60" 
                  stroke={topRowCards[2].color} 
                  strokeWidth="3" 
                  fill="none" 
                />
              </svg>
            </div>
            
            {/* Bottom Row: Cards 6, 5, 4 (reversed) */}
            <div className="relative">
              <div className="grid grid-cols-3 gap-4 place-items-center">
                {bottomRowCards.map((card) => (
                  <div key={card.stepNumber} className="w-full flex justify-center">
                    <FlowCard {...card} />
                  </div>
                ))}
              </div>
              
              {/* Arrows between bottom row cards - positioned in the gaps, pointing left */}
              <div className="absolute top-1/2 left-[61.5%] transform -translate-y-1/2 -translate-x-1/2">
                <svg width="80" height="24" viewBox="0 0 80 24" fill="none">
                  <path 
                    d="M80 12 L8 12 M13 7 L8 12 L13 17" 
                    stroke={bottomRowCards[1].color} 
                    strokeWidth="3" 
                    fill="none" 
                  />
                </svg>
              </div>
              
              <div className="absolute top-1/2 left-[calc(28%+0.5in)] transform -translate-y-1/2 -translate-x-1/2">
                <svg width="80" height="24" viewBox="0 0 80 24" fill="none">
                  <path 
                    d="M80 12 L8 12 M13 7 L8 12 L13 17" 
                    stroke={bottomRowCards[2].color} 
                    strokeWidth="3" 
                    fill="none" 
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Legend Section */}
        <div className="mt-12 sm:mt-16 lg:mt-20">
        </div>
      </div>
    </div>
  );
}
