import { ArrowRight, Mail, MousePointerClick, CheckCircle, Users, Monitor, FileCheck } from 'lucide-react';

interface FlowCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  description: string;
  bgColor: string;
  iconColor: string;
}

function FlowCard({ icon, title, subtitle, description, bgColor, iconColor }: FlowCardProps) {
  return (
    <div className={`${bgColor} rounded-3xl p-5 shadow-md flex flex-col items-center text-center w-full max-w-[200px] lg:w-[144px] lg:max-w-[144px] min-h-[230px]`}>
      <div className="bg-white rounded-2xl p-4 shadow-sm mb-3 flex-shrink-0">
        <div className={iconColor}>
          {icon}
        </div>
      </div>
      <h3 className="font-bold text-gray-900 mb-1 text-base">
        {title}
      </h3>
      {subtitle && (
        <p className="font-bold text-gray-900 text-sm mb-1">
          {subtitle}
        </p>
      )}
      <p className="text-gray-700 text-sm leading-snug">
        {description}
      </p>
    </div>
  );
}

export function DoubleOptInInfographic() {
  const flowCards = [
    {
      icon: <Monitor size={32} className="stroke-pink-500" strokeWidth={2} />,
      title: 'Signup Form',
      description: 'User fills out a form with their name and email address on your website.',
      bgColor: 'bg-pink-50',
      iconColor: 'text-pink-500',
    },
    {
      icon: <Mail size={32} className="stroke-purple-500" strokeWidth={2} />,
      title: 'Thank You Page',
      subtitle: '(Optional)',
      description: 'User is thanked and told to check their inbox for a confirmation email.',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-500',
    },
    {
      icon: <CheckCircle size={32} className="stroke-blue-500" strokeWidth={2} />,
      title: 'Confirmation Email',
      description: 'Email is sent with a verification link for the user to confirm their subscription.',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-500',
    },
    {
      icon: <FileCheck size={32} className="stroke-teal-500" strokeWidth={2} />,
      title: 'Confirmation Page',
      description: 'User clicks the link in the email and is confirmed as a subscriber.',
      bgColor: 'bg-teal-50',
      iconColor: 'text-teal-500',
    },
  ];

  return (
    <div className="w-full bg-white py-8 px-4">
      {/* Desktop Layout */}
      <div className="hidden lg:block">
        <div className="w-full max-w-[90%] sm:max-w-[600px] lg:max-w-[720px] bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 lg:p-12 mx-auto" style={{ boxShadow: '0 20px 60px -12px rgba(0, 0, 0, 0.15)' }}>
          {/* Header */}
          <div className="text-center mb-8 sm:mb-10 lg:mb-14">
            
            <div className="inline-block">
              <p className="text-gray-700 bg-gradient-to-r from-blue-50 to-purple-50 px-4 sm:px-6 py-2 rounded-full border border-blue-100 text-base sm:text-lg lg:text-xl">
                The <span className="font-bold text-blue-600">Double Opt-in</span> Process
              </p>
            </div>
          </div>

          {/* Flow Cards Section */}
          <div className="mb-10 sm:mb-12 lg:mb-16">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-2 mb-6 sm:mb-8 lg:mb-10">
              {flowCards.map((card, index) => (
                <div key={index} className="flex flex-col sm:flex-row items-center w-full sm:w-auto">
                  <div className="w-full sm:w-[120px] md:w-[144px]">
                    <FlowCard {...card} />
                  </div>
                  {index < flowCards.length - 1 && (
                    <div className="my-3 sm:my-0 sm:mx-2 rotate-90 sm:rotate-0">
                      <ArrowRight size={24} className="text-gray-600" strokeWidth={2.5} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Footer Note */}
          <div className="text-center mt-6 sm:mt-8 lg:mt-10 pt-6 sm:pt-8 border-t border-gray-100">
            <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed text-sm sm:text-base px-2">
              Unlike single opt-in, double opt-in includes an extra confirmation step that ensures the user is real and genuinely interested in your emails.
            </p>
          </div>
        </div>
      </div>

      {/* Mobile/Tablet Layout */}
      <div className="lg:hidden max-w-md mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6" style={{ boxShadow: '0 10px 40px -8px rgba(0, 0, 0, 0.15)' }}>
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="font-bold mb-3 text-gray-900 text-2xl leading-tight">
              Improving Your Sender Reputation to Boost Email Deliverability
            </h2>
            <div className="inline-block">
              <p className="text-gray-700 bg-gradient-to-r from-blue-50 to-purple-50 px-4 py-2 rounded-full border border-blue-100 text-sm">
                The <span className="font-bold text-blue-600">Double Opt-in</span> Process
              </p>
            </div>
          </div>

          {/* Flow Cards Section - Vertical */}
          <div className="mb-8">
            <div className="space-y-3">
              {flowCards.map((card, index) => (
                <div key={index}>
                  <FlowCard {...card} />
                  {index < flowCards.length - 1 && (
                    <div className="flex justify-center py-2">
                      <svg width="24" height="32" viewBox="0 0 24 32" fill="none">
                        <path d="M12 0 L12 27 M7 22 L12 27 L17 22" stroke="#D1D5DB" strokeWidth="2.5" fill="none" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Footer Note */}
          <div className="text-center pt-6 border-t border-gray-100">
            <p className="text-gray-600 leading-relaxed text-sm">
              Unlike single opt-in, double opt-in includes an extra confirmation step that ensures the user is real and genuinely interested in your emails.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
