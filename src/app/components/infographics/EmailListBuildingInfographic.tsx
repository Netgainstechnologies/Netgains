/**
 * Email List Building Infographic Component
 * 
 * A self-contained, reusable component for displaying email list building strategies.
 * Based on DoubleOptInInfographic design pattern with horizontal flow cards.
 * 
 * USAGE:
 * 1. Copy this entire file to your project
 * 2. Install required dependency: npm install lucide-react
 * 3. Import and use: <EmailListBuildingInfographic />
 * 
 * REQUIREMENTS:
 * - React
 * - Tailwind CSS (v3 or v4)
 * - lucide-react package for icons
 * 
 * DIMENSIONS:
 * - Container: 720px wide
 * - Each step card: 144px wide × 230px min-height
 * - Layout: Horizontal, 6 steps with arrows
 */

import React from 'react';
import { BarChart3, Magnet, FileText, Mail, MousePointerClick, CheckCircle, ArrowRight } from 'lucide-react';

interface StepCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  stepNumber: number;
  backgroundColor: string;
  iconColor: string;
}

function StepCard({ icon, title, description, stepNumber, backgroundColor, iconColor }: StepCardProps) {
  return (
    <div className="flex flex-col items-center">
      <div 
        className={`${backgroundColor} rounded-3xl p-5 w-36 flex flex-col items-center shadow-lg border border-white/40 transition-transform hover:scale-105 hover:shadow-xl`} 
        style={{ minHeight: '230px' }}
      >
        <div className={`${iconColor} mb-3 bg-white/50 rounded-2xl p-3 shadow-sm`}>
          {icon}
        </div>
        <div className="text-center flex-1 flex flex-col justify-start">
          <h3 className="font-bold mb-2 text-sm leading-tight text-gray-800">{title}</h3>
          <p className="text-xs text-gray-600 leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

export function EmailListBuildingInfographic() {
  const steps = [
    {
      icon: <BarChart3 size={40} strokeWidth={1.5} />,
      title: 'Quality Over Size',
      description: 'Focus on engaged subscribers who genuinely want your emails, not just list size.',
      stepNumber: 1,
      backgroundColor: 'bg-pink-100',
      iconColor: 'text-pink-500'
    },
    {
      icon: <Magnet size={40} strokeWidth={1.5} />,
      title: 'Lead Magnets',
      description: 'Create irresistible content offers that attract your ideal subscribers.',
      stepNumber: 2,
      backgroundColor: 'bg-orange-100',
      iconColor: 'text-orange-500'
    },
    {
      icon: <MousePointerClick size={40} strokeWidth={1.5} />,
      title: 'Opt-In Forms',
      description: 'Optimize your signup forms for maximum conversion rates and engagement.',
      stepNumber: 3,
      backgroundColor: 'bg-cyan-100',
      iconColor: 'text-cyan-600'
    },
    {
      icon: <FileText size={40} strokeWidth={1.5} />,
      title: '15 Strategies',
      description: 'Implement proven list building tactics that consistently deliver results.',
      stepNumber: 4,
      backgroundColor: 'bg-purple-100',
      iconColor: 'text-purple-500'
    },
    {
      icon: <CheckCircle size={40} strokeWidth={1.5} />,
      title: 'Double Opt-In',
      description: 'Use confirmation steps to ensure genuine interest and improve deliverability.',
      stepNumber: 5,
      backgroundColor: 'bg-indigo-100',
      iconColor: 'text-indigo-600'
    },
    {
      icon: <Mail size={40} strokeWidth={1.5} />,
      title: 'Email Marketing',
      description: 'Power your campaigns with a high-quality, engaged subscriber list.',
      stepNumber: 6,
      backgroundColor: 'bg-green-100',
      iconColor: 'text-green-600'
    }
  ];

  return (
    <div className="w-full bg-gradient-to-br from-gray-50 to-blue-50/30 flex items-center justify-center p-8">
      <div className="w-full max-w-[95%] sm:max-w-[600px] lg:max-w-[720px] bg-white rounded-2xl lg:rounded-3xl shadow-2xl p-6 sm:p-8 lg:p-12 mx-auto" style={{ boxShadow: '0 20px 60px -12px rgba(0, 0, 0, 0.15)' }}>
        {/* Header */}
        <div className="text-center mb-8 lg:mb-10 xl:mb-14">
          <div className="inline-block">
            <p className="text-gray-700 bg-gradient-to-r from-blue-50 to-purple-50 px-4 sm:px-6 py-2 rounded-full border border-blue-100 text-sm sm:text-base lg:text-xl">
              How to Build a <span className="font-bold text-blue-600">High-Quality Email List</span>
            </p>
          </div>
        </div>

        {/* Desktop Layout - 3x2 Grid */}
        <div className="hidden lg:block">
          {/* Steps Container - Top Row (3 cards) */}
          <div className="flex items-start justify-center gap-1 mb-6">
            {steps.slice(0, 3).map((step, index) => (
              <div key={step.stepNumber} className="flex items-start">
                <StepCard {...step} />
                {index < 2 && (
                  <div className="flex items-center" style={{ marginTop: '105px' }}>
                    <ArrowRight size={22} className="text-gray-300 mx-1" strokeWidth={2} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Center Down Arrow */}
          <div className="flex justify-center mb-6">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-gray-300">
              <path d="M12 5v14m0 0l7-7m-7 7l-7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* Steps Container - Bottom Row (3 cards) */}
          <div className="flex items-start justify-center gap-1 mb-10">
            {steps.slice(3, 6).map((step, index) => (
              <div key={step.stepNumber} className="flex items-start">
                <StepCard {...step} />
                {index < 2 && (
                  <div className="flex items-center" style={{ marginTop: '105px' }}>
                    <ArrowRight size={22} className="text-gray-300 mx-1" strokeWidth={2} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile/Tablet Layout - Vertical Stack */}
        <div className="lg:hidden space-y-4 max-w-md mx-auto mb-8">
          {steps.map((step, index) => (
            <div key={step.stepNumber}>
              <StepCard {...step} />
              {index < steps.length - 1 && (
                <div className="flex justify-center py-3">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-gray-300">
                    <path d="M12 5v14m0 0l7-7m-7 7l-7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="text-center mt-8 lg:mt-10 pt-6 lg:pt-8 border-t border-gray-100">
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed text-sm lg:text-base px-4">
            Building a high-quality email list takes strategy and patience, but results in higher engagement, better deliverability, and long-term business growth.
          </p>
        </div>
      </div>
    </div>
  );
}

export default EmailListBuildingInfographic;