/**
 * Pricing Demo Page
 * Complete demonstration of the currency switching system
 */

import { useCurrency } from '../utils/useCurrency';
import { Breadcrumb } from '../components/shared/Breadcrumb';
import { MobileScrollWrapper } from '../components/shared/MobileScrollWrapper';
import { 
  CurrencyToggle, 
  PricingCard, 
  PricingDisplay,
  PriceText,
  PriceBadge 
} from '../components/pricing';
import { PriceData } from '../utils/currency';

interface PricingDemoPageProps {
  onNavigate?: (page: string) => void;
}

// Example pricing data for NetGains services
const PRICING_TIERS: Array<{
  id: string;
  name: string;
  description: string;
  prices: PriceData;
  features: string[];
  highlighted?: boolean;
}> = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'Perfect for small businesses getting started',
    prices: {
      INR: 9999,
      USD: 149
    },
    features: [
      '50,000 emails per month',
      'Email authentication (SPF, DKIM, DMARC)',
      'Basic analytics and reporting',
      'Email support',
      '99.9% uptime SLA',
      'Dedicated onboarding'
    ]
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Best for growing businesses',
    prices: {
      INR: 19999,
      USD: 299
    },
    features: [
      '200,000 emails per month',
      'Advanced email authentication',
      'Dedicated IP address',
      'Advanced analytics & insights',
      'Priority support (24/7)',
      '99.95% uptime SLA',
      'Custom branding',
      'API access'
    ],
    highlighted: true
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'For large-scale operations',
    prices: {
      INR: 49999,
      USD: 749
    },
    features: [
      '1,000,000+ emails per month',
      'Multiple dedicated IPs',
      'Advanced security features',
      'Real-time analytics dashboard',
      'Dedicated account manager',
      '99.99% uptime SLA',
      'Custom integrations',
      'White-label options',
      'Volume discounts available'
    ]
  }
];

const ADD_ON_PRICING: Array<{
  name: string;
  prices: PriceData;
  unit: string;
}> = [
  {
    name: 'Additional emails',
    prices: { INR: 75, USD: 1 },
    unit: 'per 1,000 emails'
  },
  {
    name: 'Dedicated IP',
    prices: { INR: 2499, USD: 39 },
    unit: 'per month'
  },
  {
    name: 'Advanced support',
    prices: { INR: 4999, USD: 79 },
    unit: 'per month'
  }
];

export function PricingDemoPage({ onNavigate }: PricingDemoPageProps) {
  const { currency, setCurrency, isManualOverride } = useCurrency();

  return (
    <MobileScrollWrapper>
      <div className="min-h-screen bg-gray-50">
        {/* Breadcrumb Navigation */}
        <Breadcrumb 
          items={[
            { label: "Home", onClick: () => onNavigate?.('landing') },
            { label: "Pricing Demo" }
          ]}
          onNavigate={onNavigate}
        />
        
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-white to-gray-50 py-16 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="mb-4 text-gray-900">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Choose the plan that fits your needs. All plans include our core features, 
              24/7 support, and a 14-day free trial.
            </p>

            {/* Currency Toggle - Prominent placement */}
            <div className="mb-6">
              <CurrencyToggle
                currentCurrency={currency}
                onCurrencyChange={setCurrency}
                showHelper={true}
              />
            </div>

            {/* Detection Status (for demo purposes) */}
            <div className="inline-block bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm">
              <span className="text-gray-600">Current mode: </span>
              <span className="font-medium text-[#0060b4]">
                {isManualOverride ? 'Manual Selection' : 'Auto-Detected'}
              </span>
            </div>
          </div>
        </section>

        {/* Main Pricing Cards */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              {PRICING_TIERS.map((tier) => (
                <PricingCard
                  key={tier.id}
                  title={tier.name}
                  prices={tier.prices}
                  currency={currency}
                  period="month"
                  features={tier.features}
                  highlighted={tier.highlighted}
                  ctaText={tier.highlighted ? 'Start Free Trial' : 'Get Started'}
                  onCtaClick={() => {
                    console.log(`Selected: ${tier.name} - ${currency}`);
                    alert(`You selected ${tier.name} plan in ${currency}`);
                  }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Add-ons Section */}
        <section className="py-16 bg-white border-y border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="mb-4 text-gray-900">
                Optional Add-ons
              </h2>
              <p className="text-lg text-gray-600">
                Enhance your plan with these additional features
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              {ADD_ON_PRICING.map((addon, index) => (
                <div 
                  key={index}
                  className="flex items-center justify-between py-4 border-b border-gray-200 last:border-0"
                >
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">
                      {addon.name}
                    </h3>
                    <p className="text-sm text-gray-600">{addon.unit}</p>
                  </div>
                  <div className="text-right">
                    <PriceBadge prices={addon.prices} currency={currency} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="mb-4 text-gray-900">
                Volume Pricing
              </h2>
              <p className="text-lg text-gray-600">
                Pricing scales with your email volume
              </p>
            </div>

            <div className="max-w-4xl mx-auto bg-white rounded-lg border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left font-medium text-gray-900">
                        Monthly Volume
                      </th>
                      <th className="px-6 py-4 text-left font-medium text-gray-900">
                        Monthly Price
                      </th>
                      <th className="px-6 py-4 text-left font-medium text-gray-900">
                        Per 1K Extra
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-700">Up to 50,000 emails</td>
                      <td className="px-6 py-4">
                        <PriceText 
                          prices={{ INR: 9999, USD: 149 }} 
                          currency={currency}
                          className="font-semibold text-[#0060b4]"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <PriceText 
                          prices={{ INR: 75, USD: 1 }} 
                          currency={currency}
                          className="text-gray-600"
                        />
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-700">Up to 200,000 emails</td>
                      <td className="px-6 py-4">
                        <PriceText 
                          prices={{ INR: 19999, USD: 299 }} 
                          currency={currency}
                          className="font-semibold text-[#0060b4]"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <PriceText 
                          prices={{ INR: 65, USD: 0.90 }} 
                          currency={currency}
                          className="text-gray-600"
                        />
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-700">Up to 500,000 emails</td>
                      <td className="px-6 py-4">
                        <PriceText 
                          prices={{ INR: 39999, USD: 599 }} 
                          currency={currency}
                          className="font-semibold text-[#0060b4]"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <PriceText 
                          prices={{ INR: 55, USD: 0.80 }} 
                          currency={currency}
                          className="text-gray-600"
                        />
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-700">1,000,000+ emails</td>
                      <td className="px-6 py-4">
                        <PriceText 
                          prices={{ INR: 49999, USD: 749 }} 
                          currency={currency}
                          className="font-semibold text-[#0060b4]"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <PriceText 
                          prices={{ INR: 50, USD: 0.75 }} 
                          currency={currency}
                          className="text-gray-600"
                        />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section with pricing mentions */}
        <section className="py-16 bg-white border-t border-gray-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="mb-4 text-gray-900">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="mb-2 text-gray-900">
                  Can I change my plan later?
                </h3>
                <p className="text-gray-600">
                  Yes! You can upgrade or downgrade your plan at any time. 
                  Changes take effect immediately, and we'll prorate the difference.
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="mb-2 text-gray-900">
                  What happens if I exceed my email limit?
                </h3>
                <p className="text-gray-600">
                  Additional emails are charged at{' '}
                  <PriceText 
                    prices={{ INR: 75, USD: 1 }} 
                    currency={currency}
                    className="font-semibold text-[#0060b4]"
                  />{' '}
                  per 1,000 emails. We'll notify you before you hit your limit.
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="mb-2 text-gray-900">
                  Is there a free trial?
                </h3>
                <p className="text-gray-600">
                  Yes! All plans include a 14-day free trial with full access to features. 
                  No credit card required to start.
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="mb-2 text-gray-900">
                  Do you offer annual billing?
                </h3>
                <p className="text-gray-600">
                  Yes! Save up to 20% with annual billing. Our{' '}
                  <PriceText 
                    prices={{ INR: 9999, USD: 149 }} 
                    currency={currency}
                    className="font-semibold"
                  />{' '}
                  monthly plan becomes{' '}
                  <PriceText 
                    prices={{ INR: 95990, USD: 1429 }} 
                    currency={currency}
                    period="year"
                    className="font-semibold text-[#089949]"
                  />{' '}
                  when billed annually.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-[#0060b4] text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="mb-4">
              Ready to get started?
            </h2>
            <p className="text-xl mb-8 text-white/90">
              Join thousands of businesses already using NetGains for reliable email delivery
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-[#0060b4] px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                Start Free Trial
              </button>
              <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors">
                Contact Sales
              </button>
            </div>
          </div>
        </section>

        {/* Footer note */}
        <section className="py-8 bg-gray-50 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm text-gray-500">
              All prices exclude applicable taxes. Volume discounts available for Enterprise plans.
            </p>
          </div>
        </section>
      </div>
    </MobileScrollWrapper>
  );
}