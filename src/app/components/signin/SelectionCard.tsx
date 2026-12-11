import { Check, LucideIcon } from 'lucide-react';
import { SignInButton } from './SignInButton';

interface SelectionCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  primaryButton: {
    text: string;
    icon?: LucideIcon;
    onClick: () => void;
  };
  secondaryButton?: {
    text: string;
    onClick: () => void;
  };
  tertiaryButton?: {
    text: string;
    onClick: () => void;
  };
  badge?: string;
  highlighted?: boolean;
}

export function SelectionCard({
  icon: Icon,
  title,
  description,
  features,
  primaryButton,
  secondaryButton,
  tertiaryButton,
  badge,
  highlighted = false
}: SelectionCardProps) {
  return (
    <div
      className={`relative bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-7 shadow-lg hover:shadow-xl transition-all ${
        highlighted ? 'border-2 border-[#0061bb]' : 'border border-gray-200'
      }`}
    >
      {/* Badge */}
      {badge && (
        <div className="absolute top-4 right-4 sm:top-5 sm:right-5">
          <span className="bg-[#0061bb] text-white text-xs font-bold px-2.5 py-1 sm:px-3 sm:py-1 rounded-full">
            {badge}
          </span>
        </div>
      )}

      {/* Icon */}
      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-4 sm:mb-5">
        <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#0061bb]" />
      </div>

      {/* Title */}
      <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2 sm:mb-2.5">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-5 leading-relaxed">
        {description}
      </p>

      {/* Features */}
      <ul className="space-y-2 sm:space-y-2.5 mb-5 sm:mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2 sm:gap-2.5">
            <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <Check className="w-3 h-3 text-green-600" />
            </div>
            <span className="text-gray-700 text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      {/* Buttons */}
      <div className="space-y-2 sm:space-y-2.5">
        <SignInButton
          variant="primary"
          icon={primaryButton.icon}
          onClick={primaryButton.onClick}
          fullWidth
        >
          {primaryButton.text}
        </SignInButton>

        {secondaryButton && (
          <SignInButton
            variant="outline"
            onClick={secondaryButton.onClick}
            fullWidth
          >
            {secondaryButton.text}
          </SignInButton>
        )}

        {tertiaryButton && (
          <div className="relative mt-4 pt-4 border-t-2 border-gray-200">
            <button
              onClick={tertiaryButton.onClick}
              className="w-full bg-[#cf8c4d] hover:bg-[#d69c66] text-white font-semibold py-3.5 sm:py-4 px-4 rounded-lg transition-all duration-300 shadow-md hover:shadow-xl flex items-center justify-center gap-2 group"
            >
              <span className="text-sm sm:text-base">{tertiaryButton.text}</span>
              <svg 
                className="w-4 h-4 sm:w-5 sm:h-5 transform group-hover:translate-x-1 transition-transform" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}