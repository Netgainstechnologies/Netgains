/**
 * Currency Detection and Formatting Utilities
 * Handles automatic currency detection with manual override for NetGains pricing
 */

export type Currency = 'INR' | 'USD';

export interface CurrencyConfig {
  code: Currency;
  symbol: string;
  locale: string;
}

export interface PriceData {
  INR: number;
  USD: number;
}

const CURRENCY_CONFIGS: Record<Currency, CurrencyConfig> = {
  INR: {
    code: 'INR',
    symbol: '₹',
    locale: 'en-IN'
  },
  USD: {
    code: 'USD',
    symbol: '$',
    locale: 'en-US'
  }
};

const STORAGE_KEY = 'netgains_selected_currency';

/**
 * Detects user's country and returns appropriate currency
 * Uses multiple detection methods in order of reliability:
 * 1. localStorage (manual override)
 * 2. Geo headers from CDN/middleware (if available)
 * 3. Timezone-based detection
 * 4. Fallback to USD
 */
export function detectCurrency(): Currency {
  // First check if user has manually selected a currency
  if (typeof window !== 'undefined') {
    const savedCurrency = localStorage.getItem(STORAGE_KEY);
    if (savedCurrency === 'INR' || savedCurrency === 'USD') {
      return savedCurrency;
    }
  }

  // Check for geo headers (these would be set by your CDN/middleware)
  // Common header names: CF-IPCountry (Cloudflare), X-Country-Code, etc.
  if (typeof window !== 'undefined') {
    const metaCountry = document.querySelector('meta[name="user-country"]');
    const countryCode = metaCountry?.getAttribute('content');
    
    if (countryCode === 'IN') {
      return 'INR';
    }
  }

  // Fallback to timezone-based detection
  try {
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (timezone.includes('Asia/Kolkata') || timezone.includes('Asia/Calcutta')) {
      return 'INR';
    }
  } catch (error) {
    console.warn('Timezone detection failed:', error);
  }

  // Default fallback
  return 'USD';
}

/**
 * Saves user's currency preference to localStorage
 */
export function saveCurrencyPreference(currency: Currency): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, currency);
  }
}

/**
 * Clears saved currency preference (reverts to auto-detection)
 */
export function clearCurrencyPreference(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEY);
  }
}

/**
 * Checks if user has manually overridden currency
 */
export function hasManualCurrencyOverride(): boolean {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(STORAGE_KEY) !== null;
  }
  return false;
}

/**
 * Gets currency configuration
 */
export function getCurrencyConfig(currency: Currency): CurrencyConfig {
  return CURRENCY_CONFIGS[currency];
}

/**
 * Formats a price according to currency locale
 * @param amount - The numeric amount in the specified currency
 * @param currency - The currency code (INR or USD)
 * @param options - Additional Intl.NumberFormat options
 */
export function formatPrice(
  amount: number,
  currency: Currency,
  options?: Partial<Intl.NumberFormatOptions>
): string {
  const config = getCurrencyConfig(currency);
  
  const formatter = new Intl.NumberFormat(config.locale, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
    ...options
  });

  return formatter.format(amount);
}

/**
 * Formats a price with custom display options
 * @param amount - The numeric amount
 * @param currency - The currency code
 * @param showSymbol - Whether to show currency symbol (default: true)
 */
export function formatPriceCustom(
  amount: number,
  currency: Currency,
  showSymbol: boolean = true
): string {
  const config = getCurrencyConfig(currency);
  
  const formatter = new Intl.NumberFormat(config.locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  });

  const formattedNumber = formatter.format(amount);
  
  if (showSymbol) {
    return `${config.symbol}${formattedNumber}`;
  }
  
  return formattedNumber;
}

/**
 * Gets the appropriate price for the current currency
 * @param prices - Object containing both INR and USD prices
 * @param currency - The currency to use
 */
export function getPriceForCurrency(prices: PriceData, currency: Currency): number {
  return prices[currency];
}

/**
 * Formats a complete price string with period
 * @param prices - Object containing both INR and USD prices
 * @param currency - The currency to use
 * @param period - The billing period (e.g., 'month', 'year')
 */
export function formatPriceWithPeriod(
  prices: PriceData,
  currency: Currency,
  period: string = 'month'
): string {
  const amount = getPriceForCurrency(prices, currency);
  const formatted = formatPrice(amount, currency);
  return `${formatted} / ${period}`;
}

/**
 * Utility to check if we're in a browser environment
 */
export function isBrowser(): boolean {
  return typeof window !== 'undefined';
}
