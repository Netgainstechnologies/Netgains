# Currency System - Quick Reference Card

## 📦 Import Everything You Need

```tsx
import { 
  useCurrency,           // Hook for currency state
  CurrencyToggle,        // Toggle UI component
  PricingDisplay,        // Large price display
  PriceText,            // Inline price text
  PriceBadge,           // Small price badge
  PricingCard,          // Complete pricing card
  type PriceData        // TypeScript type
} from './components/pricing';
```

## 🎯 Basic Setup (3 Steps)

```tsx
// 1. Add hook
const { currency, setCurrency } = useCurrency();

// 2. Define prices
const prices: PriceData = { INR: 9999, USD: 149 };

// 3. Display
<CurrencyToggle currentCurrency={currency} onCurrencyChange={setCurrency} />
<PricingDisplay prices={prices} currency={currency} period="month" />
```

## 🔧 Common Use Cases

### Display Large Price
```tsx
<PricingDisplay
  prices={{ INR: 9999, USD: 149 }}
  currency={currency}
  period="month"
  size="lg"
/>
```

### Inline Price Mention
```tsx
<p>
  Plans start at <PriceText prices={{ INR: 9999, USD: 149 }} currency={currency} />
</p>
```

### Price Badge
```tsx
<PriceBadge prices={{ INR: 9999, USD: 149 }} currency={currency} />
```

### Complete Pricing Card
```tsx
<PricingCard
  title="Professional"
  prices={{ INR: 19999, USD: 299 }}
  currency={currency}
  period="month"
  features={['200K emails', 'Priority support']}
  highlighted={true}
  onCtaClick={() => navigate('/signup')}
/>
```

### Currency Toggle
```tsx
{/* Full version */}
<CurrencyToggle
  currentCurrency={currency}
  onCurrencyChange={setCurrency}
  showHelper={true}
/>

{/* Compact version */}
<CurrencyToggleCompact
  currentCurrency={currency}
  onCurrencyChange={setCurrency}
/>
```

## 🛠️ Direct Utility Functions

```tsx
import { formatPrice, formatPriceWithPeriod, getPriceForCurrency } from './utils/currency';

// Format a price
formatPrice(9999, 'INR')  // → ₹9,999
formatPrice(149, 'USD')   // → $149

// Format with period
formatPriceWithPeriod({ INR: 9999, USD: 149 }, 'INR', 'month')  // → ₹9,999 / month

// Get price for currency
getPriceForCurrency({ INR: 9999, USD: 149 }, 'USD')  // → 149
```

## 💾 PriceData Type

```tsx
interface PriceData {
  INR: number;  // Price in Indian Rupees
  USD: number;  // Price in US Dollars
}

// Example
const myPricing: PriceData = {
  INR: 9999,
  USD: 149
};
```

## 🎨 Component Props

### CurrencyToggle
```tsx
interface Props {
  currentCurrency: 'INR' | 'USD';
  onCurrencyChange: (currency: 'INR' | 'USD') => void;
  className?: string;
  showHelper?: boolean;  // Default: true
}
```

### PricingDisplay
```tsx
interface Props {
  prices: PriceData;
  currency: 'INR' | 'USD';
  period?: string;       // e.g., 'month', 'year'
  className?: string;
  size?: 'sm' | 'md' | 'lg';  // Default: 'md'
}
```

### PriceText
```tsx
interface Props {
  prices: PriceData;
  currency: 'INR' | 'USD';
  period?: string;
  className?: string;
}
```

### PricingCard
```tsx
interface Props {
  title: string;
  prices: PriceData;
  currency: 'INR' | 'USD';
  period?: string;
  features?: string[];
  highlighted?: boolean;
  ctaText?: string;
  onCtaClick?: () => void;
  className?: string;
}
```

## 🪝 useCurrency Hook

```tsx
const {
  currency,          // 'INR' | 'USD'
  setCurrency,       // (currency: 'INR' | 'USD') => void
  toggleCurrency,    // () => void
  isManualOverride,  // boolean
  currencySymbol,    // '₹' | '$'
  currencyLocale     // 'en-IN' | 'en-US'
} = useCurrency();
```

## 📊 Example Pricing Structure

```tsx
const PLANS = {
  starter: {
    name: 'Starter',
    prices: { INR: 9999, USD: 149 },
    features: ['50K emails', 'Basic support']
  },
  pro: {
    name: 'Professional',
    prices: { INR: 19999, USD: 299 },
    features: ['200K emails', 'Priority support']
  },
  enterprise: {
    name: 'Enterprise',
    prices: { INR: 49999, USD: 749 },
    features: ['1M+ emails', 'Dedicated manager']
  }
};

// Usage
<PricingCard {...PLANS.pro} currency={currency} />
```

## 📋 Quick Migration

### Before
```tsx
<div className="price">$149/month</div>
```

### After
```tsx
const prices: PriceData = { INR: 9999, USD: 149 };
<PriceText prices={prices} currency={currency} period="month" />
```

## ✅ Pre-Launch Checklist

- [ ] Import `useCurrency` hook
- [ ] Add `CurrencyToggle` component
- [ ] Convert prices to `PriceData` objects
- [ ] Replace hardcoded prices with components
- [ ] Test auto-detection (India vs non-India)
- [ ] Test manual toggle
- [ ] Test persistence (reload page)
- [ ] Verify formatting (₹9,999 vs $149)

## 🚨 Common Mistakes to Avoid

❌ **Don't**: Hardcode currency symbols
```tsx
<span>₹{amount}</span>  // Wrong!
```

✅ **Do**: Use components
```tsx
<PriceText prices={{ INR: 9999, USD: 149 }} currency={currency} />
```

❌ **Don't**: Convert currencies on client
```tsx
const usdPrice = inrPrice / 83;  // Wrong!
```

✅ **Do**: Define both values
```tsx
const prices: PriceData = { INR: 9999, USD: 149 };  // Correct!
```

❌ **Don't**: Forget to pass currency prop
```tsx
<PriceText prices={prices} />  // Won't work!
```

✅ **Do**: Always pass currency
```tsx
<PriceText prices={prices} currency={currency} />  // Correct!
```

## 🎯 One-Liner Examples

```tsx
// Inline price
<PriceText prices={{ INR: 9999, USD: 149 }} currency={currency} />

// Large display
<PricingDisplay prices={{ INR: 9999, USD: 149 }} currency={currency} period="month" size="lg" />

// Badge
<PriceBadge prices={{ INR: 75, USD: 1 }} currency={currency} />

// Direct format
{formatPrice(9999, 'INR')}  // ₹9,999
```

## 🔗 Quick Links

- Full docs: `/src/app/components/pricing/README.md`
- Migration: `/src/app/components/pricing/MIGRATION_GUIDE.md`
- Examples: `/src/app/components/pricing/CurrencyIntegrationGuide.tsx`
- Demo page: `/src/app/pages/PricingDemoPage.tsx`

## 💡 Pro Tips

1. Place `CurrencyToggle` prominently near prices
2. Always define both INR and USD values
3. Use `PricingDisplay` for hero prices
4. Use `PriceText` for inline mentions
5. Test with different timezones/VPN

---

**Need more help?** Check the full README or migration guide!
