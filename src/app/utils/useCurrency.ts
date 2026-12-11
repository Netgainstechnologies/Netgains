/**
 * React Hook for Currency Management
 * Provides currency state and toggle functionality with persistence
 */

import { useState, useEffect } from 'react';
import { 
  Currency, 
  detectCurrency, 
  saveCurrencyPreference, 
  hasManualCurrencyOverride,
  getCurrencyConfig
} from './currency';

interface UseCurrencyReturn {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  toggleCurrency: () => void;
  isManualOverride: boolean;
  currencySymbol: string;
  currencyLocale: string;
}

/**
 * Custom hook for managing currency state across the application
 * Handles auto-detection, manual override, and persistence
 */
export function useCurrency(): UseCurrencyReturn {
  const [currency, setCurrencyState] = useState<Currency>('USD');
  const [isManualOverride, setIsManualOverride] = useState(false);

  // Initialize currency on mount
  useEffect(() => {
    const detectedCurrency = detectCurrency();
    setCurrencyState(detectedCurrency);
    setIsManualOverride(hasManualCurrencyOverride());
  }, []);

  // Set currency with persistence
  const setCurrency = (newCurrency: Currency) => {
    setCurrencyState(newCurrency);
    saveCurrencyPreference(newCurrency);
    setIsManualOverride(true);
  };

  // Toggle between INR and USD
  const toggleCurrency = () => {
    const newCurrency = currency === 'INR' ? 'USD' : 'INR';
    setCurrency(newCurrency);
  };

  const config = getCurrencyConfig(currency);

  return {
    currency,
    setCurrency,
    toggleCurrency,
    isManualOverride,
    currencySymbol: config.symbol,
    currencyLocale: config.locale
  };
}
