# Migration Guide: Adding Currency Switching to Existing Components

## Overview

This guide shows you how to add currency switching to your existing pricing displays in the NetGains website.

## Prerequisites

All currency system files are already created:
- ✅ `/src/app/utils/currency.ts` - Core utilities
- ✅ `/src/app/utils/useCurrency.ts` - React hook
- ✅ `/src/app/components/pricing/CurrencyToggle.tsx` - Toggle UI
- ✅ `/src/app/components/pricing/PricingDisplay.tsx` - Display components
- ✅ `/src/app/components/pricing/index.ts` - Clean exports

## Migration Steps

### Step 1: Import the Required Modules

At the top of your pricing component, add:

```tsx
import { useCurrency } from '../utils/useCurrency';
import { CurrencyToggle } from '../components/pricing/CurrencyToggle';
import { PriceText, PricingDisplay } from '../components/pricing/PricingDisplay';
import { PriceData } from '../utils/currency';
```

Or use the barrel export:

```tsx
import { 
  useCurrency, 
  CurrencyToggle, 
  PriceText, 
  PricingDisplay,
  type PriceData 
} from '../components/pricing';
```

### Step 2: Add Currency Hook to Your Component

```tsx
export function MyPricingComponent() {
  // Add this hook
  const { currency, setCurrency } = useCurrency();
  
  // ... rest of your component
}
```

### Step 3: Define Your Prices as PriceData Objects

**Before:**
```tsx
const starterPrice = "$149/month";
const proPrice = "₹19,999/month";
```

**After:**
```tsx
const starterPrice: PriceData = {
  INR: 9999,
  USD: 149
};

const proPrice: PriceData = {
  INR: 19999,
  USD: 299
};
```

### Step 4: Replace Hardcoded Price Displays

**Before:**
```tsx
<div className="text-4xl font-bold">
  $149 <span className="text-sm">/month</span>
</div>
```

**After:**
```tsx
<PricingDisplay
  prices={starterPrice}
  currency={currency}
  period="month"
  size="lg"
/>
```

**Or for inline text:**

**Before:**
```tsx
<p>Our starter plan costs $149 per month</p>
```

**After:**
```tsx
<p>
  Our starter plan costs{' '}
  <PriceText prices={starterPrice} currency={currency} period="month" />
</p>
```

### Step 5: Add Currency Toggle to Your UI

Add the toggle component where users can see it (typically near pricing cards):

```tsx
<div className="text-center mb-8">
  <CurrencyToggle
    currentCurrency={currency}
    onCurrencyChange={setCurrency}
    showHelper={true}
  />
</div>
```

## Complete Example: Before & After

### Before (Hardcoded Pricing)

```tsx
export function OldPricingSection() {
  return (
    <div className="pricing-section">
      <h2>Our Pricing</h2>
      
      <div className="pricing-card">
        <h3>Starter</h3>
        <div className="price">
          <span className="amount">$149</span>
          <span className="period">/month</span>
        </div>
        <ul>
          <li>50,000 emails</li>
          <li>Email support</li>
        </ul>
      </div>

      <div className="pricing-card">
        <h3>Professional</h3>
        <div className="price">
          <span className="amount">$299</span>
          <span className="period">/month</span>
        </div>
        <ul>
          <li>200,000 emails</li>
          <li>Priority support</li>
        </ul>
      </div>
    </div>
  );
}
```

### After (With Currency Switching)

```tsx
import { useCurrency, CurrencyToggle, PricingCard, type PriceData } from '../components/pricing';

// Define pricing data
const PLANS = [
  {
    name: 'Starter',
    prices: { INR: 9999, USD: 149 } as PriceData,
    features: ['50,000 emails', 'Email support']
  },
  {
    name: 'Professional',
    prices: { INR: 19999, USD: 299 } as PriceData,
    features: ['200,000 emails', 'Priority support']
  }
];

export function NewPricingSection() {
  const { currency, setCurrency } = useCurrency();

  return (
    <div className="pricing-section">
      <h2>Our Pricing</h2>
      
      {/* Add currency toggle */}
      <div className="mb-8 text-center">
        <CurrencyToggle
          currentCurrency={currency}
          onCurrencyChange={setCurrency}
          showHelper={true}
        />
      </div>

      {/* Use PricingCard component */}
      <div className="grid grid-cols-2 gap-6">
        {PLANS.map(plan => (
          <PricingCard
            key={plan.name}
            title={plan.name}
            prices={plan.prices}
            currency={currency}
            period="month"
            features={plan.features}
          />
        ))}
      </div>
    </div>
  );
}
```

## Common Migration Patterns

### Pattern 1: Inline Price Mention

**Before:**
```tsx
<p>Starting at just $149/month</p>
```

**After:**
```tsx
const basePrice: PriceData = { INR: 9999, USD: 149 };

<p>
  Starting at just{' '}
  <PriceText prices={basePrice} currency={currency} period="month" className="font-semibold" />
</p>
```

### Pattern 2: Price in Table

**Before:**
```tsx
<table>
  <tr>
    <td>Starter Plan</td>
    <td>$149/month</td>
  </tr>
</table>
```

**After:**
```tsx
const starterPrice: PriceData = { INR: 9999, USD: 149 };

<table>
  <tr>
    <td>Starter Plan</td>
    <td>
      <PriceText prices={starterPrice} currency={currency} period="month" />
    </td>
  </tr>
</table>
```

### Pattern 3: Feature Comparison with Prices

**Before:**
```tsx
<div className="feature-row">
  <span>50K emails/month</span>
  <span className="price">₹4,999</span>
  <span className="price">₹12,500</span>
  <span className="price">₹15,000</span>
</div>
```

**After:**
```tsx
const m3cPrice: PriceData = { INR: 4999, USD: 75 };
const competitorAPrice: PriceData = { INR: 12500, USD: 185 };
const competitorBPrice: PriceData = { INR: 15000, USD: 225 };

<div className="feature-row">
  <span>50K emails/month</span>
  <span><PriceText prices={m3cPrice} currency={currency} /></span>
  <span><PriceText prices={competitorAPrice} currency={currency} /></span>
  <span><PriceText prices={competitorBPrice} currency={currency} /></span>
</div>
```

### Pattern 4: Large Hero Price

**Before:**
```tsx
<div className="hero-price">
  <span className="currency">$</span>
  <span className="amount">149</span>
  <span className="period">/month</span>
</div>
```

**After:**
```tsx
const heroPrice: PriceData = { INR: 9999, USD: 149 };

<PricingDisplay
  prices={heroPrice}
  currency={currency}
  period="month"
  size="lg"
  className="hero-price"
/>
```

## Updating Specific Components

### Example: FeatureComparison Component

If you have a component like `/src/app/components/promo-docs/FeatureComparison.tsx`:

**Before:**
```tsx
{
  category: "Pricing",
  items: [
    { feature: "50K emails/month", m3c: "₹4,999", sendgrid: "₹12,500", mailchimp: "₹15,000" },
    { feature: "100K emails/month", m3c: "₹8,999", sendgrid: "₹22,000", mailchimp: "₹28,000" }
  ]
}
```

**After:**
```tsx
import { useCurrency } from '../../utils/useCurrency';
import { PriceText, CurrencyToggle } from '../pricing';

// At component level
const { currency, setCurrency } = useCurrency();

// Define pricing data
const pricingData = {
  '50K': {
    m3c: { INR: 4999, USD: 75 },
    sendgrid: { INR: 12500, USD: 185 },
    mailchimp: { INR: 15000, USD: 225 }
  },
  '100K': {
    m3c: { INR: 8999, USD: 135 },
    sendgrid: { INR: 22000, USD: 330 },
    mailchimp: { INR: 28000, USD: 420 }
  }
};

// In render:
<CurrencyToggle currentCurrency={currency} onCurrencyChange={setCurrency} />

<table>
  <tr>
    <td>50K emails/month</td>
    <td><PriceText prices={pricingData['50K'].m3c} currency={currency} /></td>
    <td><PriceText prices={pricingData['50K'].sendgrid} currency={currency} /></td>
    <td><PriceText prices={pricingData['50K'].mailchimp} currency={currency} /></td>
  </tr>
</table>
```

## Testing Your Migration

After migrating, test the following:

1. **Initial Load**: Verify correct currency auto-detection
   - Indian users should see INR
   - Non-Indian users should see USD

2. **Manual Toggle**: Click currency toggle and verify:
   - All prices update instantly
   - Correct formatting (₹9,999 vs $149)
   - No page reload required

3. **Persistence**: After selecting a currency:
   - Reload the page
   - Verify selected currency persists
   - Check localStorage for `netgains_selected_currency`

4. **Different Locations**: Test with:
   - VPN set to India (should show INR)
   - VPN set to US (should show USD)
   - Different timezone settings

5. **Number Formatting**: Verify:
   - INR uses Indian format: ₹9,999 (comma every 3 digits)
   - USD uses US format: $149 (comma every 3 digits)

## Troubleshooting

### Prices not updating when toggling currency?

**Issue**: Currency state not propagating to child components.

**Solution**: Ensure you're passing the `currency` prop to all pricing components:
```tsx
<PriceText prices={myPrices} currency={currency} />
```

### Getting TypeScript errors?

**Issue**: PriceData type not imported.

**Solution**: Import the type:
```tsx
import { type PriceData } from '../utils/currency';
```

### Currency not persisting after reload?

**Issue**: localStorage not accessible or being cleared.

**Solution**: 
- Check browser console for localStorage errors
- Verify localStorage is not disabled in browser
- Check for aggressive ad blockers or privacy extensions

### Wrong currency detected?

**Issue**: Timezone-based detection may not be 100% accurate.

**Solution**: This is expected - that's why we have manual override! Users can easily switch using the toggle.

## Best Practices

1. **Always define both currencies**: Never leave INR or USD undefined
   ```tsx
   // ✅ Good
   const price: PriceData = { INR: 9999, USD: 149 };
   
   // ❌ Bad
   const price: PriceData = { INR: 9999, USD: 0 };
   ```

2. **Use meaningful variable names**:
   ```tsx
   // ✅ Good
   const starterMonthlyPrice: PriceData = { ... };
   
   // ❌ Bad
   const price1: PriceData = { ... };
   ```

3. **Group related prices**:
   ```tsx
   const PRICING = {
     starter: { INR: 9999, USD: 149 },
     pro: { INR: 19999, USD: 299 },
     enterprise: { INR: 49999, USD: 749 }
   };
   ```

4. **Add currency toggle prominently**: Users should easily find it
   ```tsx
   // ✅ Good - visible above pricing cards
   <CurrencyToggle ... />
   <PricingCards ... />
   
   // ❌ Bad - hidden at bottom
   <PricingCards ... />
   <footer>
     <small><CurrencyToggle ... /></small>
   </footer>
   ```

## Need Help?

- Check `/src/app/components/pricing/README.md` for full API documentation
- View `/src/app/pages/PricingDemoPage.tsx` for complete examples
- See `/src/app/components/pricing/CurrencyIntegrationGuide.tsx` for live demo

## Summary Checklist

Before considering migration complete:

- [ ] Imported `useCurrency` hook
- [ ] Added `CurrencyToggle` component to UI
- [ ] Converted all hardcoded prices to `PriceData` objects
- [ ] Replaced price display code with `PriceText` or `PricingDisplay`
- [ ] Tested currency auto-detection
- [ ] Tested manual currency switching
- [ ] Verified price formatting for both currencies
- [ ] Confirmed persistence across page reloads
- [ ] Tested on mobile and desktop
- [ ] Reviewed with QA team
