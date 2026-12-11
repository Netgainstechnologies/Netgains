/**
 * Pricing Display Components
 * Production-ready components for displaying prices with proper formatting
 */

import { Currency, PriceData, formatPrice, getPriceForCurrency, formatPriceWithPeriod } from '../../utils/currency';

interface PricingDisplayProps {
  prices: PriceData;
  currency: Currency;
  period?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Main pricing display component
 * Shows formatted price for the selected currency
 */
export function PricingDisplay({ 
  prices, 
  currency, 
  period, 
  className = '',
  size = 'md'
}: PricingDisplayProps) {
  const amount = getPriceForCurrency(prices, currency);
  const formatted = formatPrice(amount, currency);

  const sizeClasses = {
    sm: 'text-xl',
    md: 'text-3xl',
    lg: 'text-4xl md:text-5xl'
  };

  return (
    <div className={`flex items-baseline gap-2 ${className}`}>
      <span className={`font-bold ${sizeClasses[size]}`}>
        {formatted}
      </span>
      {period && (
        <span className="text-gray-600">
          / {period}
        </span>
      )}
    </div>
  );
}

/**
 * Simple price text (inline usage)
 */
export function PriceText({ 
  prices, 
  currency, 
  period,
  className = '' 
}: PricingDisplayProps) {
  if (period) {
    return (
      <span className={className}>
        {formatPriceWithPeriod(prices, currency, period)}
      </span>
    );
  }
  
  const amount = getPriceForCurrency(prices, currency);
  return (
    <span className={className}>
      {formatPrice(amount, currency)}
    </span>
  );
}

interface PricingCardProps {
  title: string;
  prices: PriceData;
  currency: Currency;
  period?: string;
  features?: string[];
  highlighted?: boolean;
  ctaText?: string;
  onCtaClick?: () => void;
  className?: string;
}

/**
 * Complete pricing card component
 * Includes title, price, features list, and CTA button
 */
export function PricingCard({
  title,
  prices,
  currency,
  period = 'month',
  features = [],
  highlighted = false,
  ctaText = 'Get Started',
  onCtaClick,
  className = ''
}: PricingCardProps) {
  return (
    <div 
      className={`
        relative rounded-xl p-6 border-2 transition-all
        ${highlighted 
          ? 'border-[#0060b4] bg-[#0060b4] text-white shadow-lg' 
          : 'border-gray-200 bg-white hover:border-[#0060b4] hover:shadow-md'
        }
        ${className}
      `}
    >
      {highlighted && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#F9B21D] text-white px-3 py-1 rounded-full text-xs font-medium">
          Most Popular
        </div>
      )}

      <h3 className={`mb-4 ${highlighted ? 'text-white' : 'text-gray-900'}`}>
        {title}
      </h3>

      <PricingDisplay
        prices={prices}
        currency={currency}
        period={period}
        className={`mb-6 ${highlighted ? 'text-white' : 'text-gray-900'}`}
        size="lg"
      />

      {features.length > 0 && (
        <ul className="space-y-3 mb-6">
          {features.map((feature, index) => (
            <li 
              key={index} 
              className={`flex items-start gap-2 text-sm ${highlighted ? 'text-white/90' : 'text-gray-600'}`}
            >
              <svg 
                className={`w-5 h-5 flex-shrink-0 mt-0.5 ${highlighted ? 'text-white' : 'text-[#089949]'}`} 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      )}

      <button
        onClick={onCtaClick}
        className={`
          w-full py-3 px-6 rounded-lg font-medium transition-all
          ${highlighted
            ? 'bg-white text-[#0060b4] hover:bg-gray-100'
            : 'bg-[#0060b4] text-white hover:bg-[#0060b4]/90'
          }
        `}
      >
        {ctaText}
      </button>
    </div>
  );
}

/**
 * Minimal price badge (for inline display)
 */
export function PriceBadge({ 
  prices, 
  currency,
  className = '' 
}: Omit<PricingDisplayProps, 'period' | 'size'>) {
  const amount = getPriceForCurrency(prices, currency);
  const formatted = formatPrice(amount, currency);

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full bg-[#0060b4]/10 text-[#0060b4] font-medium text-sm ${className}`}>
      {formatted}
    </span>
  );
}
