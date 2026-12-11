/**
 * Currency System Integration Guide & Examples
 * Demonstrates all usage patterns for the currency switching system
 */

import { useCurrency } from '../../utils/useCurrency';
import { PriceData, formatPrice, formatPriceWithPeriod } from '../../utils/currency';
import { CurrencyToggle, CurrencyToggleCompact } from './CurrencyToggle';
import { PricingDisplay, PriceText, PriceBadge } from './PricingDisplay';

export function CurrencyIntegrationGuide() {
  const { currency, setCurrency, isManualOverride, currencySymbol } = useCurrency();

  // Example pricing data
  const examplePrice: PriceData = {
    INR: 9999,
    USD: 149
  };

  const volumePrice: PriceData = {
    INR: 75,
    USD: 1
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-12">
      {/* Header */}
      <div className="text-center">
        <h1 className="mb-4">Currency System Integration Guide</h1>
        <p className="text-lg text-gray-600 mb-4">
          Current Currency: <strong>{currency}</strong> ({currencySymbol})
        </p>
        <p className="text-sm text-gray-500">
          {isManualOverride 
            ? '✓ User has manually selected this currency' 
            : '⚡ Auto-detected based on location'
          }
        </p>
      </div>

      {/* Example 1: Currency Toggle */}
      <section className="bg-white rounded-lg border border-gray-200 p-8">
        <h2 className="mb-6 text-gray-900">1. Currency Toggle Component</h2>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-3">Full Toggle (with helper text)</h3>
            <CurrencyToggle
              currentCurrency={currency}
              onCurrencyChange={setCurrency}
              showHelper={true}
            />
          </div>

          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-3">Compact Toggle</h3>
            <CurrencyToggleCompact
              currentCurrency={currency}
              onCurrencyChange={setCurrency}
            />
          </div>
        </div>

        <div className="mt-6 bg-gray-50 rounded p-4">
          <code className="text-sm text-gray-800">
            {`import { CurrencyToggle } from './components/pricing/CurrencyToggle';
import { useCurrency } from './utils/useCurrency';

const { currency, setCurrency } = useCurrency();

<CurrencyToggle
  currentCurrency={currency}
  onCurrencyChange={setCurrency}
  showHelper={true}
/>`}
          </code>
        </div>
      </section>

      {/* Example 2: Pricing Display */}
      <section className="bg-white rounded-lg border border-gray-200 p-8">
        <h2 className="mb-6 text-gray-900">2. Pricing Display Components</h2>
        
        <div className="space-y-8">
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-3">Large Pricing Display</h3>
            <PricingDisplay
              prices={examplePrice}
              currency={currency}
              period="month"
              size="lg"
            />
          </div>

          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-3">Medium Pricing Display</h3>
            <PricingDisplay
              prices={examplePrice}
              currency={currency}
              period="month"
              size="md"
            />
          </div>

          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-3">Inline Price Text</h3>
            <p className="text-gray-700">
              Our starter plan is just <PriceText prices={examplePrice} currency={currency} period="month" className="font-semibold text-[#0060b4]" />
            </p>
          </div>

          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-3">Price Badge</h3>
            <PriceBadge prices={examplePrice} currency={currency} />
          </div>
        </div>

        <div className="mt-6 bg-gray-50 rounded p-4">
          <code className="text-sm text-gray-800">
            {`import { PricingDisplay, PriceText, PriceBadge } from './components/pricing/PricingDisplay';

const prices = { INR: 9999, USD: 149 };

// Large display
<PricingDisplay prices={prices} currency={currency} period="month" size="lg" />

// Inline text
<PriceText prices={prices} currency={currency} period="month" />

// Badge
<PriceBadge prices={prices} currency={currency} />`}
          </code>
        </div>
      </section>

      {/* Example 3: Direct Utility Usage */}
      <section className="bg-white rounded-lg border border-gray-200 p-8">
        <h2 className="mb-6 text-gray-900">3. Direct Utility Functions</h2>
        
        <div className="space-y-4">
          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <span className="text-gray-600">formatPrice(9999, 'INR'):</span>
            <strong>{formatPrice(9999, 'INR')}</strong>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <span className="text-gray-600">formatPrice(149, 'USD'):</span>
            <strong>{formatPrice(149, 'USD')}</strong>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <span className="text-gray-600">formatPriceWithPeriod(prices, 'INR', 'year'):</span>
            <strong>{formatPriceWithPeriod(examplePrice, 'INR', 'year')}</strong>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <span className="text-gray-600">formatPrice(75, 'INR') per 1K emails:</span>
            <strong>{formatPrice(75, 'INR')} / 1K emails</strong>
          </div>
        </div>

        <div className="mt-6 bg-gray-50 rounded p-4">
          <code className="text-sm text-gray-800">
            {`import { formatPrice, formatPriceWithPeriod, getPriceForCurrency } from './utils/currency';

// Format a price
const formatted = formatPrice(9999, 'INR');
// Output: ₹9,999

// Format with period
const withPeriod = formatPriceWithPeriod({ INR: 9999, USD: 149 }, 'INR', 'month');
// Output: ₹9,999 / month

// Get price for currency
const amount = getPriceForCurrency({ INR: 9999, USD: 149 }, 'USD');
// Output: 149`}
          </code>
        </div>
      </section>

      {/* Example 4: Pricing Table */}
      <section className="bg-white rounded-lg border border-gray-200 p-8">
        <h2 className="mb-6 text-gray-900">4. Pricing Table Example</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="py-3 px-4 font-medium text-gray-900">Volume</th>
                <th className="py-3 px-4 font-medium text-gray-900">Monthly Price</th>
                <th className="py-3 px-4 font-medium text-gray-900">Per 1K Extra</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-gray-700">50,000 emails</td>
                <td className="py-3 px-4">
                  <PriceText prices={{ INR: 9999, USD: 149 }} currency={currency} className="font-semibold text-[#0060b4]" />
                </td>
                <td className="py-3 px-4">
                  <PriceText prices={{ INR: 75, USD: 1 }} currency={currency} className="text-gray-600" />
                </td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-gray-700">100,000 emails</td>
                <td className="py-3 px-4">
                  <PriceText prices={{ INR: 16999, USD: 249 }} currency={currency} className="font-semibold text-[#0060b4]" />
                </td>
                <td className="py-3 px-4">
                  <PriceText prices={{ INR: 65, USD: 0.90 }} currency={currency} className="text-gray-600" />
                </td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-gray-700">500,000 emails</td>
                <td className="py-3 px-4">
                  <PriceText prices={{ INR: 49999, USD: 749 }} currency={currency} className="font-semibold text-[#0060b4]" />
                </td>
                <td className="py-3 px-4">
                  <PriceText prices={{ INR: 50, USD: 0.75 }} currency={currency} className="text-gray-600" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Example 5: Integration Checklist */}
      <section className="bg-[#0060b4] text-white rounded-lg p-8">
        <h2 className="mb-6">Integration Checklist</h2>
        
        <ul className="space-y-3">
          <li className="flex items-start gap-3">
            <svg className="w-6 h-6 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>✓ Import useCurrency hook in your pricing component</span>
          </li>
          <li className="flex items-start gap-3">
            <svg className="w-6 h-6 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>✓ Add CurrencyToggle component to your pricing section</span>
          </li>
          <li className="flex items-start gap-3">
            <svg className="w-6 h-6 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>✓ Define prices as PriceData objects with INR and USD values</span>
          </li>
          <li className="flex items-start gap-3">
            <svg className="w-6 h-6 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>✓ Replace hardcoded prices with PricingDisplay or PriceText components</span>
          </li>
          <li className="flex items-start gap-3">
            <svg className="w-6 h-6 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>✓ Test currency switching and persistence across page reloads</span>
          </li>
          <li className="flex items-start gap-3">
            <svg className="w-6 h-6 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>✓ Verify number formatting for both INR (₹9,999) and USD ($149)</span>
          </li>
        </ul>
      </section>
    </div>
  );
}
