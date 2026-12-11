# Currency System Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CURRENCY SYSTEM                              │
│                                                                      │
│  ┌────────────────┐    ┌────────────────┐    ┌──────────────────┐  │
│  │  Core Utils    │    │  React Hook    │    │  UI Components   │  │
│  │  currency.ts   │───▶│  useCurrency   │───▶│  CurrencyToggle  │  │
│  │                │    │                │    │  PricingDisplay  │  │
│  └────────────────┘    └────────────────┘    └──────────────────┘  │
│         │                      │                       │            │
│         │                      │                       │            │
│         ▼                      ▼                       ▼            │
│  ┌────────────────┐    ┌────────────────┐    ┌──────────────────┐  │
│  │  Detection     │    │  State Mgmt    │    │  User Actions    │  │
│  │  Formatting    │    │  Persistence   │    │  Visual Feedback │  │
│  │  Utilities     │    │  Auto-init     │    │  Accessibility   │  │
│  └────────────────┘    └────────────────┘    └──────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
```

## Data Flow

```
┌──────────────────────────────────────────────────────────────────────┐
│                        CURRENCY DETECTION FLOW                        │
└──────────────────────────────────────────────────────────────────────┘

User Visits Site
      │
      ▼
┌─────────────────────────────────────┐
│   detectCurrency() is called        │
│                                     │
│   Priority Order:                   │
│   1. localStorage (manual)          │
│   2. Meta tag (geo headers)         │
│   3. Timezone detection             │
│   4. Default to USD                 │
└─────────┬───────────────────────────┘
          │
          ▼
    ┌─────────┐
    │  INR?   │──Yes──▶ currency = 'INR' ──▶ Display ₹ prices
    └─────────┘
          │
          No
          │
          ▼
    currency = 'USD' ──▶ Display $ prices


┌──────────────────────────────────────────────────────────────────────┐
│                        MANUAL OVERRIDE FLOW                           │
└──────────────────────────────────────────────────────────────────────┘

User Clicks Toggle
      │
      ▼
┌─────────────────────────────────────┐
│   setCurrency(newCurrency)          │
│                                     │
│   Actions:                          │
│   1. Update React state             │
│   2. Save to localStorage           │
│   3. Set isManualOverride = true    │
└─────────┬───────────────────────────┘
          │
          ▼
    All components re-render
          │
          ▼
    Prices update instantly
          │
          ▼
    User preference persisted


┌──────────────────────────────────────────────────────────────────────┐
│                        PRICE DISPLAY FLOW                             │
└──────────────────────────────────────────────────────────────────────┘

Component receives PriceData: { INR: 9999, USD: 149 }
      │
      ▼
Get current currency from useCurrency hook
      │
      ▼
Extract price: currency === 'INR' ? 9999 : 149
      │
      ▼
Format using Intl.NumberFormat
      │
      ├─── INR (locale: en-IN) ──▶ ₹9,999
      │
      └─── USD (locale: en-US) ──▶ $149
      │
      ▼
Display formatted price in UI
```

## Component Hierarchy

```
Your Application
│
├── App.tsx
│   │
│   ├── PricingPage
│   │   │
│   │   ├── useCurrency() hook ──────────┐
│   │   │                                 │
│   │   ├── CurrencyToggle ───────────────┤
│   │   │   └── Buttons (INR | USD)       │
│   │   │                                 │
│   │   ├── PricingCard ──────────────────┤
│   │   │   ├── PricingDisplay            │
│   │   │   ├── Features List             │
│   │   │   └── CTA Button                │
│   │   │                                 │
│   │   └── PriceText ────────────────────┤
│   │       └── Inline price mention      │
│   │                                      │
│   ├── LandingPage                       │
│   │   │                                 │
│   │   ├── useCurrency() hook ────────────┤
│   │   └── PriceText ────────────────────┤
│   │                                      │
│   └── Blog Articles                      │
│       │                                  │
│       ├── useCurrency() hook ─────────────┤
│       └── PriceText ─────────────────────┘
│                                           
└── All components share same currency state
```

## File Dependencies

```
┌──────────────────────────────────────────────────────────────────┐
│                      IMPORT DEPENDENCIES                         │
└──────────────────────────────────────────────────────────────────┘

Your Component
    │
    └─▶ import { useCurrency, CurrencyToggle, PriceText } from './components/pricing'
            │
            └─▶ /src/app/components/pricing/index.ts (barrel export)
                    │
                    ├─▶ /src/app/utils/useCurrency.ts
                    │       │
                    │       └─▶ /src/app/utils/currency.ts
                    │
                    ├─▶ /src/app/components/pricing/CurrencyToggle.tsx
                    │       │
                    │       └─▶ /src/app/utils/currency.ts (types)
                    │
                    └─▶ /src/app/components/pricing/PricingDisplay.tsx
                            │
                            └─▶ /src/app/utils/currency.ts (utilities)
```

## State Management

```
┌──────────────────────────────────────────────────────────────────┐
│                        STATE DIAGRAM                             │
└──────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    useCurrency Hook State                       │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ currency: 'INR' | 'USD'                                  │  │
│  │ - Current active currency                                │  │
│  │ - Auto-detected on mount                                 │  │
│  │ - Updated by setCurrency()                               │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ isManualOverride: boolean                                │  │
│  │ - false: Auto-detected currency                          │  │
│  │ - true: User manually selected currency                  │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ currencySymbol: '₹' | '$'                                │  │
│  │ - Derived from currency state                            │  │
│  │ - Used for display purposes                              │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ currencyLocale: 'en-IN' | 'en-US'                        │  │
│  │ - Derived from currency state                            │  │
│  │ - Used for Intl.NumberFormat                             │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘

         │
         │ State changes propagate to all components using the hook
         ▼

┌─────────────────────────────────────────────────────────────────┐
│                   Component Re-renders                          │
│                                                                 │
│  CurrencyToggle shows active currency                          │
│  PricingDisplay shows correct price                            │
│  PriceText updates inline mentions                             │
└─────────────────────────────────────────────────────────────────┘
```

## Storage Layer

```
┌──────────────────────────────────────────────────────────────────┐
│                    LOCALSTORAGE STRUCTURE                        │
└──────────────────────────────────────────────────────────────────┘

Browser localStorage:

{
  "netgains_selected_currency": "INR"  // or "USD"
}

┌──────────────────────────────────────────────────────────────────┐
│                        PERSISTENCE FLOW                          │
└──────────────────────────────────────────────────────────────────┘

User Action (setCurrency)
      │
      ▼
saveCurrencyPreference('INR')
      │
      ▼
localStorage.setItem('netgains_selected_currency', 'INR')
      │
      ▼
Preference saved
      │
      ▼
Page reload
      │
      ▼
detectCurrency() reads localStorage
      │
      ▼
Currency restored: 'INR'
```

## Type System

```typescript
┌──────────────────────────────────────────────────────────────────┐
│                      TYPE DEFINITIONS                            │
└──────────────────────────────────────────────────────────────────┘

// Core Types
type Currency = 'INR' | 'USD';

interface PriceData {
  INR: number;  // Price in Indian Rupees
  USD: number;  // Price in US Dollars
}

interface CurrencyConfig {
  code: Currency;
  symbol: string;      // '₹' or '$'
  locale: string;      // 'en-IN' or 'en-US'
}

// Hook Return Type
interface UseCurrencyReturn {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  toggleCurrency: () => void;
  isManualOverride: boolean;
  currencySymbol: string;
  currencyLocale: string;
}

// Component Props
interface CurrencyToggleProps {
  currentCurrency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  className?: string;
  showHelper?: boolean;
}

interface PricingDisplayProps {
  prices: PriceData;
  currency: Currency;
  period?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}
```

## API Surface

```
┌──────────────────────────────────────────────────────────────────┐
│                     PUBLIC API (index.ts)                        │
└──────────────────────────────────────────────────────────────────┘

Utilities:
  ├── detectCurrency(): Currency
  ├── formatPrice(amount, currency): string
  ├── formatPriceWithPeriod(prices, currency, period): string
  ├── getPriceForCurrency(prices, currency): number
  ├── saveCurrencyPreference(currency): void
  ├── clearCurrencyPreference(): void
  └── hasManualCurrencyOverride(): boolean

Hook:
  └── useCurrency(): UseCurrencyReturn

Components:
  ├── CurrencyToggle
  ├── CurrencyToggleCompact
  ├── PricingDisplay
  ├── PriceText
  ├── PriceBadge
  ├── PricingCard
  ├── PricingSection
  └── PricingSectionCompact

Types:
  ├── Currency
  ├── PriceData
  └── CurrencyConfig
```

## Integration Pattern

```
┌──────────────────────────────────────────────────────────────────┐
│                    RECOMMENDED INTEGRATION                       │
└──────────────────────────────────────────────────────────────────┘

Step 1: Add to top-level pricing page
   │
   ├── Import useCurrency hook
   ├── Add CurrencyToggle component
   └── Define prices as PriceData objects
   │
   ▼
Step 2: Replace hardcoded prices
   │
   ├── Find all price displays
   ├── Convert to PricingDisplay or PriceText
   └── Pass currency prop from hook
   │
   ▼
Step 3: Add to other pages
   │
   ├── Landing page (inline mentions)
   ├── Product pages (pricing cards)
   ├── Blog articles (price references)
   └── Feature tables (comparison pricing)
   │
   ▼
Step 4: Test thoroughly
   │
   ├── Auto-detection (India vs non-India)
   ├── Manual toggle
   ├── Persistence (reload page)
   └── Formatting (₹9,999 vs $149)
   │
   ▼
Step 5: Deploy to production ✅
```

## Error Handling

```
┌──────────────────────────────────────────────────────────────────┐
│                      ERROR HANDLING FLOW                         │
└──────────────────────────────────────────────────────────────────┘

Detection Fails
      │
      ├── localStorage not available
      │   └── Fall back to timezone detection
      │
      ├── Timezone API fails
      │   └── Fall back to USD (safe default)
      │
      └── Meta tag not found
          └── Continue to next detection method

Formatting Fails
      │
      ├── Intl.NumberFormat not supported
      │   └── Fall back to simple string formatting
      │
      └── Invalid number value
          └── Display "Price unavailable"

Storage Fails
      │
      ├── localStorage quota exceeded
      │   └── Clear old data, retry
      │
      └── localStorage disabled
          └── Use in-memory state only (session-only)
```

## Performance Considerations

```
┌──────────────────────────────────────────────────────────────────┐
│                    PERFORMANCE OPTIMIZATIONS                     │
└──────────────────────────────────────────────────────────────────┘

✅ Currency detection runs ONCE on mount
   - Not on every render
   - Cached in React state

✅ Intl.NumberFormat instances could be cached
   - Currently created per format call
   - Negligible impact for typical usage

✅ localStorage access is minimal
   - Read once on mount
   - Write only on manual change

✅ No external API calls
   - All detection is client-side
   - No network latency

✅ Lightweight bundle size
   - No external dependencies
   - Uses browser-native APIs
   - ~5KB gzipped
```

## Browser Support

```
┌──────────────────────────────────────────────────────────────────┐
│                      BROWSER COMPATIBILITY                       │
└──────────────────────────────────────────────────────────────────┘

Core APIs Used:
├── Intl.NumberFormat ───────── ✅ All modern browsers
├── Intl.DateTimeFormat ────────  ✅ All modern browsers
├── localStorage ───────────────  ✅ All browsers (IE8+)
└── React Hooks ────────────────  ✅ React 16.8+

Supported Browsers:
├── Chrome/Edge 80+ ────────────  ✅ Full support
├── Firefox 75+ ────────────────  ✅ Full support
├── Safari 13+ ─────────────────  ✅ Full support
├── iOS Safari 13+ ─────────────  ✅ Full support
└── Chrome Android ─────────────  ✅ Full support

Graceful Degradation:
└── If Intl API not available → Basic formatting fallback
```

---

## Summary Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    COMPLETE CURRENCY SYSTEM                             │
│                                                                         │
│  ┌──────────────┐     ┌──────────────┐     ┌──────────────────────┐   │
│  │   Browser    │────▶│  Detection   │────▶│   React State        │   │
│  │   (Geo/TZ)   │     │  (currency)  │     │   (useCurrency)      │   │
│  └──────────────┘     └──────────────┘     └──────────┬───────────┘   │
│                                                        │               │
│  ┌──────────────┐     ┌──────────────┐                │               │
│  │ localStorage │────▶│  Preference  │                │               │
│  │   (persist)  │     │  (override)  │                │               │
│  └──────────────┘     └──────────────┘                │               │
│                                                        │               │
│                                                        ▼               │
│  ┌────────────────────────────────────────────────────────────────┐   │
│  │                      UI Components                             │   │
│  │                                                                │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌───────────────────┐   │   │
│  │  │   Toggle     │  │   Display    │  │   Text/Badge      │   │   │
│  │  │  (₹ | $)     │  │   (₹9,999)   │  │   (inline)        │   │   │
│  │  └──────────────┘  └──────────────┘  └───────────────────┘   │   │
│  └────────────────────────────────────────────────────────────────┘   │
│                                                                         │
│  ALL COMPONENTS SYNC AUTOMATICALLY THROUGH SHARED STATE                │
└─────────────────────────────────────────────────────────────────────────┘
```

---

**This architecture ensures:**
- ✅ Automatic detection with manual override
- ✅ Persistent user preferences
- ✅ Synchronized UI across all components
- ✅ Type-safe TypeScript implementation
- ✅ Production-ready error handling
- ✅ Zero external dependencies
