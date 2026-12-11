# Currency Switching System - Documentation

## Overview

A production-ready automatic currency switching system with manual override for NetGains B2B SaaS pricing. Supports INR (₹) and USD ($) with proper locale-based formatting and persistent user preferences.

## Features

✅ **Automatic Currency Detection**
- Detects user's country using timezone, geo headers, or IP-based detection
- Defaults to INR for India (IN), USD for all other countries
- Graceful fallback to USD if detection fails

✅ **Manual Override**
- Currency toggle component for user preference
- Persists selection in localStorage
- Maintains preference across page reloads and sessions

✅ **Proper Formatting**
- Uses `Intl.NumberFormat` for locale-aware formatting
- INR: ₹9,999 (Indian number format, locale: en-IN)
- USD: $149 (International format, locale: en-US)

✅ **No Client-Side Conversion**
- Predefined INR and USD values
- No exchange rate calculations on the client
- Full control over pricing in both currencies

## File Structure

```
/src/app/
├── utils/
│   ├── currency.ts          # Core utility functions
│   └── useCurrency.ts       # React hook for currency management
└── components/
    └── pricing/
        ├── CurrencyToggle.tsx           # Currency toggle UI component
        ├── PricingDisplay.tsx           # Pricing display components
        ├── PricingSection.tsx           # Complete pricing section example
        ├── CurrencyIntegrationGuide.tsx # Integration examples & guide
        └── README.md                    # This file
```

## Quick Start

### 1. Basic Usage in a Component

```tsx
import { useCurrency } from '../../utils/useCurrency';
import { CurrencyToggle } from './CurrencyToggle';
import { PricingDisplay } from './PricingDisplay';
import { PriceData } from '../../utils/currency';

function MyPricingPage() {
  const { currency, setCurrency } = useCurrency();

  const prices: PriceData = {
    INR: 9999,
    USD: 149
  };

  return (
    <div>
      {/* Currency Toggle */}
      <CurrencyToggle
        currentCurrency={currency}
        onCurrencyChange={setCurrency}
        showHelper={true}
      />

      {/* Display Price */}
      <PricingDisplay
        prices={prices}
        currency={currency}
        period="month"
        size="lg"
      />
    </div>
  );
}
```

### 2. Using Utility Functions Directly

```tsx
import { formatPrice, formatPriceWithPeriod, getPriceForCurrency } from '../../utils/currency';

// Format a price
const formatted = formatPrice(9999, 'INR');
// Output: ₹9,999

// Format with period
const withPeriod = formatPriceWithPeriod({ INR: 9999, USD: 149 }, 'INR', 'month');
// Output: ₹9,999 / month

// Get price for specific currency
const amount = getPriceForCurrency({ INR: 9999, USD: 149 }, 'USD');
// Output: 149
```

### 3. Inline Price Display

```tsx
import { PriceText } from './PricingDisplay';

<p>
  Our starter plan costs <PriceText prices={{ INR: 9999, USD: 149 }} currency={currency} />
</p>
```

## Core Components

### useCurrency Hook

Main hook for managing currency state throughout your application.

```tsx
const {
  currency,          // Current currency: 'INR' | 'USD'
  setCurrency,       // Function to set currency
  toggleCurrency,    // Toggle between INR and USD
  isManualOverride,  // Whether user has manually selected currency
  currencySymbol,    // Current currency symbol: '₹' or '$'
  currencyLocale     // Current locale: 'en-IN' or 'en-US'
} = useCurrency();
```

### CurrencyToggle

Toggle switch component for currency selection.

**Props:**
- `currentCurrency`: Current currency ('INR' | 'USD')
- `onCurrencyChange`: Callback when currency changes
- `className?`: Optional CSS classes
- `showHelper?`: Show helper text (default: true)

**Variants:**
- `<CurrencyToggle />` - Full version with helper text
- `<CurrencyToggleCompact />` - Minimal version without helper text

### PricingDisplay

Main component for displaying formatted prices.

**Props:**
- `prices`: PriceData object with INR and USD values
- `currency`: Current currency
- `period?`: Billing period (e.g., 'month', 'year')
- `size?`: Display size ('sm' | 'md' | 'lg')
- `className?`: Optional CSS classes

### PriceText

Inline text component for prices.

```tsx
<PriceText 
  prices={{ INR: 9999, USD: 149 }} 
  currency={currency} 
  period="month"
  className="font-semibold"
/>
```

### PricingCard

Complete pricing card component with features list and CTA.

**Props:**
- `title`: Plan name
- `prices`: PriceData object
- `currency`: Current currency
- `period?`: Billing period
- `features?`: Array of feature strings
- `highlighted?`: Highlight this card
- `ctaText?`: CTA button text
- `onCtaClick?`: CTA click handler

## Data Types

### PriceData

```typescript
interface PriceData {
  INR: number;  // Price in Indian Rupees
  USD: number;  // Price in US Dollars
}
```

**Example:**
```typescript
const planPrices: PriceData = {
  INR: 9999,    // ₹9,999
  USD: 149      // $149
};
```

### Currency

```typescript
type Currency = 'INR' | 'USD';
```

## Utility Functions

### detectCurrency()

Automatically detects user's currency based on:
1. localStorage (manual override)
2. Geo headers from CDN/middleware
3. Timezone-based detection
4. Fallback to USD

```typescript
const currency = detectCurrency(); // Returns 'INR' | 'USD'
```

### formatPrice(amount, currency, options?)

Formats a price with proper locale and currency symbol.

```typescript
formatPrice(9999, 'INR')    // ₹9,999
formatPrice(149, 'USD')     // $149
```

### formatPriceWithPeriod(prices, currency, period)

Formats price with billing period.

```typescript
formatPriceWithPeriod({ INR: 9999, USD: 149 }, 'INR', 'month')
// Output: ₹9,999 / month
```

### getPriceForCurrency(prices, currency)

Gets the price value for a specific currency.

```typescript
getPriceForCurrency({ INR: 9999, USD: 149 }, 'USD') // Returns: 149
```

### saveCurrencyPreference(currency)

Saves user's currency preference to localStorage.

```typescript
saveCurrencyPreference('INR');
```

### hasManualCurrencyOverride()

Checks if user has manually selected a currency.

```typescript
if (hasManualCurrencyOverride()) {
  console.log('User preference exists');
}
```

## Advanced Usage

### Custom Geo Detection

To use CDN/middleware geo headers, add a meta tag:

```html
<!-- Set by your backend/middleware -->
<meta name="user-country" content="IN" />
```

The `detectCurrency()` function will automatically read this.

### Custom Number Formatting

Pass custom Intl.NumberFormat options:

```typescript
formatPrice(9999, 'INR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
}); // ₹9,999.00
```

### Pricing Table Example

```tsx
const plans = [
  { volume: '50K emails', prices: { INR: 9999, USD: 149 } },
  { volume: '100K emails', prices: { INR: 16999, USD: 249 } },
  { volume: '500K emails', prices: { INR: 49999, USD: 749 } }
];

{plans.map(plan => (
  <tr key={plan.volume}>
    <td>{plan.volume}</td>
    <td>
      <PriceText prices={plan.prices} currency={currency} />
    </td>
  </tr>
))}
```

## Integration Checklist

Before deploying:

- [ ] Import `useCurrency` hook in your pricing components
- [ ] Add `CurrencyToggle` component to pricing sections
- [ ] Define all prices as `PriceData` objects with INR and USD values
- [ ] Replace hardcoded prices with `PricingDisplay` or `PriceText` components
- [ ] Test currency detection for both Indian and non-Indian users
- [ ] Test manual currency switching
- [ ] Verify persistence across page reloads
- [ ] Check number formatting for both currencies
- [ ] Test with VPN/different timezones
- [ ] Verify helper text displays correctly

## Examples

See `/src/app/components/pricing/CurrencyIntegrationGuide.tsx` for comprehensive examples including:
- Currency toggle variations
- Pricing display sizes
- Inline price text
- Pricing tables
- Complete pricing sections

## Best Practices

1. **Always use PriceData objects**: Never hardcode prices directly in JSX
2. **Use appropriate components**: 
   - `PricingDisplay` for large hero prices
   - `PriceText` for inline mentions
   - `PriceBadge` for small badges
3. **Show currency toggle prominently**: Place it near pricing information
4. **Keep helper text visible**: Helps users understand auto-detection
5. **Test both currencies**: Ensure all prices are defined for both INR and USD
6. **Persist user preference**: The system handles this automatically

## Troubleshooting

**Currency not detected correctly?**
- Check timezone settings
- Verify geo headers are being set
- Check browser console for errors
- Test `detectCurrency()` function directly

**Prices not formatting correctly?**
- Verify you're passing PriceData objects
- Check currency prop is being passed correctly
- Ensure both INR and USD values are defined

**Toggle not working?**
- Verify `setCurrency` callback is connected
- Check browser localStorage is accessible
- Ensure component is receiving currency prop

**Preference not persisting?**
- Check localStorage is not disabled
- Verify STORAGE_KEY is consistent
- Check for localStorage quota errors

## Support

For issues or questions, contact the development team or open an issue in the repository.
