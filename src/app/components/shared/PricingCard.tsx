import { Check } from "lucide-react";

interface PricingCardProps {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  accentColor?: string;
  ctaText?: string;
  onCtaClick?: () => void;
}

export function PricingCard({
  name,
  price,
  period = "/month",
  description,
  features,
  highlighted = false,
  accentColor = "#0060b4",
  ctaText = "Get Started",
  onCtaClick
}: PricingCardProps) {
  const bgColor = highlighted ? accentColor + "05" : "white";
  const borderColor = highlighted ? accentColor : "#e5e7eb";
  const borderWidth = highlighted ? "border-2" : "border";

  return (
    <div 
      className={`${borderWidth} rounded-2xl p-6 sm:p-8 transition-all duration-150 hover:shadow-xl ${highlighted ? 'shadow-lg' : 'shadow-md'}`}
      style={{ 
        backgroundColor: bgColor,
        borderColor: borderColor
      }}
    >
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          {name}
        </h3>
        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
          {description}
        </p>
      </div>

      {/* Price */}
      <div className="mb-6">
        <div className="flex items-baseline gap-1">
          <span className="text-4xl sm:text-5xl font-bold text-gray-900">
            {price}
          </span>
          {period && (
            <span className="text-base sm:text-lg text-gray-600">
              {period}
            </span>
          )}
        </div>
      </div>

      {/* CTA Button */}
      <button
        onClick={onCtaClick}
        className="w-full py-3 sm:py-4 rounded-lg font-medium transition-all duration-150 hover:opacity-90 text-white mb-6"
        style={{ backgroundColor: accentColor }}
      >
        {ctaText}
      </button>

      {/* Features */}
      <ul className="space-y-3">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <Check 
              className="w-5 h-5 shrink-0 mt-0.5" 
              style={{ color: accentColor }}
              aria-hidden="true"
            />
            <span className="text-sm sm:text-base text-gray-700 leading-relaxed">
              {feature}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
