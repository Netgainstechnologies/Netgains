/**
 * EmailSpamDiagram Component
 * 
 * A circular architectural flow diagram showing six steps for improving email delivery.
 * Each step is positioned in a clockwise loop around a central hub with color-coded cards.
 * 
 * Usage:
 *   import { EmailSpamDiagram } from './path/to/EmailSpamDiagram';
 *   
 *   function App() {
 *     return <EmailSpamDiagram />;
 *   }
 * 
 * Features:
 * - Exact desktop view positioning (720px card, 680px diagram height)
 * - Color-coded steps with custom colors
 * - Numbered badges positioned outside cards (-top-3, -left-3)
 * - Curved arrows connecting steps in circular flow
 * - Clean, modern enterprise UI design
 * - Self-contained with no external dependencies (except React)
 */

import React from 'react';

interface Step {
  number: number;
  title: string;
  bullets: string[];
  color: string;
}

const steps: Step[] = [
  {
    number: 1,
    title: "'From' Email Check",
    bullets: [
      "Don't use your own 'from' address",
      "Don't use free domains (e.g. Gmail/Hotmail)"
    ],
    color: '#4C8BF5'
  },
  {
    number: 2,
    title: "Spam Filter Testing",
    bullets: [
      "Run spam score testing before sending"
    ],
    color: '#6F42C1'
  },
  {
    number: 3,
    title: "Email Structure & Design",
    bullets: [
      "Avoid single-image emails",
      "Use proper HTML",
      "Avoid JS, forms, video"
    ],
    color: '#00A8A8'
  },
  {
    number: 4,
    title: "Content & Subject Optimization",
    bullets: [
      "Avoid spammy / all caps content",
      "Test subject lines & body",
      "Avoid copy-paste from Word"
    ],
    color: '#FFB020'
  },
  {
    number: 5,
    title: "Link & Domain Reputation",
    bullets: [
      "Check link reputation",
      "Avoid URL shorteners",
      "Avoid linking to bad domains"
    ],
    color: '#E74C3C'
  },
  {
    number: 6,
    title: "List Quality & Sender Consistency",
    bullets: [
      "Remove inactive subscribers",
      "Send consistently from same 'from'",
      "Keep engaged & relevant"
    ],
    color: '#2ECC71'
  }
];

export function EmailSpamDiagram() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-8">
      {/* Main Card - 720px wide */}
      <div className="w-full max-w-[95%] sm:max-w-[600px] lg:max-w-[720px] bg-white rounded-lg lg:rounded-xl shadow-lg p-6 sm:p-8 lg:p-10 mx-auto">
        
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          
          <p className="text-sm sm:text-base font-medium text-gray-600">
            How to Improve Your Email Delivery
          </p>
        </div>

        {/* Desktop: Circular Diagram */}
        <div className="hidden lg:block relative w-full" style={{ height: '680px' }}>
          
          {/* Central Circle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="w-40 h-40 bg-gradient-to-br from-gray-50 to-white rounded-full shadow-md flex items-center justify-center border border-gray-200">
              <div className="text-center px-6">
                <div className="text-lg font-bold text-gray-800 leading-tight">
                  Improve Your<br />Email Delivery
                </div>
              </div>
            </div>
          </div>

          {/* SVG for arrows */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 640 680">
            <defs>
              {steps.map((step) => (
                <marker
                  key={`arrow-${step.number}`}
                  id={`arrowhead-${step.number}`}
                  markerWidth="8"
                  markerHeight="8"
                  refX="7"
                  refY="3"
                  orient="auto"
                >
                  <polygon points="0 0, 8 3, 0 6" fill={step.color} opacity="0.5" />
                </marker>
              ))}
            </defs>

            {/* Draw curved arrows between steps */}
            {steps.map((step, index) => {
              const nextIndex = (index + 1) % steps.length;
              const angle = (index * 60 - 90) * (Math.PI / 180);
              const nextAngle = (nextIndex * 60 - 90) * (Math.PI / 180);
              const radius = 260; // pixels from center
              
              const centerX = 320;
              const centerY = 340;
              
              const x1 = centerX + radius * Math.cos(angle);
              const y1 = centerY + radius * Math.sin(angle);
              const x2 = centerX + radius * Math.cos(nextAngle);
              const y2 = centerY + radius * Math.sin(nextAngle);
              
              // Control point for curved arrow
              const midAngle = ((index * 60 + 30) - 90) * (Math.PI / 180);
              const controlRadius = radius + 30;
              const cx = centerX + controlRadius * Math.cos(midAngle);
              const cy = centerY + controlRadius * Math.sin(midAngle);

              return (
                <path
                  key={`arrow-path-${step.number}`}
                  d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
                  fill="none"
                  stroke={step.color}
                  strokeWidth="1.5"
                  opacity="0.35"
                  markerEnd={`url(#arrowhead-${step.number})`}
                />
              );
            })}
          </svg>

          {/* Steps positioned in a circle */}
          {steps.map((step, index) => {
            const angle = index * 60 - 90; // Start from top, 60 degrees apart
            const radius = 260; // pixels from center
            const centerX = 320;
            const centerY = 340;
            
            const x = centerX + radius * Math.cos(angle * Math.PI / 180);
            const y = centerY + radius * Math.sin(angle * Math.PI / 180);

            return (
              <div
                key={step.number}
                className="absolute"
                style={{
                  left: `${x}px`,
                  top: `${y}px`,
                  transform: 'translate(-50%, -50%)'
                }}
              >
                {/* Step card */}
                <div className="relative bg-white rounded-lg shadow-sm border border-gray-200 p-3.5 pt-5 w-52 h-36">
                  {/* Number badge */}
                  <div 
                    className="absolute -top-3 -left-3 w-9 h-9 rounded-full flex items-center justify-center text-white text-base font-bold shadow-sm"
                    style={{ backgroundColor: step.color }}
                  >
                    {step.number}
                  </div>

                  {/* Title */}
                  <h3 
                    className="font-bold text-sm mb-2 pr-1 leading-tight"
                    style={{ color: step.color }}
                  >
                    {step.title}
                  </h3>

                  {/* Bullets */}
                  <ul className="space-y-1">
                    {step.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start text-xs text-gray-700 leading-snug font-medium">
                        <span 
                          className="inline-block w-1.5 h-1.5 rounded-full mt-1 mr-1.5 flex-shrink-0"
                          style={{ backgroundColor: step.color }}
                        ></span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile/Tablet: Vertical Stack */}
        <div className="lg:hidden space-y-4 max-w-md mx-auto">
          {/* Central message card */}
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-lg shadow-md p-5 border border-gray-200 mb-6">
            <div className="text-center">
              <div className="text-base sm:text-lg font-bold text-gray-800 leading-tight">
                Improve Your Email Delivery
              </div>
            </div>
          </div>

          {/* Steps in vertical list */}
          {steps.map((step, index) => (
            <div key={step.number}>
              {/* Step card */}
              <div className="relative bg-white rounded-lg shadow-sm border border-gray-200 p-4 pt-6">
                {/* Number badge */}
                <div 
                  className="absolute -top-3 -left-3 w-9 h-9 rounded-full flex items-center justify-center text-white text-base font-bold shadow-sm"
                  style={{ backgroundColor: step.color }}
                >
                  {step.number}
                </div>

                {/* Title */}
                <h3 
                  className="font-bold text-sm sm:text-base mb-2.5 leading-tight"
                  style={{ color: step.color }}
                >
                  {step.title}
                </h3>

                {/* Bullets */}
                <ul className="space-y-1.5">
                  {step.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start text-xs sm:text-sm text-gray-700 leading-snug font-medium">
                      <span 
                        className="inline-block w-1.5 h-1.5 rounded-full mt-1.5 mr-2 flex-shrink-0"
                        style={{ backgroundColor: step.color }}
                      ></span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Arrow between steps (except after last one) */}
              {index < steps.length - 1 && (
                <div className="flex justify-center py-2">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path 
                      d="M12 5v14m-6-6l6 6 6-6" 
                      stroke={step.color} 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                      opacity="0.5"
                    />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default EmailSpamDiagram;