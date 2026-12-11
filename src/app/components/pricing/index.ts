/**
 * Pricing System - Public API
 * Clean exports for currency switching and pricing display
 */

// Core utilities
export { 
  detectCurrency,
  saveCurrencyPreference,
  clearCurrencyPreference,
  hasManualCurrencyOverride,
  getCurrencyConfig,
  formatPrice,
  formatPriceCustom,
  formatPriceWithPeriod,
  getPriceForCurrency,
  isBrowser
} from '../../utils/currency';

export type { Currency, CurrencyConfig, PriceData } from '../../utils/currency';

// React hook
export { useCurrency } from '../../utils/useCurrency';

// UI Components
export { CurrencyToggle, CurrencyToggleCompact } from './CurrencyToggle';
export { 
  PricingDisplay, 
  PriceText, 
  PriceBadge,
  PricingCard 
} from './PricingDisplay';

// Complete sections (optional)
export { PricingSection, PricingSectionCompact } from './PricingSection';
export { CurrencyIntegrationGuide } from './CurrencyIntegrationGuide';
