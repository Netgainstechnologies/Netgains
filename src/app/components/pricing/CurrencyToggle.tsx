/**
 * Currency Toggle Component
 * Allows users to manually switch between INR and USD
 */

import { Currency } from '../../utils/currency';

interface CurrencyToggleProps {
  currentCurrency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  className?: string;
  showHelper?: boolean;
}

export function CurrencyToggle({ 
  currentCurrency, 
  onCurrencyChange, 
  className = '',
  showHelper = true 
}: CurrencyToggleProps) {
  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      {/* Toggle Switch */}
      <div className="inline-flex items-center gap-1 bg-gray-100 rounded-lg p-1 border border-gray-200">
        <button
          onClick={() => onCurrencyChange('INR')}
          className={`
            px-4 py-2 rounded-md text-sm font-medium transition-all duration-200
            ${currentCurrency === 'INR' 
              ? 'bg-white text-[#0060b4] shadow-sm border border-gray-200' 
              : 'text-gray-600 hover:text-gray-900'
            }
          `}
          aria-pressed={currentCurrency === 'INR'}
          aria-label="Switch to Indian Rupees"
        >
          ₹ INR
        </button>
        <button
          onClick={() => onCurrencyChange('USD')}
          className={`
            px-4 py-2 rounded-md text-sm font-medium transition-all duration-200
            ${currentCurrency === 'USD' 
              ? 'bg-white text-[#0060b4] shadow-sm border border-gray-200' 
              : 'text-gray-600 hover:text-gray-900'
            }
          `}
          aria-pressed={currentCurrency === 'USD'}
          aria-label="Switch to US Dollars"
        >
          $ USD
        </button>
      </div>

      {/* Helper Text */}
      {showHelper && (
        <p className="text-xs text-gray-500 text-center max-w-xs">
          Currency is auto-selected based on your location. You can change it anytime.
        </p>
      )}
    </div>
  );
}

/**
 * Compact Currency Toggle (minimal version without helper text)
 */
export function CurrencyToggleCompact({ 
  currentCurrency, 
  onCurrencyChange, 
  className = '' 
}: Omit<CurrencyToggleProps, 'showHelper'>) {
  return (
    <div className={`inline-flex items-center gap-1 bg-gray-100 rounded-lg p-1 border border-gray-200 ${className}`}>
      <button
        onClick={() => onCurrencyChange('INR')}
        className={`
          px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200
          ${currentCurrency === 'INR' 
            ? 'bg-white text-[#0060b4] shadow-sm border border-gray-200' 
            : 'text-gray-600 hover:text-gray-900'
          }
        `}
        aria-pressed={currentCurrency === 'INR'}
        aria-label="Switch to Indian Rupees"
      >
        ₹ INR
      </button>
      <button
        onClick={() => onCurrencyChange('USD')}
        className={`
          px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200
          ${currentCurrency === 'USD' 
            ? 'bg-white text-[#0060b4] shadow-sm border border-gray-200' 
            : 'text-gray-600 hover:text-gray-900'
          }
        `}
        aria-pressed={currentCurrency === 'USD'}
        aria-label="Switch to US Dollars"
      >
        $ USD
      </button>
    </div>
  );
}
